import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";
import { BlogCover } from "@/components/blog/BlogCover";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes on performance marketing, conversion-focused web development, AI workflows, and social strategy.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">
            Field notes
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-6xl uppercase leading-[0.95] tracking-tight text-bone sm:text-7xl lg:text-8xl">
            Notes on growth, <span className="text-coral">craft</span> &amp;
            numbers.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Practical notes on paid ads, high-converting websites and using AI
            without losing your voice.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-coral/50 sm:p-8"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mb-6 block transition-transform duration-300 group-hover:scale-[1.01]"
                  >
                    <BlogCover
                      slug={post.slug}
                      title={post.title}
                      category={post.category}
                      number={post.number}
                      coverTitle={post.coverTitle}
                      coverMotif={post.coverMotif}
                      coverOverride={post.coverOverride}
                    />
                  </Link>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-coral">
                      {post.category}
                    </span>
                    <span className="text-muted">
                      {post.date} · {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold leading-snug text-bone">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors group-hover:text-coral"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-coral"
                >
                  Read blog
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
