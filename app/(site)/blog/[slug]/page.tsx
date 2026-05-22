import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import {
  formatDate,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from "@/lib/blog";
import { siteConfig } from "@/lib/site-config";
import { MdxContent } from "@/lib/mdx";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, {
    includeDrafts: process.env.NODE_ENV !== "production",
  });

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}/blog/${post.slug}/`,
      type: "article",
      publishedTime: post.date,
      authors: [siteConfig.author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, {
    includeDrafts: process.env.NODE_ENV !== "production",
  });

  if (!post) {
    notFound();
  }

  const adjacentPosts = await getAdjacentPosts(post.slug);

  return (
    <div className="space-y-6">
      <Card className="p-8 sm:p-10">
        <div className="space-y-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to blog
          </Link>
          <div>
            <p className="eyebrow">Blog post</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
              {post.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-accent" />
              {post.readingTime}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-8 sm:p-10">
        <MdxContent source={post.content} />
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {adjacentPosts.previous ? (
          <AdjacentPostCard
            href={`/blog/${adjacentPosts.previous.slug}`}
            label="Previous post"
            title={adjacentPosts.previous.title}
            icon={<ArrowLeft className="h-4 w-4" />}
          />
        ) : (
          <div className="surface-muted hidden md:block" />
        )}
        {adjacentPosts.next ? (
          <AdjacentPostCard
            href={`/blog/${adjacentPosts.next.slug}`}
            label="Next post"
            title={adjacentPosts.next.title}
            icon={<ArrowRight className="h-4 w-4" />}
            align="right"
          />
        ) : (
          <div className="surface-muted hidden md:block" />
        )}
      </div>
    </div>
  );
}

function AdjacentPostCard({
  href,
  label,
  title,
  icon,
  align = "left",
}: {
  href: string;
  label: string;
  title: string;
  icon: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <Link
      href={href}
      className="surface p-6 transition hover:border-accent/50 hover:bg-accent-soft/35"
    >
      <div
        className={`flex items-center gap-2 text-sm font-medium text-accent ${
          align === "right" ? "justify-end" : ""
        }`}
      >
        {align === "left" ? icon : null}
        {label}
        {align === "right" ? icon : null}
      </div>
      <h2
        className={`mt-3 text-lg font-semibold text-foreground ${
          align === "right" ? "text-right" : ""
        }`}
      >
        {title}
      </h2>
    </Link>
  );
}
