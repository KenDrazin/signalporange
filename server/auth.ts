import { Request, Response, NextFunction } from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";
import pkg from "pg";
const { Pool } = pkg;

const PgSession = connectPg(session);

// Create a separate PostgreSQL pool for sessions
const sessionPool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

declare module "express-session" {
  interface SessionData {
    userId?: string;
    username?: string;
    requiresTwoFactor?: boolean;
    requiresPasswordChange?: boolean;
    paidUserId?: string;
    paidUserEmail?: string;
    paidRequiresPasswordChange?: boolean;
  }
}

// Ensure SESSION_SECRET is set in production
if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET environment variable must be set in production');
}

// Session configuration
export const sessionMiddleware = session({
  store: new PgSession({
    pool: sessionPool,
    tableName: 'session',
    createTableIfMissing: true,
  }),
  secret: process.env.SESSION_SECRET || 'dev-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'lax', // Allows cookies with top-level navigation while maintaining security
  },
});

// Authentication middleware - checks if user is authenticated
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Unauthorized - Please log in' });
  }
  next();
}

// Two-factor authentication middleware - checks if 2FA is completed
export function requireTwoFactor(req: Request, res: Response, next: NextFunction) {
  console.log("[AUTH] requireTwoFactor check:", {
    userId: req.session.userId,
    requiresTwoFactor: req.session.requiresTwoFactor,
    path: req.path
  });
  
  if (!req.session.userId) {
    console.log("[AUTH] No userId in session - returning 401");
    return res.status(401).json({ message: 'Unauthorized - Please log in' });
  }
  
  // Only block if 2FA is explicitly required (strict check)
  if (req.session.requiresTwoFactor === true) {
    console.log("[AUTH] 2FA required but not completed - returning 403");
    return res.status(403).json({ message: 'Two-factor authentication required' });
  }
  
  console.log("[AUTH] Authentication successful - proceeding");
  next();
}

// Paid user authentication middleware - checks if paid user is authenticated
export function requirePaidUser(req: Request, res: Response, next: NextFunction) {
  if (!req.session.paidUserId) {
    return res.status(401).json({ message: 'Unauthorized - Please log in to access training materials' });
  }
  next();
}
