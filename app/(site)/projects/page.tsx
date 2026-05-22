import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { Card } from "@/components/ui/card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected delivery highlights drawn from real fintech and cybersecurity systems work.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <Card className="p-8 sm:p-10">
        <PageIntro
          eyebrow="Projects"
          title="Selected delivery highlights from real production systems."
          description="These case-study style summaries are based on the systems and outcomes listed in my resume."
        />
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title} className="p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {project.category}
              </span>
              <span className="text-sm text-muted-foreground">{project.period}</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-2 text-sm text-muted-foreground">
              {project.highlights.map((highlight) => (
                <div key={highlight} className="surface-muted px-4 py-3">
                  {highlight}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
