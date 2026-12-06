// Loads the Markdown files in /content at build time. Content stays separate from the look:
// adding a .md file adds a page with no code changes.
import { marked } from "marked";
import { parse as parseYaml } from "yaml";

export type Screamsheet = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  dek: string;
  image?: string;
  imageCaption?: string;
  html: string;
};

export type ContactLine = { label: string; value: string; secret: boolean };

export type Freelancer = {
  slug: string;
  handle: string;
  role: string;
  rate: string;
  portrait?: string;
  hook: string;
  fileId: string;
  location: string;
  order: number;
  featured: boolean;
  reputation: number;
  stats: { key: string; value: string }[];
  contact: ContactLine[];
  html: string;
};

export type Page = { title: string; dek: string; html: string };

const postFiles = import.meta.glob("../../content/screamsheets/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const freelancerFiles = import.meta.glob("../../content/freelancers/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const pageFiles = import.meta.glob("../../content/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

type Raw = Record<string, unknown>;

export function splitFrontmatter(src: string): { data: Raw; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src);
  if (!m) return { data: {}, body: src };
  const data: unknown = parseYaml(m[1] ?? "");
  return { data: data && typeof data === "object" ? (data as Raw) : {}, body: m[2] ?? "" };
}

const str = (v: unknown, fallback = ""): string =>
  v === undefined || v === null ? fallback : String(v);

/** Turns a site-relative path like /portraits/x.jpg into one that respects the deploy base path. */
export function assetUrl(path: string | undefined): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

function slugOf(file: string): string {
  const name = file.split("/").pop() ?? file;
  return name.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

const render = (md: string) => marked.parse(md, { async: false });

export const tagSlug = (t: string) => t.trim().toLowerCase().replace(/^#/, "").replace(/\s+/g, "-");

const posts: Screamsheet[] = Object.entries(postFiles)
  .map(([file, src]) => {
    const { data, body } = splitFrontmatter(src);
    const tags = Array.isArray(data["tags"]) ? data["tags"].map((t) => tagSlug(str(t))) : [];
    const post: Screamsheet = {
      slug: slugOf(file),
      title: str(data["title"], slugOf(file)),
      date: str(data["date"]),
      tags,
      dek: str(data["dek"]),
      html: render(body),
    };
    if (data["image"]) post.image = str(data["image"]);
    if (data["image_caption"]) post.imageCaption = str(data["image_caption"]);
    return post;
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export function parseFreelancer(slug: string, src: string): Freelancer {
  const { data, body } = splitFrontmatter(src);
  const statsRaw = data["stats"];
  const stats =
    statsRaw && typeof statsRaw === "object" && !Array.isArray(statsRaw)
      ? Object.entries(statsRaw as Raw).map(([key, value]) => ({ key, value: str(value) }))
      : [];
  const contactRaw = Array.isArray(data["contact"]) ? (data["contact"] as unknown[]) : [];
  const contact = contactRaw
    .filter((c): c is Raw => !!c && typeof c === "object")
    .map((c) => ({ label: str(c["label"]), value: str(c["value"]), secret: c["secret"] === true }));
  const rep = Math.max(0, Math.min(10, Math.round(Number(data["reputation"] ?? 0) || 0)));
  const f: Freelancer = {
    slug,
    handle: str(data["handle"], slug),
    role: str(data["role"]),
    rate: str(data["rate"]),
    hook: str(data["hook"]),
    fileId: str(data["file_id"]),
    location: str(data["location"], "Night City"),
    order: Number(data["order"] ?? 999) || 999,
    featured: data["featured"] === true,
    reputation: rep,
    stats,
    contact,
    html: render(body),
  };
  if (data["portrait"]) f.portrait = str(data["portrait"]);
  return f;
}

const freelancers: Freelancer[] = Object.entries(freelancerFiles)
  .map(([file, src]) => parseFreelancer(slugOf(file), src))
  .sort((a, b) => a.order - b.order || a.handle.localeCompare(b.handle));

export const getPosts = () => posts;
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getFreelancers = () => freelancers;
export const getFreelancer = (slug: string) => freelancers.find((f) => f.slug === slug);
export const getFeaturedFreelancer = () => freelancers.find((f) => f.featured) ?? freelancers[0];

export function getTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of posts) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export const getPostsByTag = (tag: string) => posts.filter((p) => p.tags.includes(tagSlug(tag)));

export function getPage(name: string): Page | undefined {
  const entry = Object.entries(pageFiles).find(([f]) => f.endsWith(`/${name}.md`));
  if (!entry) return undefined;
  const { data, body } = splitFrontmatter(entry[1]);
  return { title: str(data["title"]), dek: str(data["dek"]), html: render(body) };
}
