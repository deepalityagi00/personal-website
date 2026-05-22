import type { ReactNode } from "react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <div className="sticky top-8">
            <Sidebar />
          </div>
        </div>
        <div className="space-y-6">
          <div className="lg:hidden">
            <MobileNav />
          </div>
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
