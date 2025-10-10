import { Request, Response, NextFunction } from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { db } from "./db";

const PgSession = connectPg(session);

declare module "express-session" {
  interface SessionData {
    userId?: string;
    username?: string;
    requiresTwoFactor?: boolean;
  }
}

// Session configuration
export const sessionMiddleware = session({
  store: new PgSession({
    pool: db as any,
    tableName: 'session',
    createTableIfMissing: true,
  }),
  secret: process.env.SESSION_SECRET || 'signal-orange-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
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
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Unauthorized - Please log in' });
  }
  
  if (req.session.requiresTwoFactor) {
    return res.status(403).json({ message: 'Two-factor authentication required' });
  }
  
  next();
}
