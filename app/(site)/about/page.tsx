import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "Background, approach, and values behind the portfolio and blog.",
};

const principles = [
  "Production systems should be observable, testable, and understandable before they are scaled.",
  "Cross-squad delivery works best when design docs, test plans, and implementation details stay aligned.",
  "Operational improvements matter most when they reduce friction for customers and support teams at the same time.",
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <Card className="p-8 sm:p-10">
        <PageIntro
          eyebrow="About"
          title={`Hi, I’m ${siteConfig.author.name}.`}
          description="I’m a senior software engineer focused on backend systems, fintech workflows, and platform reliability."
        />
        <div className="prose-content mt-8 max-w-none">
          <p>
            I have spent the last several years building production systems in
            fintech and cybersecurity, with a strong focus on transaction
            workflows, operational automation, and dependable integrations. My
            experience spans Python services, Django applications, queue-backed
            processing, PostgreSQL-heavy flows, and the kind of engineering
            ownership that connects design, implementation, testing, and rollout.
          </p>
          <p>
            At Airbase, I worked on real-time transaction ledger sync,
            transaction passbooks, onboarding automation, and general ledger
            integrations for NetSuite and Intacct. Before that, at Cyware, I
            built microservices, retry layers, and throughput improvements for
            security products running on AWS-based infrastructure.
          </p>
          <p>
            Outside work, I love to travel, cook for the people I love, and
            spend playtime with my little baby boy. That balance keeps me
            grounded and brings a lot of joy to my day-to-day life.
          </p>
        </div>
      </Card>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card className="p-7">
          <p className="eyebrow">Approach</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            I care about the systems behind the metric.
          </h2>
          <div className="prose-content mt-6 max-w-none">
            <p>
              The work I enjoy most is the kind that has a visible customer or
              business outcome: lower reconciliation effort, fewer onboarding
              failures, faster processing, or a smoother operational handoff to
              support teams. I like turning ambiguous platform problems into
              well-defined flows with strong test coverage.
            </p>
            <p>
              I also value documentation as part of delivery. System flows, test
              scenarios, and rollout notes make cross-team execution faster and
              safer, especially when multiple squads own different parts of the
              same product surface.
            </p>
          </div>
        </Card>

        <Card className="p-7">
          <p className="eyebrow">Principles</p>
          <div className="mt-5 grid gap-4">
            {principles.map((principle) => (
              <div key={principle} className="surface-muted p-5">
                <p className="text-sm leading-6 text-muted-foreground">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
