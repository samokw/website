import { SceneLink, SceneTitle } from "../component/scene";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getPostPreviews } from "@/lib/blog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `blog — ${site.meta.title}`,
  description: "Writing and notes.",
};

function formatDate(iso: string) {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return iso;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(t);
}

export default function BlogIndexPage() {
  const posts = getPostPreviews();

  return (
    <section className="lowercase">
      <SceneTitle name="blog" />

      {posts.length === 0 ? (
        <p className="mt-8 text-[15px] text-[var(--muted)]">Nothing here yet — check back soon.</p>
      ) : (
        <ul className="mt-5 divide-y divide-[var(--border)]">
          {posts.map((post, index) => (
            <li key={post.slug}>
              <SceneLink
                href={`/blog/${post.slug}`}
                className="group flex items-baseline gap-4 py-7 sm:gap-7"
              >
                <span className="entry-number">
                  {String(posts.length - index).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  {post.date && (
                    <time dateTime={post.date} className="text-sm tabular-nums text-[var(--soft)]">
                      {formatDate(post.date)}
                    </time>
                  )}
                  <h2 className="editorial-title mt-1.5 group-hover:text-[var(--accent)]">
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                      {post.description}
                    </p>
                  )}
                </div>
                <ArrowRight size={18} className="shrink-0 text-[var(--soft)] group-hover:text-[var(--accent)]" aria-hidden />
              </SceneLink>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
