import type { Metadata } from "next";
import { ArrowDownToLine } from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { Card } from "@/components/ui/card";
import { achievements, education, experience, publications, skills } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume highlights covering experience in fintech and cybersecurity, plus education, publication, and achievements.",
};

export default function ResumePage() {
  return (
    <div className="space-y-6">
      <Card className="p-8 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <PageIntro
            eyebrow="Resume"
            title="Experience across fintech ledgers, onboarding systems, and cybersecurity platforms."
            description="A resume-based overview of roles, education, skills, publication work, and measurable engineering outcomes."
          />
          <a
            href="/Deepali_Senior_Developer.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px]"
          >
            Download resume
            <ArrowDownToLine className="h-4 w-4" />
          </a>
        </div>
      </Card>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Card className="p-7">
          <p className="eyebrow">Experience</p>
          <div className="mt-5 space-y-4">
            {experience.map((role) => (
              <div key={`${role.company}-${role.title}`} className="surface-muted p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {role.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-accent">
                    {role.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-3 pl-5 text-sm leading-6 text-muted-foreground">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="list-disc">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-7">
            <p className="eyebrow">Education</p>
            <div className="mt-5 space-y-4">
              {education.map((item) => (
                <div key={`${item.school}-${item.degree}`} className="surface-muted p-5">
                  <h2 className="text-lg font-semibold text-foreground">
                    {item.degree}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.school}
                  </p>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {item.period}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-7">
            <p className="eyebrow">Skills</p>
            <div className="mt-5 space-y-4">
              {skills.map((group) => (
                <div key={group.category}>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    {group.category}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-7">
            <p className="eyebrow">Publication</p>
            <div className="mt-5 space-y-4">
              {publications.map((item) => (
                <div key={item.title} className="surface-muted p-5">
                  <h2 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.venue}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.authors}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex text-sm font-medium text-accent"
                  >
                    {item.date}
                  </a>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-7">
            <p className="eyebrow">Achievements</p>
            <div className="mt-5 grid gap-3">
              {achievements.map((item) => (
                <div key={item} className="surface-muted p-5 text-sm leading-6 text-muted-foreground">
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
