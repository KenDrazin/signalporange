import express, { type Request, Response, NextFunction } from "express";
import compression from "compression";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { sessionMiddleware } from "./auth";
import { getOGData, injectOGTags } from "./og-injector";
import fs from "fs";
import path from "path";

const app = express();

// Trust first proxy (required for Replit deployments)
// This allows Express to read X-Forwarded-* headers and correctly identify HTTPS connections
app.set('trust proxy', 1);

// Enable gzip compression for all responses
app.use(compression());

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
    
    // Serve static assets normally
    app.use(express.static(distPath));
    
    // For HTML requests (SPA routes), inject OG tags
    app.use("*", async (req, res) => {
      try {
        const host = req.get("host") || "signalorange.io";
        const ogData = await getOGData(req.originalUrl, host);
        let html = await fs.promises.readFile(indexPath, "utf-8");
        html = injectOGTags(html, ogData);
        res.status(200).set({ "Content-Type": "text/html" }).send(html);
      } catch (error) {
        console.error("Error serving HTML with OG tags:", error);
        res.sendFile(indexPath);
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
