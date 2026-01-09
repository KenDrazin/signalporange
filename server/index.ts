import express, { type Request, Response, NextFunction } from "express";
import compression from "compression";
import { runMigrations } from "stripe-replit-sync";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { sessionMiddleware } from "./auth";
import { getOGData, injectOGTags } from "./og-injector";
import { getStripeSync } from "./stripeClient";
import { WebhookHandlers } from "./webhookHandlers";
import fs from "fs";
import path from "path";

const app = express();

// Trust first proxy (required for Replit deployments)
// This allows Express to read X-Forwarded-* headers and correctly identify HTTPS connections
app.set('trust proxy', 1);

// Health check endpoint - must respond quickly for deployment health checks
// This is placed before all other middleware to ensure fast response
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: Date.now() });
});

// Enable gzip compression for all responses
app.use(compression());

// Initialize Stripe schema and sync data (runs in background, doesn't block server startup)
async function initStripe() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.log('DATABASE_URL not set, skipping Stripe initialization');
    return;
  }

  try {
    console.log('Initializing Stripe schema...');
    await runMigrations({ databaseUrl, schema: 'stripe' });
    console.log('Stripe schema ready');

    const stripeSync = await getStripeSync();

    console.log('Setting up managed webhook...');
    const webhookBaseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
    const webhookResult = await stripeSync.findOrCreateManagedWebhook(
      `${webhookBaseUrl}/api/stripe/webhook`
    );
    if (webhookResult?.webhook?.url) {
      console.log(`Webhook configured: ${webhookResult.webhook.url}`);
    } else {
      console.log('Webhook setup completed');
    }

    console.log('Syncing Stripe data...');
    stripeSync.syncBackfill()
      .then(() => console.log('Stripe data synced'))
      .catch((err: any) => console.error('Error syncing Stripe data:', err));
  } catch (error) {
    console.error('Failed to initialize Stripe:', error);
  }
}

// Initialize Stripe in background (don't await - let server start immediately)
initStripe().catch(err => console.error('Stripe init error:', err));

// Register Stripe webhook route BEFORE express.json()
// stripe-replit-sync integration
app.post(
  '/api/stripe/webhook',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const signature = req.headers['stripe-signature'];
    if (!signature) {
      return res.status(400).json({ error: 'Missing stripe-signature' });
    }

    try {
      const sig = Array.isArray(signature) ? signature[0] : signature;
      if (!Buffer.isBuffer(req.body)) {
        console.error('Webhook body is not a Buffer');
        return res.status(500).json({ error: 'Webhook processing error' });
      }

      await WebhookHandlers.processWebhook(req.body as Buffer, sig);
      res.status(200).json({ received: true });
    } catch (error: any) {
      console.error('Webhook error:', error.message);
      res.status(400).json({ error: 'Webhook processing error' });
    }
  }
);

// Now apply JSON middleware for all other routes
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(sessionMiddleware);

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  // Seed page settings on startup (creates them if they don't exist)
  const { storage } = await import("./storage");
  try {
    await storage.seedPageSettings();
  } catch (error) {
    console.error("Failed to seed page settings:", error);
  }

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    // In development, we need a custom middleware to inject OG tags
    // This runs before Vite's middleware
    const { setupViteWithOG } = await import("./vite-og");
    await setupViteWithOG(app, server);
  } else {
    // Production: Add OG tag injection middleware before serving static files
    const distPath = path.resolve(import.meta.dirname, "public");
    const indexPath = path.resolve(distPath, "index.html");
    
    // Pre-read the index.html file at startup for faster responses
    let cachedIndexHtml: string | null = null;
    try {
      cachedIndexHtml = fs.readFileSync(indexPath, "utf-8");
    } catch (e) {
      console.error("Could not pre-cache index.html:", e);
    }
    
    // Serve static assets normally
    app.use(express.static(distPath));
    
    // For HTML requests (SPA routes), inject OG tags
    app.use("*", async (req, res) => {
      try {
        // Fast path for root - just serve cached HTML if available
        if (req.originalUrl === "/" && cachedIndexHtml) {
          const host = req.get("host") || "signalorange.io";
          const ogData = await getOGData("/", host);
          const html = injectOGTags(cachedIndexHtml, ogData);
          return res.status(200).set({ "Content-Type": "text/html" }).send(html);
        }
        
        const host = req.get("host") || "signalorange.io";
        const ogData = await getOGData(req.originalUrl, host);
        let html = cachedIndexHtml || await fs.promises.readFile(indexPath, "utf-8");
        html = injectOGTags(html, ogData);
        res.status(200).set({ "Content-Type": "text/html" }).send(html);
      } catch (error) {
        console.error("Error serving HTML with OG tags:", error);
        if (cachedIndexHtml) {
          res.status(200).set({ "Content-Type": "text/html" }).send(cachedIndexHtml);
        } else {
          res.sendFile(indexPath);
        }
      }
    });
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
