import Image from "next/image";
import { MapPin } from "lucide-react";
import { NavLinks } from "@/components/layout/nav-links";
import { SocialLinks } from "@/components/layout/social-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

export function Sidebar() {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="surface-muted p-5">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src="/avatar.jpg"
                alt={siteConfig.author.name}
                fill
                priority
                sizes="64px"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                {siteConfig.author.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {siteConfig.author.role}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {siteConfig.author.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <a
              href={siteConfig.contact.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 transition hover:border-accent/50 hover:text-foreground"
            >
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {siteConfig.author.location}
            </a>
            <span className="rounded-full border border-border bg-card px-3 py-1 text-accent">
              {siteConfig.author.availability}
            </span>
          </div>
        </div>

        <NavLinks />

        <div className="flex justify-start">
          <ThemeToggle />
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Elsewhere
          </p>
          <SocialLinks />
        </div>
      </div>
    </Card>
  );
}
