import catalog from "../content/catalog.json";
import categories from "../content/categories.json";

export type ApiRow = [string, string, string, string];
export type CatalogEntry = {
  kind: "components" | "blocks";
  slug: string;
  num: string;
  title: string;
  jp: string;
  description: string;
  usage: string;
  item: string;
  examples: { id: string; title: string; desc: string }[];
  api: { caption: string; rows: string[][] }[];
};

export const ENTRIES = catalog as CatalogEntry[];
export const COMPONENTS = ENTRIES.filter((e) => e.kind === "components");
export const BLOCKS = ENTRIES.filter((e) => e.kind === "blocks");
export const CATEGORY = categories as Record<string, string>;
export const CATEGORY_ORDER = ["Inputs", "Display", "Overlay", "Navigation", "Telemetry"];

export const GUIDES = [
  { slug: "introduction", title: "Introduction", href: "/docs/introduction" },
  { slug: "installation", title: "Installation", href: "/docs/installation" },
  { slug: "theming", title: "Theming", href: "/docs/theming" },
  { slug: "motion-and-sound", title: "Motion and Sound", href: "/docs/motion-and-sound" },
  { slug: "typeset", title: "Typeset", href: "/typeset" },
];

export const SECTIONS = [
  { label: "Docs", href: "/docs/introduction", match: "/docs" },
  { label: "Components", href: "/components", match: "/components" },
  { label: "Blocks", href: "/blocks", match: "/blocks" },
  { label: "Typeset", href: "/typeset", match: "/typeset" },
  { label: "Overview", href: "/", match: "/" },
];

export const entryHref = (e: CatalogEntry) => `/${e.kind}/${e.slug}`;

/** The sidebar order: guides (minus Typeset, which is its own page), components, blocks. */
export type PagerItem = { title: string; href: string };
export const SIDEBAR_ORDER: PagerItem[] = [
  ...GUIDES.filter((g) => g.slug !== "typeset").map((g) => ({ title: g.title, href: g.href })),
  ...COMPONENTS.map((e) => ({ title: e.title, href: entryHref(e) })),
  ...BLOCKS.map((e) => ({ title: e.title, href: entryHref(e) })),
];

export function neighbours(href: string) {
  const i = SIDEBAR_ORDER.findIndex((x) => x.href === href);
  return { prev: i > 0 ? SIDEBAR_ORDER[i - 1] : null, next: i >= 0 && i < SIDEBAR_ORDER.length - 1 ? SIDEBAR_ORDER[i + 1] : null };
}
