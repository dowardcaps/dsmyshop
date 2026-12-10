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
    preview: "/tool-previews/uploads.svg",
  },
  {
    slug: "photocollage",
    title: "Photo Collage",
    href: "https://dsphotocollage.vercel.app",
    description: "Combine multiple photos into a single collage.",
    category: "Design",
    preview: "/tool-previews/photocollage.svg",
  },
  {
    slug: "rushidpacks",
    title: "Rush ID Packs",
    href: "https://dsrushidpacks.vercel.app/",
    description: "Generate and print ID card packs in bulk.",
    category: "ID",
    preview: "/tool-previews/rushidpacks.svg",
  },
  {
    slug: "resumetemp",
    title: "Resume Templates",
    href: "https://dsresumetemp.vercel.app/",
    description: "Browse and fill professional resume templates.",
    category: "Documents",
    preview: "/tool-previews/resumetemp.svg",
  },
  {
    slug: "unitconverter",
    title: "Unit Converter",
    href: "https://dsunitconverter.vercel.app/",
    description: "Convert between units of length, weight, area and more.",
    category: "Calculators",
    preview: "/tool-previews/unitconverter.svg",
  },
  {
    slug: "bgremover",
    title: "Background Remover",
    // Port 3001: DS Finance itself runs on 3000, so this must not point at 3000.
    href: "http://localhost:3001/",
    description: "Remove image backgrounds locally. (Dev only: run it on port 3001.)",
    category: "Design",
    preview: "/tool-previews/bgremover.svg",
    devOnly: true,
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
