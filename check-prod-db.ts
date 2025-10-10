import { drizzle } from 'drizzle-orm/neon-serverless';
import { posts } from './shared/schema';
import { sql } from 'drizzle-orm';
import ws from 'ws';

const DATABASE_URL = process.argv[2];
const db = drizzle({ connection: DATABASE_URL, ws: ws });

async function check() {
  const result = await db.select({ count: sql<number>`count(*)` }).from(posts);
  console.log(`Production database has ${result[0].count} posts`);
  
  const samplePosts = await db.select().from(posts).limit(3);
  console.log('\nSample posts:');
  samplePosts.forEach(p => console.log(`- ${p.title}`));
  
  process.exit(0);
}

check();
