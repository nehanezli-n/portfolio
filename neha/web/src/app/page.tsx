import { client } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";

interface PostSummary {
  _id: string;
  title: string | null;
  slug: string | null;
  excerpt: string | null;
  publishedAt: string | null;
  category: string | null;
  author: string | null;
}

export default async function HomePage() {
  const posts = await client.fetch<PostSummary[]>(
    POSTS_QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
        Neha Nezli N · Knowledge Base
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        Articles &amp; Field Notes
      </h1>
      <p className="mt-3 text-base text-neutral-400">
        Connected live to Sanity project <code>sdnuaij5</code> (
        <code>production</code>).
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post._id}
            className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"
          >
            {post.category && (
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                {post.category}
              </p>
            )}
            <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
            {post.excerpt && (
              <p className="mt-2 text-sm text-neutral-400">{post.excerpt}</p>
            )}
            {post.author && (
              <p className="mt-4 text-xs text-neutral-500">By {post.author}</p>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
