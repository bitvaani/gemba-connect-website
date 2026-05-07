export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
  };
}

/**
 * Master list of blog posts — sorted newest-first.
 * Both the listing page and header mega-menu read from this single source.
 * When you add a new blog post, put it at the TOP of this array.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "dashboards-dont-drive-decisions",
    title: "90% of Dashboards Don't Drive Decisions",
    subtitle: "The ₹15 Cr Cost of Inaction in Manufacturing Operations",
    image: "/blog-images/03-dashboards-dont-drive-decisions.jpg",
    date: "2026-05-06",
    readTime: "9 min read",
    category: "Decision Intelligence",
    excerpt:
      "You have real-time dashboards across production, sales, and the supply chain. Yet decisions still take days. This delay is not operational noise — it is a hidden cost.",
    author: {
      name: "Gemba Connect",
      role: "Operations Intelligence",
    },
  },
  {
    slug: "your-inventory-exists-your-visibility-doesnt",
    title: "Your Inventory Exists. Your Visibility Doesn't.",
    subtitle: "The Hidden ₹10 Cr Working Capital Trap in Manufacturing & FMCG",
    image: "/blog-images/02-your-inventory-exists.jpg",
    date: "2026-05-06",
    readTime: "10 min read",
    category: "Supply Chain & Inventory",
    excerpt:
      "Your balance sheet shows ₹180 Cr in inventory. Your operations behave like you have ₹60 Cr. This is not an inventory shortage — this is a visibility failure.",
    author: {
      name: "Gemba Connect",
      role: "Operations Intelligence",
    },
  },
  {
    slug: "your-erp-isnt-broken-your-execution-layer-is",
    title: "Your ERP Isn't Broken. Your Execution Layer Is.",
    subtitle: "The Hidden Automation Gap Destroying Manufacturing Margins",
    image: "/blog-images/01-your-erp-isnt-broken.jpg",
    date: "2026-05-05",
    readTime: "12 min read",
    category: "Manufacturing Operations",
    excerpt:
      "Your ERP shows 92% order fulfilment accuracy. Your customers experience 78% OTIF. That 14% gap is not a reporting issue — it is lost revenue, penalties, and credibility erosion.",
    author: {
      name: "Gemba Connect",
      role: "Operations Intelligence",
    },
  },
];
