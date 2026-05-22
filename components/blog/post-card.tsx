import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { BlogPostSummary } from "@/lib/blog";
import { formatDate } from "@/lib/blog";
import { Card } from "@/components/ui/card";

export function PostCard({ post }: { post: BlogPostSummary }) {
  return (
    <Card className="p-6 transition hover:border-accent/40 hover:bg-accent-soft/20">
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span>{formatDate(post.date)}</span>
        <span className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-accent" />
          {post.readingTime}
        </span>
        {post.draft ? (
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
            Draft
          </span>
        ) : null}
      </div>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {post.title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {post.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-foreground"
      >
        Read article
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </Card>
  );
}
