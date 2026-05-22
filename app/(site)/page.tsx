import Link from "next/link";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { PostCard } from "@/components/blog/post-card";
import { Card } from "@/components/ui/card";
import { getAllPosts } from "@/lib/blog";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

const highlights = [
  {
    title: "Production fintech systems",
    description:
      "I build backend workflows for transaction ledgers, reconciliation, and automating the onboarding flow where reliability and operational clarity matter.",
  },
  {
    title: "Cross-squad execution",
    description:
      "My recent work spans feature ownership, system design, architectural decisions, technical documentation, and cross-team delivery in distributed product environments.",
  },
  {
    title: "TDD and measurable outcomes",
    description:
      "I use TDD and operational metrics to drive engineering decisions, from CSAT improvements to onboarding failure reduction.",
  },
];

export default async function HomePage() {
  const posts = await getAllPosts({
    includeDrafts: process.env.NODE_ENV !== "production",
  });
  const featuredPosts = posts.filter((post) => post.featured).slice(0, 2);
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden p-8 sm:p-10">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_220px] xl:items-end">
          <div className="space-y-6">
            <PageIntro
              eyebrow="Senior software engineer"
              title="Building reliable fintech and platform systems with strong ownership and measurable impact."
              description={siteConfig.description}
            />
            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px]"
              >
                View projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent/50 hover:text-accent"
              >
                Read the blog
              </Link>
            </div>
          </div>
            <div className="surface-muted grid gap-4 p-5">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-accent" />
                Based in Calgary, delivering backend systems across fintech and cybersecurity
              </div>
              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              <Stat label="Experience" value="7 yrs" />
              <Stat label="CSAT impact" value="+35%" />
              <Stat label="Automation" value="90% less manual work" />
              </div>
            </div>
        </div>
      </Card>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="p-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="eyebrow">What I focus on</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Backend systems, operational automation, and platform reliability
              </h2>
            </div>
            <CalendarDays className="hidden h-5 w-5 text-accent sm:block" />
          </div>
          <div className="grid gap-4">
            {highlights.map((item) => (
              <div key={item.title} className="surface-muted p-5">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Delivery highlights from Airbase and Cyware
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-accent hover:text-foreground"
            >
              All projects
            </Link>
          </div>
          <div className="grid gap-4">
            {featuredProjects.map((project) => (
              <div key={project.title} className="surface-muted p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.period}
                    </p>
                  </div>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                    {project.category}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {project.summary}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Latest writing</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Notes drawn from ledger design, onboarding automation, and systems thinking
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-accent hover:text-foreground"
          >
            Browse all posts
          </Link>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {(featuredPosts.length ? featuredPosts : posts.slice(0, 2)).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.35rem] border border-border/70 bg-card px-4 py-3">
      <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
