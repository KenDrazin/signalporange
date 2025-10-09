import { type Post, type InsertPost, type Project, type InsertProject } from "@shared/schema";
import { db } from "./db";
import { posts, projects } from "@shared/schema";
import { eq, desc, and, or, like, sql } from "drizzle-orm";

export interface IStorage {
  // Posts
  getAllPosts(page?: number, pageSize?: number): Promise<{ posts: Post[]; total: number }>;
  getPostsByCategory(category: string, page?: number, pageSize?: number): Promise<{ posts: Post[]; total: number }>;
  getPostBySlug(slug: string): Promise<Post | undefined>;
  getFeaturedPosts(): Promise<Post[]>;
  searchPosts(query: string, category?: string, page?: number, pageSize?: number): Promise<{ posts: Post[]; total: number }>;
  
  // Projects
  getAllProjects(page?: number, pageSize?: number): Promise<{ projects: Project[]; total: number }>;
  getProjectBySlug(slug: string): Promise<Project | undefined>;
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
}

export const storage = new DbStorage();
