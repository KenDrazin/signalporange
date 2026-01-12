import { storage } from "./storage";

interface OGData {
  title: string;
  description: string;
  image: string;
  type: string;
  url: string;
}

const DEFAULT_IMAGE = "https://signalorange.io/og-image.png";
const SITE_NAME = "Signal Orange";
const DEFAULT_DESCRIPTION = "Insights on CX AI, contact center innovation, and the intersection of technology and human connection.";

export async function getOGData(url: string, host: string): Promise<OGData> {
  const baseUrl = `https://signalorange.io`;
  const fullUrl = `${baseUrl}${url}`;
  
  const defaultData: OGData = {
    title: `${SITE_NAME} | CX AI & Contact Center Innovation`,
    description: DEFAULT_DESCRIPTION,
    image: DEFAULT_IMAGE,
    type: "website",
    url: fullUrl,
  };

  try {
    // Blog post pages
    const blogMatch = url.match(/^\/blog\/(tech|personal)\/([^\/]+)$/);
    if (blogMatch) {
      const slug = blogMatch[2];
      const post = await storage.getPostBySlug(slug);
      if (post) {
        return {
          title: `${post.title} | ${SITE_NAME}`,
          description: post.excerpt || DEFAULT_DESCRIPTION,
          image: post.image || DEFAULT_IMAGE,
          type: "article",
          url: fullUrl,
        };
      }
    }

    // Project detail pages
    const projectMatch = url.match(/^\/projects\/([^\/]+)$/);
    if (projectMatch) {
      const slug = projectMatch[1];
      const project = await storage.getProjectBySlug(slug);
      if (project) {
        return {
          title: `${project.title} | ${SITE_NAME}`,
          description: project.description || DEFAULT_DESCRIPTION,
          image: project.image || DEFAULT_IMAGE,
          type: "article",
          url: fullUrl,
        };
      }
    }

    // Static pages
    const staticPages: Record<string, Partial<OGData>> = {
      "/": {
        title: `${SITE_NAME} | CX AI & Contact Center Innovation`,
        description: DEFAULT_DESCRIPTION,
      },
      "/about": {
        title: `About Ken Drazin | ${SITE_NAME}`,
        description: "CX leader, AI enthusiast, and contact center innovator. Learn about my journey in customer experience technology.",
      },
      "/blog/tech": {
        title: `Tech Blog | ${SITE_NAME}`,
        description: "Insights on CX AI, contact center innovation, vendor comparisons, and technology leadership.",
      },
      "/blog/personal": {
        title: `Personal Blog | ${SITE_NAME}`,
        description: "Thoughts on productivity, travel, gear reviews, and life beyond the office.",
      },
      "/projects": {
        title: `Projects | ${SITE_NAME}`,
        description: "Professional projects showcasing CX transformation, AI implementation, and contact center innovation.",
      },
      "/podcast": {
        title: `Podcast | ${SITE_NAME}`,
        description: "Coming soon: discussions on CX AI, contact center innovation, and technology leadership.",
      },
      "/pricing": {
        title: `Pricing | ${SITE_NAME}`,
        description: "Access premium AI training materials and resources to accelerate your CX career.",
      },
      "/ai-guide": {
        title: `Free AI Learning Guide | ${SITE_NAME}`,
        description: "Get your free guide to mastering AI in customer experience. Essential knowledge for CX professionals.",
      },
      "/ai-productivity": {
        title: `AI for Everyday Productivity | ${SITE_NAME}`,
        description: "Master ChatGPT, Claude & Gemini with 50 ready-to-use prompts. Transform how you work with practical AI techniques that deliver real results.",
        image: "https://signalorange.io/og-ai-productivity.jpg",
      },
      "/ai-productivity/free": {
        title: `10 Free AI Prompts | ${SITE_NAME}`,
        description: "Get 10 high-impact AI prompts for free. Experience the power of structured prompting before you buy.",
        image: "https://signalorange.io/og-ai-productivity.jpg",
      },
      "/contact": {
        title: `Contact | ${SITE_NAME}`,
        description: "Get in touch to discuss CX AI, contact center innovation, or collaboration opportunities.",
      },
    };

    if (staticPages[url]) {
      return {
        ...defaultData,
        ...staticPages[url],
      };
    }

    return defaultData;
  } catch (error) {
    console.error("Error generating OG data:", error);
    return defaultData;
  }
}

export function injectOGTags(html: string, ogData: OGData): string {
  return html
    .replace(/__OG_TITLE__/g, escapeHtml(ogData.title))
    .replace(/__OG_DESCRIPTION__/g, escapeHtml(ogData.description))
    .replace(/__OG_IMAGE__/g, escapeHtml(ogData.image))
    .replace(/__OG_TYPE__/g, escapeHtml(ogData.type))
    .replace(/__OG_URL__/g, escapeHtml(ogData.url));
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
