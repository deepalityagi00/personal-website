import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/layout/page-intro";
import { SocialLinks } from "@/components/layout/social-links";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ways to get in touch regarding senior software engineering opportunities and platform work.",
};

const contactMethods = [
  {
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "Location",
    value: siteConfig.author.location,
    href: siteConfig.contact.mapUrl,
    icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <Card className="p-8 sm:p-10">
        <PageIntro
          eyebrow="Contact"
          title="Get in touch for senior backend, platform, or fintech engineering opportunities."
          description="The contact details below come directly from my resume and professional profiles."
        />
      </Card>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Card className="p-7">
          <p className="eyebrow">Reach out</p>
          <div className="mt-5 grid gap-4">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <Link
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noreferrer" : undefined}
                  className="surface-muted flex items-center justify-between gap-4 p-5 transition hover:border-accent/50 hover:bg-accent-soft/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-card p-3 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                        {method.label}
                      </p>
                      <p className="mt-1 font-medium text-foreground">
                        {method.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              );
            })}
          </div>
        </Card>

        <Card className="p-7">
          <p className="eyebrow">Elsewhere</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Professional profiles and direct channels.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            LinkedIn and email are the fastest ways to reach me, and GitHub is
            included for code and project references.
          </p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </Card>
      </section>
    </div>
  );
}
