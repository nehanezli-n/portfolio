import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { CoverMotifKey } from "@/lib/cover/motifs";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
  number: string;
  coverTitle?: string;
  coverMotif?: CoverMotifKey;
  coverOverride?: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function readAllRawPosts() {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const rawItems = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, "");
    const fullPath = path.join(BLOG_DIR, filename);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "2026-01-01"),
      category: String(data.category ?? "Strategy"),
      excerpt: String(data.excerpt ?? ""),
      readTime: String(data.readTime ?? "4 min read"),
      coverTitle: data.coverTitle ? String(data.coverTitle) : undefined,
      coverMotif: data.coverMotif
        ? (String(data.coverMotif) as CoverMotifKey)
        : undefined,
      coverOverride: data.coverOverride
        ? String(data.coverOverride)
        : undefined,
      content,
    };
  });

  // Assign stable ascending numbers by date (01 = earliest, 02, ...)
  const byDateAsc = [...rawItems].sort((a, b) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? -1 : 1
  );

  return byDateAsc.map((item, idx) => ({
    ...item,
    number: String(idx + 1).padStart(2, "0"),
  }));
}

export function getAllPosts(): BlogPostMeta[] {
  const posts = readAllRawPosts().map(({ content: _c, ...meta }) => {
    void _c;
    return meta;
  });
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  return readAllRawPosts().find((item) => item.slug === slug) ?? null;
}
