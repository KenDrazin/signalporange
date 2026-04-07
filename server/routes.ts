import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { requireAuth, requireTwoFactor, requirePaidUser } from "./auth";
import { insertPostSchema, insertProjectSchema, createPaidUserSchema, promoCodes, aiProductivityPurchases } from "@shared/schema";
import bcrypt from "bcryptjs";
import speakeasy from "speakeasy";
import QRCode from "qrcode";
import { fromZodError } from "zod-validation-error";
import crypto from "crypto";
import { sendPasswordResetEmail, sendUsernameRecoveryEmail } from "./email";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { ObjectPermission } from "./objectAcl";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";
import { db } from "./db";
import { sql, eq, desc, and } from "drizzle-orm";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getAdminUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.passwordHash);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Set session data
      req.session.userId = user.id;
      req.session.username = user.username;

      // Check if 2FA is enabled
      if (user.twoFactorEnabled) {
        req.session.requiresTwoFactor = true;
        return res.json({ requiresTwoFactor: true });
      }

      // Explicitly clear 2FA requirement if not enabled
      req.session.requiresTwoFactor = false;
      res.json({ success: true, requiresTwoFactor: false });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/verify-2fa", requireAuth, async (req, res) => {
    try {
      const { code } = req.body;
      const userId = req.session.userId!;

      const user = await storage.getAdminUserByUsername(req.session.username!);
      if (!user || !user.twoFactorSecret) {
        return res.status(400).json({ message: "2FA not configured" });
      }

      const verified = speakeasy.totp.verify({
        secret: user.twoFactorSecret,
        encoding: 'base32',
        token: code,
      });

      if (!verified) {
        return res.status(401).json({ message: "Invalid code" });
      }

      // 2FA verified, remove the requirement flag
      req.session.requiresTwoFactor = false;
      res.json({ success: true });
    } catch (error) {
      console.error("2FA verification error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  // Check admin authentication status
  app.get("/api/auth/status", (req, res) => {
    if (!req.session.userId) {
      return res.json({ authenticated: false, requiresTwoFactor: false });
    }
    if (req.session.requiresTwoFactor === true) {
      return res.json({ authenticated: true, requiresTwoFactor: true });
    }
    res.json({ 
      authenticated: true, 
      requiresTwoFactor: false,
      username: req.session.username 
    });
  });

  app.post("/api/auth/setup-2fa", requireTwoFactor, async (req, res) => {
    try {
      const user = await storage.getAdminUserByUsername(req.session.username!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Generate secret
      const secret = speakeasy.generateSecret({
        name: `Signal Orange (${user.username})`,
      });

      // Save secret to database
      await storage.updateAdminUser2FA(user.id, secret.base32, false);

      // Generate QR code
      const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url!);

      res.json({
        secret: secret.base32,
        qrCode: qrCodeUrl,
      });
    } catch (error) {
      console.error("2FA setup error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/enable-2fa", requireTwoFactor, async (req, res) => {
    try {
      const { code } = req.body;
      const user = await storage.getAdminUserByUsername(req.session.username!);
      
      if (!user || !user.twoFactorSecret) {
        return res.status(400).json({ message: "2FA not set up" });
      }

      // Verify the code
      const verified = speakeasy.totp.verify({
        secret: user.twoFactorSecret,
        encoding: 'base32',
        token: code,
      });

      if (!verified) {
        return res.status(401).json({ message: "Invalid code" });
      }

      // Enable 2FA
      await storage.updateAdminUser2FA(user.id, user.twoFactorSecret, true);
      res.json({ success: true });
    } catch (error) {
      console.error("2FA enable error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Admin account management routes
  app.post("/api/admin/change-username", requireTwoFactor, async (req, res) => {
    try {
      const { currentPassword, newUsername } = req.body;
      const userId = req.session.userId!;

      if (!currentPassword || !newUsername) {
        return res.status(400).json({ message: "Current password and new username are required" });
      }

      // Get current user
      const user = await storage.getAdminUserById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Verify current password
      const isValidPassword = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid current password" });
      }

      // Check if username already exists
      const existingUser = await storage.getAdminUserByUsername(newUsername);
      if (existingUser && existingUser.id !== userId) {
        return res.status(409).json({ message: "Username already exists" });
      }

      // Update username
      await storage.updateAdminUsername(userId, newUsername);
      req.session.username = newUsername;

      res.json({ success: true, message: "Username updated successfully" });
    } catch (error) {
      console.error("Change username error:", error);
      res.status(500).json({ message: "Failed to update username" });
    }
  });

  app.post("/api/admin/change-password", requireTwoFactor, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const userId = req.session.userId!;

      if (!currentPassword || !newPassword) {
        return res.status(400).json({ message: "Current password and new password are required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "New password must be at least 6 characters" });
      }

      // Get current user
      const user = await storage.getAdminUserById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Verify current password
      const isValidPassword = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid current password" });
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(newPassword, 10);

      // Update password
      await storage.updateAdminPassword(userId, newPasswordHash);

      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      console.error("Change password error:", error);
      res.status(500).json({ message: "Failed to update password" });
    }
  });

  // Forced password change for first-time admin login
  app.post("/api/auth/force-password-change", requireAuth, async (req, res) => {
    try {
      const { newPassword } = req.body;
      const userId = req.session.userId!;

      if (!newPassword) {
        return res.status(400).json({ message: "New password is required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }

      // Get current user
      const user = await storage.getAdminUserById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(newPassword, 10);

      // Update password and set firstLogin to false
      await storage.updateAdminPassword(userId, newPasswordHash);
      await storage.updateAdminFirstLogin(userId, false);

      // Clear password change requirement
      req.session.requiresPasswordChange = false;

      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      console.error("Force password change error:", error);
      res.status(500).json({ message: "Failed to update password" });
    }
  });

  // Forced password change for first-time paid user login
  app.post("/api/paid-auth/force-password-change", async (req, res) => {
    try {
      // Check if paid user is logged in
      if (!req.session.paidUserId) {
        return res.status(401).json({ message: "Unauthorized - Please log in" });
      }

      const { newPassword } = req.body;
      const userId = req.session.paidUserId!;

      if (!newPassword) {
        return res.status(400).json({ message: "New password is required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }

      // Get current user
      const user = await storage.getPaidUserById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(newPassword, 10);

      // Update password and set firstLogin to false
      await storage.updatePaidUserPassword(userId, newPasswordHash);
      await storage.updatePaidUserFirstLogin(userId, false);

      // Clear password change requirement
      req.session.paidRequiresPasswordChange = false;

      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      console.error("Force password change error:", error);
      res.status(500).json({ message: "Failed to update password" });
    }
  });

  // Password Reset Routes - Admin
  app.post("/api/auth/forgot-password", async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await storage.getAdminUserByEmail(email);
      
      // Always return success to prevent email enumeration
      if (!user) {
        return res.json({ message: "If an account with that email exists, a password reset link has been sent" });
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
      const tokenExpiry = new Date(Date.now() + 3600000); // 1 hour

      // Save hashed token to database
      await storage.setAdminResetToken(user.id, hashedToken, tokenExpiry);

      // Send email with plain token
      await sendPasswordResetEmail(email, resetToken, 'admin');

      res.json({ message: "If an account with that email exists, a password reset link has been sent" });
    } catch (error) {
      console.error("Forgot password error:", error);
      res.status(500).json({ message: "Failed to process password reset request" });
    }
  });

  app.post("/api/auth/reset-password/:token", async (req, res) => {
    try {
      const { token } = req.params;
      const { newPassword } = req.body;

      if (!newPassword || newPassword.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }

      // Hash the token from URL to match database
      const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

      // Find user with valid token
      const user = await storage.getAdminUserByResetToken(hashedToken);
      if (!user) {
        return res.status(400).json({ message: "Invalid or expired reset token" });
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(newPassword, 10);

      // Update password and clear reset token
      await storage.updateAdminPassword(user.id, newPasswordHash);
      await storage.clearAdminResetToken(user.id);

      res.json({ message: "Password reset successful. You can now log in with your new password." });
    } catch (error) {
      console.error("Reset password error:", error);
      res.status(500).json({ message: "Failed to reset password" });
    }
  });

  app.post("/api/auth/recover-username", async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await storage.getAdminUserByEmail(email);
      
      // Always return success to prevent email enumeration
      if (!user) {
        return res.json({ message: "If an account with that email exists, the username has been sent" });
      }

      await sendUsernameRecoveryEmail(email, user.username);

      res.json({ message: "If an account with that email exists, the username has been sent" });
    } catch (error) {
      console.error("Recover username error:", error);
      res.status(500).json({ message: "Failed to recover username" });
    }
  });

  // Password Reset Routes - Paid Users
  app.post("/api/paid-auth/forgot-password", async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await storage.getPaidUserByEmail(email);
      
      // Always return success to prevent email enumeration
      if (!user) {
        return res.json({ message: "If an account with that email exists, a password reset link has been sent" });
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
      const tokenExpiry = new Date(Date.now() + 3600000); // 1 hour

      // Save hashed token to database
      await storage.setPaidUserResetToken(user.id, hashedToken, tokenExpiry);

      // Send email with plain token
      await sendPasswordResetEmail(email, resetToken, 'paid');

      res.json({ message: "If an account with that email exists, a password reset link has been sent" });
    } catch (error) {
      console.error("Forgot password error:", error);
      res.status(500).json({ message: "Failed to process password reset request" });
    }
  });

  app.post("/api/paid-auth/reset-password/:token", async (req, res) => {
    try {
      const { token } = req.params;
      const { newPassword } = req.body;

      if (!newPassword || newPassword.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }

      // Hash the token from URL to match database
      const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

      // Find user with valid token
      const user = await storage.getPaidUserByResetToken(hashedToken);
      if (!user) {
        return res.status(400).json({ message: "Invalid or expired reset token" });
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(newPassword, 10);

      // Update password and clear reset token
      await storage.updatePaidUserPassword(user.id, newPasswordHash);
      await storage.clearPaidUserResetToken(user.id);

      res.json({ message: "Password reset successful. You can now log in with your new password." });
    } catch (error) {
      console.error("Reset password error:", error);
      res.status(500).json({ message: "Failed to reset password" });
    }
  });

  // Admin routes
  app.post("/api/admin/posts", requireTwoFactor, async (req, res) => {
    try {
      // Parse and validate date string
      const dateString = req.body.date;
      const parsedDate = new Date(dateString);
      
      // Check for invalid date
      if (isNaN(parsedDate.getTime())) {
        return res.status(400).json({ message: "Invalid date format" });
      }

      // Validate request body with Zod schema
      const validationResult = insertPostSchema.safeParse({
        ...req.body,
        date: parsedDate,
      });

      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ message: validationError.message });
      }

      const post = await storage.createPost(validationResult.data);
      res.json(post);
    } catch (error) {
      console.error("Create post error:", error);
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.put("/api/admin/posts/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      
      // Parse and validate date string if provided
      const updatedData = { ...req.body };
      if (updatedData.date) {
        const parsedDate = new Date(updatedData.date);
        if (isNaN(parsedDate.getTime())) {
          return res.status(400).json({ message: "Invalid date format" });
        }
        updatedData.date = parsedDate;
      }

      // Validate request body with Zod schema (partial)
      const validationResult = insertPostSchema.partial().safeParse(updatedData);

      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ message: validationError.message });
      }

      const post = await storage.updatePost(id, validationResult.data);
      res.json(post);
    } catch (error) {
      console.error("Update post error:", error);
      res.status(500).json({ message: "Failed to update post" });
    }
  });

  app.delete("/api/admin/posts/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deletePost(id);
      res.json({ success: true, message: "Post deleted successfully" });
    } catch (error) {
      console.error("Delete post error:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  app.post("/api/admin/training-users", requireTwoFactor, async (req, res) => {
    try {
      // Validate request body with Zod
      const validationResult = createPaidUserSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Validation failed", 
          errors: validationResult.error.errors 
        });
      }

      const { email, password, name } = validationResult.data;

      // Check if user already exists
      const existingUser = await storage.getPaidUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "A user with this email already exists" });
      }

      // Hash the password
      const passwordHash = await bcrypt.hash(password, 10);

      // Create the paid user
      const user = await storage.createPaidUser({
        email,
        passwordHash,
        name,
        isPaid: true,
      });

      res.json({ 
        success: true, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name 
        } 
      });
    } catch (error) {
      console.error("Create training user error:", error);
      res.status(500).json({ message: "Failed to create training user" });
    }
  });

  // Object storage routes for file uploads
  app.post("/api/objects/upload", requireTwoFactor, async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ message: "Failed to get upload URL" });
    }
  });

  app.post("/api/training-files/upload", requireTwoFactor, async (req, res) => {
    try {
      if (!req.body.fileURL) {
        return res.status(400).json({ error: "fileURL is required" });
      }

      const objectStorageService = new ObjectStorageService();
      const objectPath = await objectStorageService.trySetObjectEntityAclPolicy(
        req.body.fileURL,
        {
          owner: req.session.userId!.toString(),
          visibility: "private",
        },
      );

      res.status(200).json({
        objectPath: objectPath,
      });
    } catch (error) {
      console.error("Error setting file ACL:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/blog-images/upload", requireTwoFactor, async (req, res) => {
    try {
      if (!req.body.fileURL) {
        return res.status(400).json({ error: "fileURL is required" });
      }

      const objectStorageService = new ObjectStorageService();
      const objectPath = await objectStorageService.trySetObjectEntityAclPolicy(
        req.body.fileURL,
        {
          owner: req.session.userId!.toString(),
          visibility: "public",
        },
      );

      res.status(200).json({
        objectPath: objectPath,
      });
    } catch (error) {
      console.error("Error setting image ACL:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Serve uploaded objects (images, files, etc.)
  app.get("/objects/*", async (req, res) => {
    try {
      const objectPath = req.path;
      const objectStorageService = new ObjectStorageService();
      
      // Get the object file
      const objectFile = await objectStorageService.getObjectEntityFile(objectPath);
      
      // Check if user can access this object
      const canAccess = await objectStorageService.canAccessObjectEntity({
        userId: req.session.userId?.toString(),
        objectFile,
        requestedPermission: ObjectPermission.READ,
      });

      if (!canAccess) {
        return res.status(403).json({ error: "Access denied" });
      }

      // Serve the object with a 1 hour cache for public images
      await objectStorageService.downloadObject(objectFile, res, 3600);
    } catch (error) {
      if (error instanceof ObjectNotFoundError) {
        return res.status(404).json({ error: "Object not found" });
      }
      console.error("Error serving object:", error);
      if (!res.headersSent) {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Training materials admin routes
  app.get("/api/admin/training-materials", requireTwoFactor, async (req, res) => {
    try {
      const materials = await storage.getAllTrainingMaterials();
      res.json(materials);
    } catch (error) {
      console.error("Error fetching training materials:", error);
      res.status(500).json({ message: "Failed to fetch training materials" });
    }
  });

  app.post("/api/admin/training-materials", requireTwoFactor, async (req, res) => {
    try {
      const material = await storage.createTrainingMaterial(req.body);
      res.json(material);
    } catch (error) {
      console.error("Error creating training material:", error);
      res.status(500).json({ message: "Failed to create training material" });
    }
  });

  app.put("/api/admin/training-materials/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      const material = await storage.updateTrainingMaterial(id, req.body);
      res.json(material);
    } catch (error) {
      console.error("Error updating training material:", error);
      res.status(500).json({ message: "Failed to update training material" });
    }
  });

  app.delete("/api/admin/training-materials/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteTrainingMaterial(id);
      res.json({ success: true, message: "Training material deleted successfully" });
    } catch (error) {
      console.error("Error deleting training material:", error);
      res.status(500).json({ message: "Failed to delete training material" });
    }
  });

  // Paid users admin routes
  app.get("/api/admin/paid-users", requireTwoFactor, async (req, res) => {
    try {
      const users = await storage.getAllPaidUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching paid users:", error);
      res.status(500).json({ message: "Failed to fetch paid users" });
    }
  });

  app.post("/api/admin/paid-users", requireTwoFactor, async (req, res) => {
    try {
      // Validate request body
      const validationResult = createPaidUserSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Validation failed", 
          errors: validationResult.error.format() 
        });
      }

      const { email, password, name } = validationResult.data;
      
      // Check if user already exists
      const existingUser = await storage.getPaidUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User with this email already exists" });
      }
      
      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);
      
      // Create user
      const user = await storage.createPaidUser({
        email,
        passwordHash,
        name,
        isPaid: true,
      });
      
      res.json(user);
    } catch (error) {
      console.error("Error creating paid user:", error);
      res.status(500).json({ message: "Failed to create paid user" });
    }
  });

  app.delete("/api/admin/paid-users/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deletePaidUser(id);
      res.json({ success: true, message: "Paid user deleted successfully" });
    } catch (error) {
      console.error("Error deleting paid user:", error);
      res.status(500).json({ message: "Failed to delete paid user" });
    }
  });

  // Posts routes
  app.get("/api/posts", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 100;
      const result = await storage.getAllPosts(page, pageSize);
      
      res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
      res.json(result);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.get("/api/posts/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 100;
      const result = await storage.getPostsByCategory(category, page, pageSize);
      res.json(result);
    } catch (error) {
      console.error("Error fetching posts by category:", error);
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.get("/api/posts/slug/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getPostBySlug(slug);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error fetching post:", error);
      res.status(500).json({ error: "Failed to fetch post" });
    }
  });

  app.get("/api/posts/featured", async (req, res) => {
    try {
      const posts = await storage.getFeaturedPosts();
      res.json({ posts, total: posts.length });
    } catch (error) {
      console.error("Error fetching featured posts:", error);
      res.status(500).json({ error: "Failed to fetch featured posts" });
    }
  });

  app.get("/api/posts/search", async (req, res) => {
    try {
      const { q, category } = req.query;
      const query = typeof q === "string" ? q : "";
      const categoryFilter = typeof category === "string" ? category : undefined;
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 100;
      
      const result = await storage.searchPosts(query, categoryFilter, page, pageSize);
      res.json(result);
    } catch (error) {
      console.error("Error searching posts:", error);
      res.status(500).json({ error: "Failed to search posts" });
    }
  });

  // Projects routes
  app.get("/api/projects", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 100;
      const result = await storage.getAllProjects(page, pageSize);
      res.json(result);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const project = await storage.getProjectBySlug(slug);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Error fetching project:", error);
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  // Admin Project routes (protected)
  app.post("/api/admin/projects", requireTwoFactor, async (req, res) => {
    try {
      const validationResult = insertProjectSchema.safeParse(req.body);
      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ message: validationError.message });
      }
      const project = await storage.createProject(validationResult.data);
      res.json(project);
    } catch (error) {
      console.error("Create project error:", error);
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  app.put("/api/admin/projects/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      const validationResult = insertProjectSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ message: validationError.message });
      }
      const project = await storage.updateProject(id, validationResult.data);
      res.json(project);
    } catch (error) {
      console.error("Update project error:", error);
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  app.delete("/api/admin/projects/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteProject(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete project error:", error);
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // About Me routes
  app.get("/api/about", async (req, res) => {
    try {
      const about = await storage.getAboutMe();
      if (!about) {
        return res.status(404).json({ error: "About content not found" });
      }
      res.json(about);
    } catch (error) {
      console.error("Error fetching about content:", error);
      res.status(500).json({ error: "Failed to fetch about content" });
    }
  });

  app.patch("/api/about", requireTwoFactor, async (req, res) => {
    try {
      const about = await storage.updateAboutMe(req.body);
      res.json(about);
    } catch (error) {
      console.error("Error updating about content:", error);
      res.status(500).json({ error: "Failed to update about content" });
    }
  });

  // Page Settings routes
  app.get("/api/page-settings", async (req, res) => {
    try {
      const settings = await storage.getAllPageSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching page settings:", error);
      res.status(500).json({ error: "Failed to fetch page settings" });
    }
  });

  app.get("/api/page-settings/:pageKey", async (req, res) => {
    try {
      const { pageKey } = req.params;
      const setting = await storage.getPageSettingByKey(pageKey);
      if (!setting) {
        return res.status(404).json({ error: "Page setting not found" });
      }
      res.json(setting);
    } catch (error) {
      console.error("Error fetching page setting:", error);
      res.status(500).json({ error: "Failed to fetch page setting" });
    }
  });

  app.patch("/api/admin/page-settings/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const setting = await storage.updatePageSetting(id, req.body);
      res.json(setting);
    } catch (error) {
      console.error("Error updating page setting:", error);
      res.status(500).json({ error: "Failed to update page setting" });
    }
  });

  // Lead capture routes
  app.post("/api/leads", async (req, res) => {
    try {
      const { name, email, source } = req.body;
      
      if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
      }

      const lead = await storage.createLead({ name, email, source: source || "ai-guide" });
      res.json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(500).json({ error: "Failed to capture lead" });
    }
  });

  app.get("/api/admin/leads", requireAuth, async (req, res) => {
    try {
      const { source } = req.query;
      const leads = source 
        ? await storage.getLeadsBySource(source as string)
        : await storage.getAllLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  // Paid user authentication routes
  app.post("/api/paid-auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getPaidUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.passwordHash);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Check if user has paid access
      if (!user.isPaid) {
        return res.status(403).json({ message: "Your subscription has expired. Please renew to access training materials." });
      }

      // Set session data
      req.session.paidUserId = user.id;
      req.session.paidUserEmail = user.email;

      // Check if this is first login
      if (user.firstLogin) {
        req.session.paidRequiresPasswordChange = true;
        return res.json({ requiresPasswordChange: true });
      }

      res.json({ 
        success: true, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name 
        } 
      });
    } catch (error) {
      console.error("Paid user login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/paid-auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Logout error:", err);
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  // Get current paid user
  app.get("/api/paid-auth/user", requirePaidUser, async (req, res) => {
    try {
      const userId = req.session.paidUserId!;
      const user = await storage.getPaidUserById(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Return user without password hash
      const { passwordHash, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get paid user error:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Subscription signup (public route)
  app.post("/api/subscribe", async (req, res) => {
    try {
      const { name, email, password, subscriptionPlan, subscriptionRenewalDate, stripeCustomerId, stripeSubscriptionId } = req.body;

      // Check if user already exists
      const existingUser = await storage.getPaidUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: "An account with this email already exists" });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Create user with subscription
      const user = await storage.createPaidUser({
        email,
        name,
        passwordHash,
        isPaid: true,
        subscriptionPlan,
        subscriptionStatus: "active",
        subscriptionRenewalDate: new Date(subscriptionRenewalDate),
        stripeCustomerId,
        stripeSubscriptionId,
        firstLogin: false, // Set to false since they just signed up
      });

      // Auto-login the user
      req.session.paidUserId = user.id;
      req.session.paidUserEmail = user.email;

      // Save session before responding
      req.session.save((err) => {
        if (err) {
          console.error("Session save error:", err);
          return res.status(500).json({ message: "Failed to create session" });
        }

        res.json({ 
          success: true, 
          user: { 
            id: user.id, 
            email: user.email, 
            name: user.name 
          } 
        });
      });
    } catch (error: any) {
      console.error("Subscription signup error:", error);
      res.status(500).json({ message: error.message || "Failed to create subscription" });
    }
  });

  // Paid user account settings
  app.post("/api/paid-auth/change-password", requirePaidUser, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const userId = req.session.paidUserId!;

      if (!currentPassword || !newPassword) {
        return res.status(400).json({ message: "Current password and new password are required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "New password must be at least 6 characters" });
      }

      // Get current user
      const user = await storage.getPaidUserById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Verify current password
      const isValidPassword = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid current password" });
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(newPassword, 10);

      // Update password
      await storage.updatePaidUserPassword(userId, newPasswordHash);

      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      console.error("Change password error:", error);
      res.status(500).json({ message: "Failed to update password" });
    }
  });

  // Training materials routes (protected)
  app.get("/api/training-materials", requirePaidUser, async (req, res) => {
    try {
      const { category } = req.query;
      
      let materials;
      if (category && typeof category === "string") {
        materials = await storage.getTrainingMaterialsByCategory(category);
      } else {
        materials = await storage.getAllTrainingMaterials();
      }
      
      res.json({ materials, total: materials.length });
    } catch (error) {
      console.error("Error fetching training materials:", error);
      res.status(500).json({ error: "Failed to fetch training materials" });
    }
  });

  // Sitemap route
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const { posts } = await storage.getAllPosts();
      const { projects } = await storage.getAllProjects();
      
      const baseUrl = process.env.REPLIT_DOMAINS 
        ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`
        : 'http://localhost:5000';

      const staticPages = [
        { url: `${baseUrl}/`, priority: '1.0', changefreq: 'daily' },
        { url: `${baseUrl}/about`, priority: '0.8', changefreq: 'monthly' },
        { url: `${baseUrl}/blog/tech`, priority: '0.9', changefreq: 'weekly' },
        { url: `${baseUrl}/blog/personal`, priority: '0.9', changefreq: 'weekly' },
        { url: `${baseUrl}/projects`, priority: '0.8', changefreq: 'monthly' },
      ];

      const postPages = posts.map(post => ({
        url: `${baseUrl}/blog/${post.category === "Tech Blog" ? "tech" : "personal"}/${post.slug}`,
        priority: '0.7',
        changefreq: 'monthly',
        lastmod: new Date(post.date).toISOString(),
      }));

      const projectPages = projects.map(project => ({
        url: `${baseUrl}/projects/${project.slug}`,
        priority: '0.7',
        changefreq: 'monthly',
      }));

      const allPages: Array<{
        url: string;
        priority: string;
        changefreq: string;
        lastmod?: string;
      }> = [...staticPages, ...postPages, ...projectPages];

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ''}
  </url>`).join('\n')}
</urlset>`;

      res.header('Content-Type', 'application/xml');
      res.send(sitemap);
    } catch (error) {
      console.error("Error generating sitemap:", error);
      res.status(500).send("Error generating sitemap");
    }
  });

  // Robots.txt route
  app.get("/robots.txt", (req, res) => {
    const baseUrl = process.env.REPLIT_DOMAINS 
      ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`
      : 'http://localhost:5000';

    const robots = `User-agent: *
Allow: /
Sitemap: ${baseUrl}/sitemap.xml`;

    res.header('Content-Type', 'text/plain');
    res.send(robots);
  });

  // Zoho OAuth routes
  app.post("/api/zoho/generate-auth-url", (req, res) => {
    try {
      const { clientId, redirectUri, domain } = req.body;
      
      if (!clientId || !redirectUri) {
        return res.status(400).json({ message: "Client ID and Redirect URI are required" });
      }

      const authDomain = domain || 'com';
      const scopes = 'ZohoMail.messages.ALL,ZohoMail.accounts.READ';
      
      const authUrl = `https://accounts.zoho.${authDomain}/oauth/v2/auth?` +
        `scope=${scopes}&` +
        `client_id=${clientId}&` +
        `response_type=code&` +
        `access_type=offline&` +
        `redirect_uri=${encodeURIComponent(redirectUri)}`;

      res.json({ authUrl });
    } catch (error) {
      console.error("Error generating auth URL:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/zoho/exchange-token", async (req, res) => {
    try {
      const { code, clientId, clientSecret, redirectUri, domain } = req.body;
      
      if (!code || !clientId || !clientSecret || !redirectUri) {
        return res.status(400).json({ message: "Missing required parameters" });
      }

      const authDomain = domain || 'com';
      const tokenUrl = `https://accounts.zoho.${authDomain}/oauth/v2/token`;
      
      const params = new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code'
      });

      const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString()
      });

      const data = await response.json();

      if (!response.ok) {
        return res.status(400).json({ 
          message: "Token exchange failed", 
          error: data 
        });
      }

      res.json({
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        expiresIn: data.expires_in
      });
    } catch (error) {
      console.error("Error exchanging token:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get Zoho account info (helper endpoint for setup - admin only)
  app.get("/api/zoho/account-info", requireTwoFactor, async (req, res) => {
    try {
      const { zohoMailService } = await import("./zohoMail");
      const accountInfo = await zohoMailService.getAccountInfo();
      res.json(accountInfo);
    } catch (error) {
      console.error("Error getting account info:", error);
      res.status(500).json({ 
        message: "Failed to get account info",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Contact form email endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email address" });
      }

      // Check if Zoho is configured
      if (!process.env.ZOHO_CLIENT_ID || !process.env.ZOHO_CLIENT_SECRET || !process.env.ZOHO_REFRESH_TOKEN || !process.env.ZOHO_ACCOUNT_ID) {
        console.error("Zoho Mail not configured - missing environment variables");
        return res.status(503).json({ 
          message: "Email service is not configured. Please contact the administrator." 
        });
      }

      const { zohoMailService } = await import("./zohoMail");

      const emailContent = `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #FF6A00;">New Contact Form Submission</h2>
            <p><strong>From:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <h3>Message:</h3>
            <p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${escapeHtml(message).replace(/\n/g, '<br>')}</p>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
            <p style="font-size: 12px; color: #666;">
              This email was sent from the Signal Orange contact form.
            </p>
          </body>
        </html>
      `;

      await zohoMailService.sendEmail({
        toAddress: process.env.ZOHO_FROM_EMAIL || 'contact@signalorange.io',
        subject: `Contact Form: Message from ${name}`,
        content: emailContent,
      });

      res.json({ success: true, message: "Message sent successfully" });
    } catch (error) {
      console.error("Error sending contact email:", error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      // Check if it's an account error
      if (errorMessage.includes('Account not exists') || errorMessage.includes('accountId')) {
        return res.status(500).json({ 
          message: "Email configuration error. Please verify Zoho account settings." 
        });
      }
      
      res.status(500).json({ 
        message: "Failed to send message. Please try again later." 
      });
    }
  });

  // Stock photo search route (Unsplash API proxy)
  app.get("/api/stock-photos/search", requireTwoFactor, async (req, res) => {
    try {
      const { query, page = "1", per_page = "12" } = req.query;
      
      if (!query || typeof query !== "string") {
        return res.status(400).json({ error: "Search query is required" });
      }

      const unsplashAccessKey = process.env.UNSPLASH_ACCESS_KEY;
      if (!unsplashAccessKey) {
        return res.status(503).json({ 
          error: "Stock photo service is not configured. Please add UNSPLASH_ACCESS_KEY to your environment." 
        });
      }

      const searchUrl = new URL("https://api.unsplash.com/search/photos");
      searchUrl.searchParams.set("query", query);
      searchUrl.searchParams.set("page", String(page));
      searchUrl.searchParams.set("per_page", String(per_page));
      searchUrl.searchParams.set("orientation", "landscape");

      const response = await fetch(searchUrl.toString(), {
        headers: {
          "Authorization": `Client-ID ${unsplashAccessKey}`,
          "Accept-Version": "v1",
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Unsplash API error:", response.status, errorText);
        return res.status(response.status).json({ 
          error: "Failed to search photos" 
        });
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Stock photo search error:", error);
      res.status(500).json({ error: "Failed to search stock photos" });
    }
  });

  // Analytics routes
  app.post("/api/track-view", async (req, res) => {
    try {
      const { path, postSlug } = req.body;
      const userAgent = req.headers["user-agent"] || "";
      const referrer = req.headers["referer"] || "";

      // Skip tracking for bots
      const botPatterns = /bot|crawler|spider|googlebot|bingbot|slurp|duckduckbot|facebookexternalhit|twitterbot/i;
      if (botPatterns.test(userAgent)) {
        return res.json({ success: true, tracked: false });
      }

      await storage.trackPageView({
        path,
        postSlug: postSlug || null,
        userAgent,
        referrer,
      });

      res.json({ success: true, tracked: true });
    } catch (error) {
      // Silently fail - don't break page loads for analytics
      console.error("Page view tracking error:", error);
      res.json({ success: false });
    }
  });

  app.get("/api/admin/analytics", requireTwoFactor, async (req, res) => {
    try {
      const days = parseInt(req.query.days as string) || 30;
      const analytics = await storage.getAnalytics(days);
      res.json(analytics);
    } catch (error) {
      console.error("Analytics fetch error:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // CX Book launch waitlist
  app.post("/api/cx-book/waitlist", async (req, res) => {
    try {
      const { email } = req.body;
      if (!email || typeof email !== "string") {
        return res.status(400).json({ error: "Valid email is required" });
      }
      const lead = await storage.createLead({
        name: "Book Waitlist",
        email: email.trim(),
        source: "cx-book-waitlist",
      });
      res.json({ success: true, id: lead.id });
    } catch (error) {
      console.error("Book waitlist error:", error);
      res.status(500).json({ error: "Failed to save email" });
    }
  });

  // Newsletter subscription routes (dedicated endpoint for email-only capture)
  app.post("/api/newsletter", async (req, res) => {
    try {
      const { email } = req.body;
      if (!email || typeof email !== "string") {
        return res.status(400).json({ message: "Valid email is required" });
      }
      const existing = await storage.getSubscriberByEmail(email);
      if (existing) {
        return res.json({ success: true, message: "You're already subscribed!" });
      }
      await storage.createSubscriber(email);
      res.json({ success: true, message: "You're subscribed! Insights coming your way." });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      res.status(500).json({ message: "Failed to subscribe" });
    }
  });

  app.post("/api/subscribe", async (req, res) => {
    try {
      const { email, name } = req.body;
      
      if (!email || typeof email !== "string") {
        return res.status(400).json({ message: "Valid email is required" });
      }

      // Check if already subscribed
      const existing = await storage.getSubscriberByEmail(email);
      if (existing) {
        return res.json({ success: true, message: "You're already subscribed!" });
      }

      await storage.createSubscriber(email, name);
      res.json({ success: true, message: "Successfully subscribed to the newsletter!" });
    } catch (error) {
      console.error("Subscription error:", error);
      res.status(500).json({ message: "Failed to subscribe" });
    }
  });

  app.post("/api/unsubscribe", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email || typeof email !== "string") {
        return res.status(400).json({ message: "Valid email is required" });
      }

      await storage.unsubscribe(email);
      res.json({ success: true, message: "Successfully unsubscribed" });
    } catch (error) {
      console.error("Unsubscribe error:", error);
      res.status(500).json({ message: "Failed to unsubscribe" });
    }
  });

  app.get("/api/admin/subscribers", requireTwoFactor, async (req, res) => {
    try {
      const subscribers = await storage.getAllSubscribers();
      res.json({ subscribers });
    } catch (error) {
      console.error("Get subscribers error:", error);
      res.status(500).json({ message: "Failed to get subscribers" });
    }
  });

  // Post like routes
  app.post("/api/posts/:postId/like", async (req, res) => {
    try {
      const { postId } = req.params;
      const { fingerprint } = req.body;
      
      if (!fingerprint || typeof fingerprint !== "string") {
        return res.status(400).json({ message: "Fingerprint is required" });
      }

      const result = await storage.likePost(postId, fingerprint);
      res.json(result);
    } catch (error) {
      console.error("Like error:", error);
      res.status(500).json({ message: "Failed to like post" });
    }
  });

  app.delete("/api/posts/:postId/like", async (req, res) => {
    try {
      const { postId } = req.params;
      const { fingerprint } = req.body;
      
      if (!fingerprint || typeof fingerprint !== "string") {
        return res.status(400).json({ message: "Fingerprint is required" });
      }

      const result = await storage.unlikePost(postId, fingerprint);
      res.json(result);
    } catch (error) {
      console.error("Unlike error:", error);
      res.status(500).json({ message: "Failed to unlike post" });
    }
  });

  app.get("/api/posts/:postId/likes", async (req, res) => {
    try {
      const { postId } = req.params;
      const fingerprint = req.query.fingerprint as string;
      
      const totalLikes = await storage.getPostLikes(postId);
      let hasLiked = false;
      
      if (fingerprint) {
        hasLiked = await storage.hasUserLikedPost(postId, fingerprint);
      }
      
      res.json({ totalLikes, hasLiked });
    } catch (error) {
      console.error("Get likes error:", error);
      res.status(500).json({ message: "Failed to get likes" });
    }
  });

  // Stripe routes for AI Productivity product
  // stripe-replit-sync integration
  app.get("/api/stripe/publishable-key", async (req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error) {
      console.error("Error getting publishable key:", error);
      res.status(500).json({ message: "Failed to get Stripe configuration" });
    }
  });

  app.get("/api/stripe/ai-productivity-price", async (req, res) => {
    try {
      // Query the AI Productivity product from the synced stripe schema
      // Use the live product ID to avoid test/live conflicts
      const result = await db.execute(sql`
        SELECT p.id as product_id, p.name, pr.id as price_id, pr.unit_amount, pr.currency
        FROM stripe.products p
        JOIN stripe.prices pr ON pr.product = p.id
        WHERE p.id = 'prod_TlFHXS0eLFDBCb' AND p.active = true AND pr.active = true
        LIMIT 1
      `);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json(result.rows[0]);
    } catch (error) {
      console.error("Error getting AI Productivity price:", error);
      res.status(500).json({ message: "Failed to get product price" });
    }
  });

  app.post("/api/stripe/create-checkout-session", async (req, res) => {
    try {
      const { email, name } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const stripe = await getUncachableStripeClient();

      // Use the live price ID directly - database may not be synced in production
      // Live product: prod_TlFHXS0eLFDBCb, Live price: price_1SnimTLT72JJG9gNaDaJuxSz
      const priceId = 'price_1SnimTLT72JJG9gNaDaJuxSz';
      const host = req.get('host') || 'localhost:5000';
      // Force HTTPS for production (Replit deployments are always HTTPS)
      const isProduction = process.env.REPLIT_DEPLOYMENT === '1' || host.includes('.replit.app');
      const protocol = isProduction ? 'https' : req.protocol;

      console.log(`Creating checkout session: host=${host}, protocol=${protocol}, priceId=${priceId}`);

      // Create a checkout session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: 'payment',
        customer_email: email,
        success_url: `${protocol}://${host}/ai-productivity/confirmation?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${protocol}://${host}/ai-productivity/checkout`,
        metadata: {
          customer_name: name || '',
          product_type: 'ai_productivity_guide',
        },
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (error: any) {
      console.error("Error creating checkout session:", error);
      const errorMessage = error?.message || "Unknown error";
      const errorType = error?.type || "unknown";
      console.error(`Checkout error details: type=${errorType}, message=${errorMessage}`);
      res.status(500).json({ 
        message: "Failed to create checkout session",
        error: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      });
    }
  });

  // Debug endpoint to check Stripe configuration
  app.get("/api/stripe/health", async (req, res) => {
    try {
      const stripe = await getUncachableStripeClient();
      // Try to list one product to verify connection
      const products = await stripe.products.list({ limit: 1 });
      res.json({ 
        status: "ok", 
        stripeConnected: true,
        productCount: products.data.length,
        keyPrefix: process.env.MY_STRIPE_KEY ? 'MY_STRIPE_KEY' : 'connector'
      });
    } catch (error: any) {
      console.error("Stripe health check failed:", error);
      res.status(500).json({ 
        status: "error", 
        message: error?.message || "Unknown error"
      });
    }
  });

  app.get("/api/stripe/verify-purchase/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const stripe = await getUncachableStripeClient();

      const session = await stripe.checkout.sessions.retrieve(sessionId);

      if (session.payment_status === 'paid') {
        res.json({ 
          verified: true, 
          email: session.customer_email,
          customerName: session.metadata?.customer_name || '',
        });
      } else {
        res.json({ verified: false });
      }
    } catch (error) {
      console.error("Error verifying purchase:", error);
      res.status(500).json({ message: "Failed to verify purchase" });
    }
  });

  // Promo Code Routes
  
  // POST /api/promo/validate - Validate a promo code
  app.post("/api/promo/validate", async (req, res) => {
    try {
      const { code } = req.body;

      if (!code) {
        return res.status(400).json({ valid: false, message: "Promo code is required" });
      }

      const [promoCode] = await db
        .select()
        .from(promoCodes)
        .where(eq(promoCodes.code, code.toUpperCase()));

      if (!promoCode) {
        return res.json({ valid: false, message: "Invalid promo code" });
      }

      if (!promoCode.isActive) {
        return res.json({ valid: false, message: "This promo code is no longer active" });
      }

      if (promoCode.expiresAt && new Date(promoCode.expiresAt) < new Date()) {
        return res.json({ valid: false, message: "This promo code has expired" });
      }

      if (promoCode.maxUses && promoCode.currentUses !== null && promoCode.currentUses >= promoCode.maxUses) {
        return res.json({ valid: false, message: "This promo code has reached its maximum uses" });
      }

      res.json({ valid: true, promoCodeId: promoCode.id });
    } catch (error) {
      console.error("Error validating promo code:", error);
      res.status(500).json({ valid: false, message: "Failed to validate promo code" });
    }
  });

  // POST /api/promo/redeem - Redeem a promo code
  app.post("/api/promo/redeem", async (req, res) => {
    try {
      const { code, email, name } = req.body;

      if (!code || !email) {
        return res.status(400).json({ success: false, message: "Promo code and email are required" });
      }

      const [promoCode] = await db
        .select()
        .from(promoCodes)
        .where(eq(promoCodes.code, code.toUpperCase()));

      if (!promoCode) {
        return res.json({ success: false, message: "Invalid promo code" });
      }

      if (!promoCode.isActive) {
        return res.json({ success: false, message: "This promo code is no longer active" });
      }

      if (promoCode.expiresAt && new Date(promoCode.expiresAt) < new Date()) {
        return res.json({ success: false, message: "This promo code has expired" });
      }

      if (promoCode.maxUses && promoCode.currentUses !== null && promoCode.currentUses >= promoCode.maxUses) {
        return res.json({ success: false, message: "This promo code has reached its maximum uses" });
      }

      // Atomic update with WHERE clause to prevent race conditions
      // This ensures current_uses can never exceed max_uses even under concurrent requests
      const updateResult = await db
        .update(promoCodes)
        .set({ currentUses: sql`COALESCE(current_uses, 0) + 1` })
        .where(
          promoCode.maxUses
            ? and(
                eq(promoCodes.id, promoCode.id),
                sql`COALESCE(current_uses, 0) < ${promoCode.maxUses}`
              )
            : eq(promoCodes.id, promoCode.id)
        )
        .returning();

      // If no rows were updated, the code has reached its max uses (race condition prevented)
      if (updateResult.length === 0) {
        return res.json({ success: false, message: "This promo code has reached its maximum uses" });
      }

      // Create purchase record
      const [purchase] = await db
        .insert(aiProductivityPurchases)
        .values({
          email,
          name: name || null,
          purchaseType: "promo",
          promoCodeId: promoCode.id,
          promoCode: promoCode.code,
        })
        .returning();

      res.json({ success: true, purchaseId: purchase.id, email });
    } catch (error) {
      console.error("Error redeeming promo code:", error);
      res.status(500).json({ success: false, message: "Failed to redeem promo code" });
    }
  });

  // POST /api/purchases/record - Record a paid purchase
  app.post("/api/purchases/record", async (req, res) => {
    try {
      const { email, name, stripeSessionId, amount } = req.body;

      if (!email || !stripeSessionId || amount === undefined) {
        return res.status(400).json({ success: false, message: "Email, stripeSessionId, and amount are required" });
      }

      const [purchase] = await db
        .insert(aiProductivityPurchases)
        .values({
          email,
          name: name || null,
          purchaseType: "paid",
          stripeSessionId,
          amount,
        })
        .returning();

      res.json({ success: true, purchaseId: purchase.id });
    } catch (error) {
      console.error("Error recording purchase:", error);
      res.status(500).json({ success: false, message: "Failed to record purchase" });
    }
  });

  // GET /api/purchases/verify/:purchaseId - Verify a purchase by ID
  app.get("/api/purchases/verify/:purchaseId", async (req, res) => {
    try {
      const { purchaseId } = req.params;

      if (!purchaseId) {
        return res.status(400).json({ verified: false, message: "Purchase ID is required" });
      }

      const [purchase] = await db
        .select()
        .from(aiProductivityPurchases)
        .where(eq(aiProductivityPurchases.id, purchaseId));

      if (!purchase) {
        return res.json({ verified: false, message: "Purchase not found" });
      }

      res.json({ 
        verified: true, 
        purchaseType: purchase.purchaseType,
        email: purchase.email,
      });
    } catch (error) {
      console.error("Error verifying purchase:", error);
      res.status(500).json({ verified: false, message: "Failed to verify purchase" });
    }
  });

  // GET /api/admin/promo-codes - List all promo codes (admin only)
  app.get("/api/admin/promo-codes", requireTwoFactor, async (req, res) => {
    try {
      const codes = await db
        .select()
        .from(promoCodes)
        .orderBy(desc(promoCodes.createdAt));

      res.json(codes);
    } catch (error) {
      console.error("Error fetching promo codes:", error);
      res.status(500).json({ message: "Failed to fetch promo codes" });
    }
  });

  // POST /api/admin/promo-codes - Create a new promo code (admin only)
  app.post("/api/admin/promo-codes", requireTwoFactor, async (req, res) => {
    try {
      const { code, description, maxUses, expiresAt } = req.body;

      if (!code) {
        return res.status(400).json({ success: false, message: "Promo code is required" });
      }

      // Check if code already exists
      const [existing] = await db
        .select()
        .from(promoCodes)
        .where(eq(promoCodes.code, code.toUpperCase()));

      if (existing) {
        return res.status(400).json({ success: false, message: "Promo code already exists" });
      }

      const [promoCode] = await db
        .insert(promoCodes)
        .values({
          code: code.toUpperCase(),
          description: description || null,
          maxUses: maxUses || null,
          expiresAt: expiresAt ? new Date(expiresAt) : null,
          isActive: true,
        })
        .returning();

      res.json({ success: true, promoCode });
    } catch (error: any) {
      console.error("Error creating promo code:", error);
      console.error("Error details:", error?.message, error?.code, error?.detail);
      res.status(500).json({ success: false, message: error?.message || "Failed to create promo code" });
    }
  });

  // DELETE /api/admin/promo-codes/:id - Delete a promo code (admin only)
  app.delete("/api/admin/promo-codes/:id", requireTwoFactor, async (req, res) => {
    try {
      const { id } = req.params;

      await db
        .delete(promoCodes)
        .where(eq(promoCodes.id, id));

      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting promo code:", error);
      res.status(500).json({ success: false, message: "Failed to delete promo code" });
    }
  });

  // GET /api/admin/purchases - List all AI Productivity purchases (admin only)
  app.get("/api/admin/purchases", requireTwoFactor, async (req, res) => {
    try {
      const purchases = await db
        .select()
        .from(aiProductivityPurchases)
        .orderBy(desc(aiProductivityPurchases.createdAt));

      res.json(purchases);
    } catch (error) {
      console.error("Error fetching purchases:", error);
      res.status(500).json({ message: "Failed to fetch purchases" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
