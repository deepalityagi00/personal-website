import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { PostCard } from "@/components/blog/post-card";
import { Card } from "@/components/ui/card";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Simple notes from my backend work on ledgers, onboarding flows, and production systems.",
};

export default async function BlogPage() {
  const posts = await getAllPosts({
    includeDrafts: process.env.NODE_ENV !== "production",
  });

  return (
    <div className="space-y-6">
      <Card className="p-8 sm:p-10">
        <PageIntro
          eyebrow="Blog"
          title="Simple notes from the backend systems I have worked on."
          description="These posts are based on real work I did in fintech and platform engineering."
        />
      </Card>

      <div className="grid gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
