import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const posts = pgTable("posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  image: text("image").notNull(),
  category: text("category").notNull(), // "Tech Blog" or "Personal Blog"
  slug: text("slug").notNull().unique(),
  date: timestamp("date").notNull(),
  readTime: integer("read_time").notNull(),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_posts_category").on(table.category),
  index("idx_posts_featured").on(table.featured),
  index("idx_posts_date").on(table.date),
]);

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  outcome: text("outcome").notNull(),
  metric: text("metric"),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  slug: text("slug").notNull().unique(),
  image: text("image"),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").unique(),
  passwordHash: text("password_hash").notNull(),
  twoFactorSecret: text("two_factor_secret"),
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  firstLogin: boolean("first_login").default(true),
  resetToken: text("reset_token"),
  resetTokenExpiry: timestamp("reset_token_expiry"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const paidUsers = pgTable("paid_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  isPaid: boolean("is_paid").default(true),
  subscriptionPlan: text("subscription_plan"), // "monthly" or "yearly"
  subscriptionStatus: text("subscription_status").default("active"), // "active", "canceled", "past_due"
  subscriptionRenewalDate: timestamp("subscription_renewal_date"),
  stripeCustomerId: text("stripe_customer_id"), // For real Stripe integration later
  stripeSubscriptionId: text("stripe_subscription_id"), // For real Stripe integration later
  firstLogin: boolean("first_login").default(true),
  resetToken: text("reset_token"),
  resetTokenExpiry: timestamp("reset_token_expiry"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const trainingMaterials = pgTable("training_materials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  fileUrl: text("file_url").notNull(),
  fileType: text("file_type").notNull(), // "pdf", "video", "doc", etc.
  category: text("category").notNull(), // "Fundamentals", "Advanced", "Use Cases", etc.
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_training_materials_category").on(table.category),
]);

export const aboutMe = pgTable("about_me", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(), // e.g., "Transforming customer experience..."
  bio: text("bio").notNull(), // Rich text HTML content
  profileImage: text("profile_image"),
  email: text("email").notNull(),
  linkedinUrl: text("linkedin_url").notNull(),
  skills: text("skills").array().notNull().default(sql`ARRAY[]::text[]`),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const pageSettings = pgTable("page_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pageKey: text("page_key").notNull().unique(), // "about", "projects", "contact", "podcast", "tech-blog", "personal-blog"
  pageName: text("page_name").notNull(), // Display name like "Projects", "About Me"
  isEnabled: boolean("is_enabled").default(true),
  comingSoonMessage: text("coming_soon_message"), // Optional custom message
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  source: text("source").default("ai-guide"), // Track which landing page they came from
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_leads_source").on(table.source),
]);

// Page views tracking for analytics
export const pageViews = pgTable("page_views", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  path: text("path").notNull(),
  postSlug: text("post_slug"), // Optional: for blog post views
  userAgent: text("user_agent"),
  referrer: text("referrer"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_page_views_path").on(table.path),
  index("idx_page_views_post_slug").on(table.postSlug),
  index("idx_page_views_created_at").on(table.createdAt),
]);

// Newsletter subscribers
export const subscribers = pgTable("subscribers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_subscribers_email").on(table.email),
  index("idx_subscribers_is_active").on(table.isActive),
]);

// Promo codes for AI Productivity guide
export const promoCodes = pgTable("promo_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(),
  description: text("description"),
  maxUses: integer("max_uses"), // null means unlimited
  currentUses: integer("current_uses").default(0),
  isActive: boolean("is_active").default(true),
  expiresAt: timestamp("expires_at"), // null means never expires
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_promo_codes_code").on(table.code),
  index("idx_promo_codes_is_active").on(table.isActive),
]);

// AI Productivity purchases (both paid and promo)
export const aiProductivityPurchases = pgTable("ai_productivity_purchases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  name: text("name"),
  purchaseType: text("purchase_type").notNull(), // "paid" or "promo"
  stripeSessionId: text("stripe_session_id"), // null for promo purchases
  promoCodeId: varchar("promo_code_id"), // null for paid purchases
  promoCode: text("promo_code"), // Store the actual code used for reference
  amount: integer("amount"), // Amount paid in cents (null for promo)
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_ai_productivity_purchases_email").on(table.email),
  index("idx_ai_productivity_purchases_type").on(table.purchaseType),
]);

// Post likes (anonymous, tracked by fingerprint to prevent spam)
export const postLikes = pgTable("post_likes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull(),
  fingerprint: text("fingerprint").notNull(), // Browser fingerprint or hashed IP
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_post_likes_post_id").on(table.postId),
  index("idx_post_likes_fingerprint").on(table.fingerprint),
]);

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertAdminUserSchema = createInsertSchema(adminUsers).omit({
  id: true,
  createdAt: true,
});

export const insertPaidUserSchema = createInsertSchema(paidUsers).omit({
  id: true,
  createdAt: true,
});

export const insertTrainingMaterialSchema = createInsertSchema(trainingMaterials).omit({
  id: true,
  createdAt: true,
});

export const insertAboutMeSchema = createInsertSchema(aboutMe).omit({
  id: true,
  updatedAt: true,
});

export const insertPageSettingSchema = createInsertSchema(pageSettings).omit({
  id: true,
  updatedAt: true,
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
});

export const insertPageViewSchema = createInsertSchema(pageViews).omit({
  id: true,
  createdAt: true,
});

export const insertSubscriberSchema = createInsertSchema(subscribers).omit({
  id: true,
  createdAt: true,
});

export const insertPostLikeSchema = createInsertSchema(postLikes).omit({
  id: true,
  createdAt: true,
});

export const insertPromoCodeSchema = createInsertSchema(promoCodes).omit({
  id: true,
  createdAt: true,
  currentUses: true,
});

export const insertAIProductivityPurchaseSchema = createInsertSchema(aiProductivityPurchases).omit({
  id: true,
  createdAt: true,
});

export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof posts.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertPaidUser = z.infer<typeof insertPaidUserSchema>;
export type PaidUser = typeof paidUsers.$inferSelect;
export type InsertTrainingMaterial = z.infer<typeof insertTrainingMaterialSchema>;
export type TrainingMaterial = typeof trainingMaterials.$inferSelect;
export type InsertAboutMe = z.infer<typeof insertAboutMeSchema>;
export type AboutMe = typeof aboutMe.$inferSelect;
export type InsertPageSetting = z.infer<typeof insertPageSettingSchema>;
export type PageSetting = typeof pageSettings.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertPageView = z.infer<typeof insertPageViewSchema>;
export type PageView = typeof pageViews.$inferSelect;
export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;
export type Subscriber = typeof subscribers.$inferSelect;
export type InsertPostLike = z.infer<typeof insertPostLikeSchema>;
export type PostLike = typeof postLikes.$inferSelect;
export type InsertPromoCode = z.infer<typeof insertPromoCodeSchema>;
export type PromoCode = typeof promoCodes.$inferSelect;
export type InsertAIProductivityPurchase = z.infer<typeof insertAIProductivityPurchaseSchema>;
export type AIProductivityPurchase = typeof aiProductivityPurchases.$inferSelect;

// Schema for admin creating paid users (requires plain password instead of hash)
export const createPaidUserSchema = z.object({
  email: z.string().email("Must be a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Name is required"),
});

export type CreatePaidUser = z.infer<typeof createPaidUserSchema>;
