import { drizzle } from 'drizzle-orm/neon-serverless';
import { posts, projects } from './shared/schema';
import ws from 'ws';

// Use production DATABASE_URL from command line argument
const DATABASE_URL = process.argv[2];

if (!DATABASE_URL) {
  console.error('❌ Please provide DATABASE_URL as argument');
  console.error('Usage: tsx seed-production.ts "postgresql://..."');
  process.exit(1);
}

const db = drizzle({
  connection: DATABASE_URL,
  ws: ws
});

const techPostsData = [
  {
    title: "The Future of AI in Contact Centers: What Leaders Need to Know",
    excerpt: "Exploring how artificial intelligence is transforming customer experience and what it means for contact center strategy in 2024 and beyond.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
    category: "Tech Blog",
    slug: "ai-contact-centers-future",
    date: new Date("2024-03-15"),
    readTime: 8,
    tags: ["AI", "Contact Centers", "CX Strategy"],
    featured: true,
  },
  {
    title: "Building High-Performance Teams in Remote Contact Centers",
    excerpt: "Best practices and strategies for maintaining team cohesion and productivity in distributed customer service environments.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "remote-contact-center-teams",
    date: new Date("2024-02-20"),
    readTime: 6,
    tags: ["Leadership", "Remote Work", "Team Building"],
  },
  {
    title: "Comparing Top Contact Center Platforms: A 2024 Analysis",
    excerpt: "An in-depth comparison of leading contact center platforms, examining features, pricing, and use cases.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "contact-center-platforms-2024",
    date: new Date("2024-01-18"),
    readTime: 12,
    tags: ["Platform Comparison", "Vendor Analysis", "Technology"],
  },
  {
    title: "The ROI of CX AI: Measuring What Matters",
    excerpt: "How to calculate and demonstrate the return on investment for AI implementations in customer experience.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "cx-ai-roi-measurement",
    date: new Date("2023-12-10"),
    readTime: 10,
    tags: ["AI", "ROI", "CX Strategy", "Analytics"],
  },
  {
    title: "Omnichannel Strategy: Beyond the Buzzword",
    excerpt: "Practical steps to implement a true omnichannel customer experience strategy that delivers results.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "omnichannel-strategy-practical",
    date: new Date("2023-11-05"),
    readTime: 9,
    tags: ["Omnichannel", "Strategy", "CX"],
  },
  {
    title: "Data Privacy in Contact Centers: What You Need to Know",
    excerpt: "Navigating GDPR, CCPA, and other privacy regulations in customer service operations.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "contact-center-data-privacy",
    date: new Date("2023-10-20"),
    readTime: 7,
    tags: ["Privacy", "Compliance", "Data Security"],
  },
  {
    title: "Agent Burnout: Recognition and Prevention Strategies",
    excerpt: "Identifying the signs of agent burnout and implementing effective prevention programs.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "agent-burnout-prevention",
    date: new Date("2023-09-15"),
    readTime: 8,
    tags: ["Leadership", "Wellness", "Management"],
  },
  {
    title: "Voice of Customer Programs That Actually Work",
    excerpt: "How to design and implement VoC programs that drive actionable insights and business improvements.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "voc-programs-effective",
    date: new Date("2023-08-22"),
    readTime: 11,
    tags: ["VoC", "Customer Feedback", "Analytics"],
  },
  {
    title: "The Rise of Conversational AI in Customer Service",
    excerpt: "Understanding chatbots, virtual assistants, and the future of automated customer interactions.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "conversational-ai-customer-service",
    date: new Date("2023-07-10"),
    readTime: 9,
    tags: ["AI", "Chatbots", "Automation"],
  },
  {
    title: "Quality Assurance in the Age of AI",
    excerpt: "How AI is transforming QA processes and what it means for contact center quality management.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "qa-ai-transformation",
    date: new Date("2023-06-05"),
    readTime: 7,
    tags: ["QA", "AI", "Quality Management"],
  },
  {
    title: "Cloud Migration for Contact Centers: A Step-by-Step Guide",
    excerpt: "Planning and executing a successful migration from on-premise to cloud-based contact center solutions.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "cloud-migration-guide",
    date: new Date("2023-05-18"),
    readTime: 13,
    tags: ["Cloud", "Migration", "Infrastructure"],
  },
  {
    title: "Customer Journey Mapping for Contact Center Excellence",
    excerpt: "Using journey maps to identify pain points and optimize the customer experience.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop",
    category: "Tech Blog",
    slug: "customer-journey-mapping",
    date: new Date("2023-04-12"),
    readTime: 10,
    tags: ["CX", "Journey Mapping", "Strategy"],
  },
];

