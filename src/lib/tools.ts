export const TOOL_CATEGORIES = ["Uploads", "Design", "ID", "Documents", "Calculators"] as const;
export type ToolCategory = (typeof TOOL_CATEGORIES)[number];

export interface ToolItem {
  slug: string;
  title: string;
  /** Address embedded in the iframe and used by "Open in new tab". */
  href: string;
  description: string;
  category: ToolCategory;
  /** Preview image shown on the card. Lives in /public/tool-previews (swap the file for a real screenshot). */
  preview: string;
  /** Local-only tool: hidden in production, because "localhost" there is the visitor's own computer. */
  devOnly?: boolean;
}

const ALL_TOOLS: readonly ToolItem[] = [
  {
    slug: "uploads",
    title: "Admin Uploads",
    href: "https://dsuploads.vercel.app/api/admin",
    description: "Upload and manage files, assets, and admin data.",
    category: "Uploads",
    preview: "/tool-previews/admin-uploads.png",
  },
  {
    slug: "photocollage",
    title: "Photo Collage",
    href: "https://dsphotocollage.vercel.app",
    description: "Combine multiple photos into a single collage.",
    category: "Design",
    preview: "/tool-previews/photo-layout.png",
  },
  {
    slug: "rushidpacks",
    title: "Rush ID Packs",
    href: "https://dsrushidpacks.vercel.app/",
    description: "Generate and print ID card packs in bulk.",
    category: "ID",
    preview: "/tool-previews/id-templates.png",
  },
  {
    slug: "resumetemp",
    title: "Resume Templates",
    href: "https://dsresumetemp.vercel.app/",
    description: "Browse and fill professional resume templates.",
    category: "Documents",
    preview: "/tool-previews/resume-builder.png",
  },
  {
    slug: "unitconverter",
    title: "Unit Converter",
    href: "https://dsunitconverter.vercel.app/",
    description: "Convert between units of length, weight, area and more.",
    category: "Calculators",
    preview: "/tool-previews/unit-converter.png",
  },
   {
    slug: "filequeue",
    title: "File Queue",
    href: "https://dsfile-queue.vercel.app/",
    description: "It queue files more easily.",
    category: "Documents",
    preview: "/tool-previews/files-queue.png",
  },
     {
    slug: "tarpapel",
    title: "Tarpapel Maker",
    href: "https://dstarpapel.vercel.app/",
    description: "Upload an image, set any size, and print it or save it as a PDF, on one page or tiled across multiple sheets for easy assembly.",
    category: "Documents",
    preview: "/tool-previews/tarpapel.png",
  },
];

const IS_PRODUCTION = process.env.NODE_ENV === "production";

/** Tools shown in the app. Dev-only tools are left out of production builds. */
export const TOOL_ITEMS: readonly ToolItem[] = ALL_TOOLS.filter((tool) => !(tool.devOnly && IS_PRODUCTION));

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOL_ITEMS.find((tool) => tool.slug === slug);
}

/** Filter used by the Tools page: free-text search plus an optional category. */
export function filterTools(tools: readonly ToolItem[], query: string, category: ToolCategory | "All"): ToolItem[] {
  const q = query.trim().toLowerCase();
  return tools.filter((tool) => {
    const matchesCategory = category === "All" || tool.category === category;
    const matchesQuery = !q || tool.title.toLowerCase().includes(q) || tool.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}
