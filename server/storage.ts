import { type Post, type InsertPost, type Project, type InsertProject, type AdminUser, type InsertAdminUser, type PaidUser, type InsertPaidUser, type TrainingMaterial, type InsertTrainingMaterial, type AboutMe, type InsertAboutMe, type PageSetting, type InsertPageSetting, type Lead, type InsertLead, type InsertPageView, type PageView, type Subscriber, type PostLike } from "@shared/schema";
import { db } from "./db";
import { posts, projects, adminUsers, paidUsers, trainingMaterials, aboutMe, pageSettings, leads, pageViews, subscribers, postLikes } from "@shared/schema";
import { eq, desc, and, or, like, sql, gte, count } from "drizzle-orm";

export interface IStorage {
  // Posts
  getAllPosts(page?: number, pageSize?: number): Promise<{ posts: Post[]; total: number }>;
  getPostsByCategory(category: string, page?: number, pageSize?: number): Promise<{ posts: Post[]; total: number }>;
  getPostBySlug(slug: string): Promise<Post | undefined>;
  getFeaturedPosts(): Promise<Post[]>;
  searchPosts(query: string, category?: string, page?: number, pageSize?: number): Promise<{ posts: Post[]; total: number }>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, post: Partial<InsertPost>): Promise<Post>;
  deletePost(id: string): Promise<void>;
  
  // Projects
  getAllProjects(page?: number, pageSize?: number): Promise<{ projects: Project[]; total: number }>;
  getProjectBySlug(slug: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  
  // Admin Users
  getAdminUserByUsername(username: string): Promise<AdminUser | undefined>;
  getAdminUserByEmail(email: string): Promise<AdminUser | undefined>;
  getAdminUserById(userId: string): Promise<AdminUser | undefined>;
  getAdminUserByResetToken(token: string): Promise<AdminUser | undefined>;
  createAdminUser(user: InsertAdminUser): Promise<AdminUser>;
  updateAdminUser2FA(userId: string, secret: string, enabled: boolean): Promise<void>;
  updateAdminUsername(userId: string, newUsername: string): Promise<void>;
  updateAdminPassword(userId: string, newPasswordHash: string): Promise<void>;
  updateAdminFirstLogin(userId: string, firstLogin: boolean): Promise<void>;
  setAdminResetToken(userId: string, token: string, expiry: Date): Promise<void>;
  clearAdminResetToken(userId: string): Promise<void>;

  // Paid Users
  getPaidUserByEmail(email: string): Promise<PaidUser | undefined>;
  getPaidUserById(userId: string): Promise<PaidUser | undefined>;
  getPaidUserByResetToken(token: string): Promise<PaidUser | undefined>;
  createPaidUser(user: InsertPaidUser): Promise<PaidUser>;
  updatePaidUserPassword(userId: string, newPasswordHash: string): Promise<void>;
  updatePaidUserFirstLogin(userId: string, firstLogin: boolean): Promise<void>;
  setPaidUserResetToken(userId: string, token: string, expiry: Date): Promise<void>;
  clearPaidUserResetToken(userId: string): Promise<void>;

  // Training Materials
  getAllTrainingMaterials(): Promise<TrainingMaterial[]>;
  getTrainingMaterialsByCategory(category: string): Promise<TrainingMaterial[]>;
  getTrainingMaterialById(id: string): Promise<TrainingMaterial | undefined>;
  createTrainingMaterial(material: InsertTrainingMaterial): Promise<TrainingMaterial>;
  updateTrainingMaterial(id: string, material: Partial<InsertTrainingMaterial>): Promise<TrainingMaterial>;
  deleteTrainingMaterial(id: string): Promise<void>;
  getAllPaidUsers(): Promise<PaidUser[]>;
  deletePaidUser(userId: string): Promise<void>;

  // About Me
  getAboutMe(): Promise<AboutMe | undefined>;
  updateAboutMe(data: InsertAboutMe): Promise<AboutMe>;

  // Page Settings
  getAllPageSettings(): Promise<PageSetting[]>;
  getPageSettingByKey(pageKey: string): Promise<PageSetting | undefined>;
  updatePageSetting(id: string, data: Partial<InsertPageSetting>): Promise<PageSetting>;
  seedPageSettings(): Promise<void>;

  // Leads
  createLead(lead: InsertLead): Promise<Lead>;
  getAllLeads(): Promise<Lead[]>;
  getLeadsBySource(source: string): Promise<Lead[]>;

  // Analytics
  trackPageView(view: InsertPageView): Promise<PageView>;
  getAnalytics(days?: number): Promise<{
    totalViews: number;
    viewsByPath: { path: string; views: number }[];
    viewsByPost: { slug: string; title: string; views: number }[];
    viewsByDay: { date: string; views: number }[];
  }>;

  // Subscribers (newsletter)
  createSubscriber(email: string, name?: string): Promise<{ id: string; email: string; name: string | null; isActive: boolean | null; createdAt: Date | null }>;
  getSubscriberByEmail(email: string): Promise<{ id: string; email: string } | undefined>;
  getAllSubscribers(): Promise<{ id: string; email: string; name: string | null; isActive: boolean | null; createdAt: Date | null }[]>;
  unsubscribe(email: string): Promise<void>;

  // Post Likes
  likePost(postId: string, fingerprint: string): Promise<{ liked: boolean; totalLikes: number }>;
  unlikePost(postId: string, fingerprint: string): Promise<{ totalLikes: number }>;
  getPostLikes(postId: string): Promise<number>;
  hasUserLikedPost(postId: string, fingerprint: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  // Posts
  async getAllPosts(page = 1, pageSize = 100): Promise<{ posts: Post[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const [postsResult, countResult] = await Promise.all([
      db.select().from(posts).orderBy(desc(posts.date)).limit(pageSize).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(posts)
    ]);
    return { posts: postsResult, total: Number(countResult[0].count) };
  }

  async getPostsByCategory(category: string, page = 1, pageSize = 100): Promise<{ posts: Post[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const [postsResult, countResult] = await Promise.all([
      db.select().from(posts).where(eq(posts.category, category)).orderBy(desc(posts.date)).limit(pageSize).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(posts).where(eq(posts.category, category))
    ]);
    return { posts: postsResult, total: Number(countResult[0].count) };
  }

  async getPostBySlug(slug: string): Promise<Post | undefined> {
    const result = await db.select().from(posts).where(eq(posts.slug, slug)).limit(1);
    return result[0];
  }

  async getFeaturedPosts(): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(eq(posts.featured, true))
      .orderBy(desc(posts.date));
  }

  async searchPosts(query: string, category?: string, page = 1, pageSize = 100): Promise<{ posts: Post[]; total: number }> {
    const searchPattern = `%${query}%`;
    const offset = (page - 1) * pageSize;
    
    const conditions = [
      or(
        like(posts.title, searchPattern),
        like(posts.excerpt, searchPattern),
        sql`EXISTS (SELECT 1 FROM unnest(${posts.tags}) AS tag WHERE tag LIKE ${searchPattern})`
      )
    ];

    if (category) {
      conditions.push(eq(posts.category, category));
    }

    const [postsResult, countResult] = await Promise.all([
      db.select().from(posts).where(and(...conditions)).orderBy(desc(posts.date)).limit(pageSize).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(posts).where(and(...conditions))
    ]);
    
    return { posts: postsResult, total: Number(countResult[0].count) };
  }

  // Projects
  async getAllProjects(page = 1, pageSize = 100): Promise<{ projects: Project[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const [projectsResult, countResult] = await Promise.all([
      db.select().from(projects).orderBy(desc(projects.createdAt)).limit(pageSize).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(projects)
    ]);
    return { projects: projectsResult, total: Number(countResult[0].count) };
  }

  async getProjectBySlug(slug: string): Promise<Project | undefined> {
    const result = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1);
    return result[0];
  }

  async createProject(project: InsertProject): Promise<Project> {
    const result = await db.insert(projects).values(project).returning();
    return result[0];
  }

  async updateProject(id: string, project: Partial<InsertProject>): Promise<Project> {
    const result = await db.update(projects).set(project).where(eq(projects.id, id)).returning();
    if (!result[0]) {
      throw new Error("Project not found");
    }
    return result[0];
  }

  async deleteProject(id: string): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  async createPost(post: InsertPost): Promise<Post> {
    const result = await db.insert(posts).values(post).returning();
    return result[0];
  }

  // Admin Users
  async getAdminUserByUsername(username: string): Promise<AdminUser | undefined> {
    const result = await db.select().from(adminUsers).where(eq(adminUsers.username, username)).limit(1);
    return result[0];
  }

  async createAdminUser(user: InsertAdminUser): Promise<AdminUser> {
    const result = await db.insert(adminUsers).values(user).returning();
    return result[0];
  }

  async updateAdminUser2FA(userId: string, secret: string, enabled: boolean): Promise<void> {
    await db.update(adminUsers)
      .set({ twoFactorSecret: secret, twoFactorEnabled: enabled })
      .where(eq(adminUsers.id, userId));
  }

  async getAdminUserById(userId: string): Promise<AdminUser | undefined> {
    const result = await db.select().from(adminUsers).where(eq(adminUsers.id, userId)).limit(1);
    return result[0];
  }

  async updateAdminUsername(userId: string, newUsername: string): Promise<void> {
    await db.update(adminUsers)
      .set({ username: newUsername })
      .where(eq(adminUsers.id, userId));
  }

  async updateAdminPassword(userId: string, newPasswordHash: string): Promise<void> {
    await db.update(adminUsers)
      .set({ passwordHash: newPasswordHash })
      .where(eq(adminUsers.id, userId));
  }

  async updateAdminFirstLogin(userId: string, firstLogin: boolean): Promise<void> {
    await db.update(adminUsers)
      .set({ firstLogin })
      .where(eq(adminUsers.id, userId));
  }

  // Paid Users
  async getPaidUserByEmail(email: string): Promise<PaidUser | undefined> {
    const result = await db.select().from(paidUsers).where(eq(paidUsers.email, email)).limit(1);
    return result[0];
  }

  async getPaidUserById(userId: string): Promise<PaidUser | undefined> {
    const result = await db.select().from(paidUsers).where(eq(paidUsers.id, userId)).limit(1);
    return result[0];
  }

  async createPaidUser(user: InsertPaidUser): Promise<PaidUser> {
    const result = await db.insert(paidUsers).values(user).returning();
    return result[0];
  }

  async updatePaidUserPassword(userId: string, newPasswordHash: string): Promise<void> {
    await db.update(paidUsers)
      .set({ passwordHash: newPasswordHash })
      .where(eq(paidUsers.id, userId));
  }

  async updatePaidUserFirstLogin(userId: string, firstLogin: boolean): Promise<void> {
    await db.update(paidUsers)
      .set({ firstLogin })
      .where(eq(paidUsers.id, userId));
  }

  // Training Materials
  async getAllTrainingMaterials(): Promise<TrainingMaterial[]> {
    return await db.select().from(trainingMaterials).orderBy(desc(trainingMaterials.createdAt));
  }

  async getTrainingMaterialsByCategory(category: string): Promise<TrainingMaterial[]> {
    return await db.select().from(trainingMaterials)
      .where(eq(trainingMaterials.category, category))
      .orderBy(desc(trainingMaterials.createdAt));
  }

  async getTrainingMaterialById(id: string): Promise<TrainingMaterial | undefined> {
    const result = await db.select().from(trainingMaterials).where(eq(trainingMaterials.id, id)).limit(1);
    return result[0];
  }

  async createTrainingMaterial(material: InsertTrainingMaterial): Promise<TrainingMaterial> {
    const result = await db.insert(trainingMaterials).values(material).returning();
    return result[0];
  }

  async updateTrainingMaterial(id: string, material: Partial<InsertTrainingMaterial>): Promise<TrainingMaterial> {
    const result = await db.update(trainingMaterials)
      .set(material)
      .where(eq(trainingMaterials.id, id))
      .returning();
    return result[0];
  }

  async deleteTrainingMaterial(id: string): Promise<void> {
    await db.delete(trainingMaterials).where(eq(trainingMaterials.id, id));
  }

  async getAllPaidUsers(): Promise<PaidUser[]> {
    return await db.select().from(paidUsers).orderBy(desc(paidUsers.createdAt));
  }

  async deletePaidUser(userId: string): Promise<void> {
    await db.delete(paidUsers).where(eq(paidUsers.id, userId));
  }

  // Post Management
  async updatePost(id: string, post: Partial<InsertPost>): Promise<Post> {
    const result = await db.update(posts)
      .set(post)
      .where(eq(posts.id, id))
      .returning();
    return result[0];
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  // Admin Password Reset
  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    const result = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
    return result[0];
  }

  async getAdminUserByResetToken(token: string): Promise<AdminUser | undefined> {
    const result = await db.select().from(adminUsers)
      .where(and(
        eq(adminUsers.resetToken, token),
        sql`${adminUsers.resetTokenExpiry} > NOW()`
      ))
      .limit(1);
    return result[0];
  }

  async setAdminResetToken(userId: string, token: string, expiry: Date): Promise<void> {
    await db.update(adminUsers)
      .set({ resetToken: token, resetTokenExpiry: expiry })
      .where(eq(adminUsers.id, userId));
  }

  async clearAdminResetToken(userId: string): Promise<void> {
    await db.update(adminUsers)
      .set({ resetToken: null, resetTokenExpiry: null })
      .where(eq(adminUsers.id, userId));
  }

  // Paid User Password Reset
  async getPaidUserByResetToken(token: string): Promise<PaidUser | undefined> {
    const result = await db.select().from(paidUsers)
      .where(and(
        eq(paidUsers.resetToken, token),
        sql`${paidUsers.resetTokenExpiry} > NOW()`
      ))
      .limit(1);
    return result[0];
  }

  async setPaidUserResetToken(userId: string, token: string, expiry: Date): Promise<void> {
    await db.update(paidUsers)
      .set({ resetToken: token, resetTokenExpiry: expiry })
      .where(eq(paidUsers.id, userId));
  }

  async clearPaidUserResetToken(userId: string): Promise<void> {
    await db.update(paidUsers)
      .set({ resetToken: null, resetTokenExpiry: null })
      .where(eq(paidUsers.id, userId));
  }

  // About Me
  async getAboutMe(): Promise<AboutMe | undefined> {
    const result = await db.select().from(aboutMe).limit(1);
    return result[0];
  }

  async updateAboutMe(data: InsertAboutMe): Promise<AboutMe> {
    const existing = await this.getAboutMe();
    
    if (existing) {
      const updated = await db
        .update(aboutMe)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(aboutMe.id, existing.id))
        .returning();
      return updated[0];
    } else {
      const created = await db.insert(aboutMe).values(data).returning();
      return created[0];
    }
  }

  // Page Settings
  async getAllPageSettings(): Promise<PageSetting[]> {
    return await db.select().from(pageSettings).orderBy(pageSettings.pageName);
  }

  async getPageSettingByKey(pageKey: string): Promise<PageSetting | undefined> {
    const result = await db.select().from(pageSettings).where(eq(pageSettings.pageKey, pageKey)).limit(1);
    return result[0];
  }

  async updatePageSetting(id: string, data: Partial<InsertPageSetting>): Promise<PageSetting> {
    const updated = await db
      .update(pageSettings)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(pageSettings.id, id))
      .returning();
    return updated[0];
  }

  async seedPageSettings(): Promise<void> {
    const defaultSettings: InsertPageSetting[] = [
      {
        pageKey: "about",
        pageName: "About Me",
        isEnabled: true,
      },
      {
        pageKey: "tech-blog",
        pageName: "Tech Blog",
        isEnabled: true,
      },
      {
        pageKey: "personal-blog",
        pageName: "Personal Blog",
        isEnabled: true,
      },
      {
        pageKey: "projects",
        pageName: "Projects",
        isEnabled: true,
      },
      {
        pageKey: "contact",
        pageName: "Contact",
        isEnabled: true,
      },
      {
        pageKey: "podcast",
        pageName: "Podcast",
        isEnabled: false,
        comingSoonMessage: "Our podcast is coming soon! Stay tuned for insights on CX AI and contact center innovation.",
      },
      {
        pageKey: "ai-guide",
        pageName: "AI Learning Guide",
        isEnabled: true,
        comingSoonMessage: "The AI Learning Guide is coming soon! Enter your email to be notified when it launches.",
      },
      {
        pageKey: "pricing",
        pageName: "Pricing",
        isEnabled: true,
      },
    ];

    // Check if any settings exist
    const existing = await this.getAllPageSettings();
    
    if (existing.length === 0) {
      // No settings exist, seed them all
      console.log("Seeding page settings...");
      await db.insert(pageSettings).values(defaultSettings);
      console.log("Page settings seeded successfully");
    } else {
      // Only add missing settings
      for (const setting of defaultSettings) {
        const exists = existing.find(s => s.pageKey === setting.pageKey);
        if (!exists) {
          console.log(`Adding missing page setting: ${setting.pageKey}`);
          await db.insert(pageSettings).values(setting);
        }
      }
    }
  }

  // Leads
  async createLead(lead: InsertLead): Promise<Lead> {
    const created = await db.insert(leads).values(lead).returning();
    return created[0];
  }

  async getAllLeads(): Promise<Lead[]> {
    return await db.select().from(leads).orderBy(desc(leads.createdAt));
  }

  async getLeadsBySource(source: string): Promise<Lead[]> {
    return await db.select().from(leads).where(eq(leads.source, source)).orderBy(desc(leads.createdAt));
  }

  // Analytics
  async trackPageView(view: InsertPageView): Promise<PageView> {
    const created = await db.insert(pageViews).values(view).returning();
    return created[0];
  }

  async getAnalytics(days = 30): Promise<{
    totalViews: number;
    viewsByPath: { path: string; views: number }[];
    viewsByPost: { slug: string; title: string; views: number }[];
    viewsByDay: { date: string; views: number }[];
  }> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Total views
    const totalResult = await db
      .select({ count: count() })
      .from(pageViews)
      .where(gte(pageViews.createdAt, startDate));
    const totalViews = Number(totalResult[0].count);

    // Views by path (top 20)
    const viewsByPath = await db
      .select({
        path: pageViews.path,
        views: count(),
      })
      .from(pageViews)
      .where(gte(pageViews.createdAt, startDate))
      .groupBy(pageViews.path)
      .orderBy(desc(count()))
      .limit(20);

    // Views by post (join with posts table to get titles)
    const postViewsRaw = await db
      .select({
        slug: pageViews.postSlug,
        views: count(),
      })
      .from(pageViews)
      .where(and(
        gte(pageViews.createdAt, startDate),
        sql`${pageViews.postSlug} IS NOT NULL`
      ))
      .groupBy(pageViews.postSlug)
      .orderBy(desc(count()))
      .limit(20);

    // Get post titles for the slugs
    const viewsByPost = await Promise.all(
      postViewsRaw.map(async (pv) => {
        const post = pv.slug ? await this.getPostBySlug(pv.slug) : null;
        return {
          slug: pv.slug || '',
          title: post?.title || pv.slug || 'Unknown',
          views: Number(pv.views),
        };
      })
    );

    // Views by day
    const viewsByDay = await db
      .select({
        date: sql<string>`DATE(${pageViews.createdAt})`.as('date'),
        views: count(),
      })
      .from(pageViews)
      .where(gte(pageViews.createdAt, startDate))
      .groupBy(sql`DATE(${pageViews.createdAt})`)
      .orderBy(sql`DATE(${pageViews.createdAt})`);

    return {
      totalViews,
      viewsByPath: viewsByPath.map(v => ({ path: v.path, views: Number(v.views) })),
      viewsByPost,
      viewsByDay: viewsByDay.map(v => ({ date: v.date, views: Number(v.views) })),
    };
  }

  // Subscribers (newsletter)
  async createSubscriber(email: string, name?: string): Promise<Subscriber> {
    const result = await db.insert(subscribers).values({
      email,
      name: name || null,
    }).returning();
    return result[0];
  }

  async getSubscriberByEmail(email: string): Promise<{ id: string; email: string } | undefined> {
    const result = await db.select({ id: subscribers.id, email: subscribers.email }).from(subscribers).where(eq(subscribers.email, email)).limit(1);
    return result[0];
  }

  async getAllSubscribers(): Promise<Subscriber[]> {
    return await db.select().from(subscribers).where(eq(subscribers.isActive, true)).orderBy(desc(subscribers.createdAt));
  }

  async unsubscribe(email: string): Promise<void> {
    await db.update(subscribers).set({ isActive: false }).where(eq(subscribers.email, email));
  }

  // Post Likes
  async likePost(postId: string, fingerprint: string): Promise<{ liked: boolean; totalLikes: number }> {
    // Check if already liked
    const existing = await db.select().from(postLikes).where(
      and(eq(postLikes.postId, postId), eq(postLikes.fingerprint, fingerprint))
    ).limit(1);
    
    if (existing.length > 0) {
      // Already liked, return current count
      const totalLikes = await this.getPostLikes(postId);
      return { liked: false, totalLikes };
    }

    // Add like
    await db.insert(postLikes).values({ postId, fingerprint });
    const totalLikes = await this.getPostLikes(postId);
    return { liked: true, totalLikes };
  }

  async unlikePost(postId: string, fingerprint: string): Promise<{ totalLikes: number }> {
    await db.delete(postLikes).where(
      and(eq(postLikes.postId, postId), eq(postLikes.fingerprint, fingerprint))
    );
    const totalLikes = await this.getPostLikes(postId);
    return { totalLikes };
  }

  async getPostLikes(postId: string): Promise<number> {
    const result = await db.select({ count: count() }).from(postLikes).where(eq(postLikes.postId, postId));
    return Number(result[0]?.count || 0);
  }

  async hasUserLikedPost(postId: string, fingerprint: string): Promise<boolean> {
    const result = await db.select().from(postLikes).where(
      and(eq(postLikes.postId, postId), eq(postLikes.fingerprint, fingerprint))
    ).limit(1);
    return result.length > 0;
  }
}

export const storage = new DbStorage();
