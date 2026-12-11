import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { SITE } from "@/content/site";
import { BlogCover } from "@/components/blog/BlogCover";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  const ogImageUrl = `/blog/${slug}/opengraph-image`;
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `Cover graphic for ${post.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className="mt-10 text-2xl font-bold leading-tight tracking-tight text-bone sm:text-3xl"
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      className="mt-7 text-xl font-semibold leading-snug text-bone sm:text-2xl"
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      className="mt-4 text-base leading-relaxed text-bone/85 sm:text-lg"
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-bone/85"
    />
  ),
  ol: (props: React.OlHTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-bone/85"
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong {...props} className="font-semibold text-bone" />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-hairline bg-surface">
      <table {...props} className="w-full border-collapse text-left text-sm" />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead {...props} className="border-b border-hairline bg-surface-subtle text-xs uppercase tracking-wider text-bone" />
  ),
  tbody: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody {...props} className="divide-y divide-hairline" />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th {...props} className="px-4 py-3 font-semibold text-bone" />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td {...props} className="px-4 py-3 text-bone/85" />
  ),
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `/blog/${slug}/opengraph-image`,
    author: {
      "@type": "Person",
      name: SITE.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-coral"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All articles
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold uppercase tracking-wider text-coral">
              {post.category}
            </span>
            <span className="text-muted">·</span>
            <span className="text-muted">{post.date}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{post.readTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-bone sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-6 border-b border-hairline pb-8 text-base leading-relaxed text-muted sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-8">
            <BlogCover
              slug={post.slug}
              title={post.title}
              category={post.category}
              number={post.number}
              coverTitle={post.coverTitle}
              coverMotif={post.coverMotif}
              coverOverride={post.coverOverride}
            />
          </div>

          <div className="mt-8">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>
        </div>
      </article>

      <FinalCtaBand />
    </>
  );
}
