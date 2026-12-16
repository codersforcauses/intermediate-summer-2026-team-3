// Home page for Cram website, first page after the user logs into site

import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Units | Cram",
};

export default function UnitsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1 px-8 py-6">
        <p>This is the home page</p>
      </main>

      <SiteFooter />
    </div>
  );
}
