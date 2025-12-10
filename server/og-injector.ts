import { storage } from "./storage";

interface OGData {
  title: string;
  description: string;
  image: string;
  type: string;
  url: string;
}

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=630&fit=crop";
const SITE_NAME = "Signal Orange";
const DEFAULT_DESCRIPTION = "Insights on CX AI, contact centers, leadership, and technology innovation from Ken Drazin";

export async function getOGData(url: string, host: string): Promise<OGData> {
  const baseUrl = `https://${host}`;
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
