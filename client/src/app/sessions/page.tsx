// Session planning page for Cram website

import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Sessions | Cram",
};

export default function SessionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1 px-8 py-6">
        <p>This is the sessions page</p>
      </main>

      <SiteFooter />
    </div>
  );
}