const personalPostsData = [
  {
    title: "My Morning Routine: Optimized for Peak Productivity",
    excerpt: "How I structure my mornings to maximize focus, energy, and output throughout the day.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "morning-routine-productivity",
    date: new Date("2024-02-28"),
    readTime: 5,
    tags: ["Productivity", "Routines", "Wellness"],
    featured: true,
  },
  {
    title: "My Essential Travel Gear for Digital Nomads",
    excerpt: "A curated list of must-have items that make working from anywhere possible and productive.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "travel-gear-essentials",
    date: new Date("2024-01-10"),
    readTime: 5,
    tags: ["Travel", "Productivity", "Gear"],
  },
  {
    title: "Why YETI Products Are Worth the Investment",
    excerpt: "Breaking down the quality, durability, and performance that justify the premium price point.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "yeti-investment-worth",
    date: new Date("2023-12-05"),
    readTime: 4,
    tags: ["YETI", "Gear Review", "Quality"],
  },
  {
    title: "Building a Second Brain: My PKM System",
    excerpt: "How I organize knowledge, ideas, and insights using a personal knowledge management system.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "second-brain-pkm-system",
    date: new Date("2023-11-20"),
    readTime: 8,
    tags: ["Productivity", "Knowledge Management", "Tools"],
  },
  {
    title: "The Best Coffee Shops for Remote Work",
    excerpt: "My favorite coffee shops around the world that offer the perfect environment for focused work.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "best-coffee-shops-remote-work",
    date: new Date("2023-10-08"),
    readTime: 6,
    tags: ["Travel", "Remote Work", "Coffee"],
  },
  {
    title: "My YETI Collection: A Comprehensive Review",
    excerpt: "Every YETI product I own, ranked and reviewed based on real-world usage over multiple years.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "yeti-collection-review",
    date: new Date("2023-09-14"),
    readTime: 7,
    tags: ["YETI", "Reviews", "Outdoor Gear"],
  },
  {
    title: "Time Blocking: The Ultimate Focus Technique",
    excerpt: "How I use time blocking to eliminate distractions and accomplish more in less time.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "time-blocking-focus-technique",
    date: new Date("2023-08-03"),
    readTime: 6,
    tags: ["Productivity", "Focus", "Time Management"],
  },
  {
    title: "Minimalist Packing: Everything I Need in a 40L Backpack",
    excerpt: "How to pack for extended travel with just one carry-on bag and still have everything you need.",
    content: "Full article content here...",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop",
    category: "Personal Blog",
    slug: "minimalist-packing-guide",
    date: new Date("2023-07-22"),
    readTime: 5,
    tags: ["Travel", "Minimalism", "Packing"],
  },
];

const projectsData = [
  {
    title: "AI Callback System",
    description: "Intelligent callback queue management system",
    outcome: "Implemented intelligent callback queue management that significantly reduced customer wait times and improved satisfaction scores.",
    metric: "27% reduction in hold time",
    tags: ["AI", "CX", "Contact Centers"],
    slug: "ai-callback-system",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=500&fit=crop",
    content: "Detailed project information here...",
  },
  {
    title: "Omnichannel Platform Migration",
    description: "Complete platform modernization project",
    outcome: "Led the migration from legacy systems to a modern omnichannel platform supporting chat, voice, and social media.",
    metric: "40% increase in agent efficiency",
    tags: ["Platform Migration", "Strategy", "Omnichannel"],
    slug: "omnichannel-migration",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    content: "Detailed project information here...",
  },
  {
    title: "Customer Sentiment Analysis",
    description: "Real-time sentiment analysis for customer interactions",
    outcome: "Deployed real-time sentiment analysis to help agents better understand and respond to customer emotions.",
    metric: "15% improvement in CSAT",
    tags: ["AI", "Analytics", "CX"],
    slug: "sentiment-analysis",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    content: "Detailed project information here...",
  },
  {
    title: "Voice Analytics Implementation",
    description: "Speech analytics for quality improvement",
    outcome: "Implemented voice analytics to automatically identify trends, compliance issues, and coaching opportunities.",
    metric: "50% reduction in QA review time",
    tags: ["Analytics", "Voice", "Quality"],
    slug: "voice-analytics",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=500&fit=crop",
    content: "Detailed project information here...",
  },
  {
    title: "Agent Training Platform",
    description: "Gamified learning management system",
    outcome: "Created an engaging training platform with gamification elements that improved knowledge retention and reduced onboarding time.",
    metric: "35% faster agent onboarding",
    tags: ["Training", "Platform", "Gamification"],
    slug: "agent-training-platform",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop",
    content: "Detailed project information here...",
  },
  {
    title: "Self-Service Portal Redesign",
    description: "Customer-centric self-service experience",
    outcome: "Redesigned the self-service portal with improved UX, reducing the need for agent-assisted support.",
    metric: "60% increase in self-service adoption",
    tags: ["UX", "Self-Service", "CX"],
    slug: "self-service-redesign",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    content: "Detailed project information here...",
  },
];

async function seed() {
  console.log("🌱 Seeding production database...");

  try {
    console.log("📝 Inserting posts...");
    await db.insert(posts).values([...techPostsData, ...personalPostsData]);
    console.log(`✅ Inserted ${techPostsData.length + personalPostsData.length} posts`);

    console.log("🚀 Inserting projects...");
    await db.insert(projects).values(projectsData);
    console.log(`✅ Inserted ${projectsData.length} projects`);

    console.log("✨ Production database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding production database:", error);
    process.exit(1);
  }
}

seed();
