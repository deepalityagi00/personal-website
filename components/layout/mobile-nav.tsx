"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLinks } from "@/components/layout/nav-links";
import { SocialLinks } from "@/components/layout/social-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-base font-semibold text-foreground">
            {siteConfig.author.name}
          </p>
          <p className="text-sm text-muted-foreground">{siteConfig.author.role}</p>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex rounded-full border border-border bg-card p-2.5 text-foreground transition hover:border-accent/50 hover:text-accent"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="mt-4 space-y-4 border-t border-border pt-4">
          <NavLinks onNavigate={() => setOpen(false)} />
          <SocialLinks />
        </div>
      ) : null}
    </Card>
  );
}
