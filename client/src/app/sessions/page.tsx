// Session planning page for Cram website

import type { Metadata } from "next";

import SessionCard from "@/components/session-card";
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
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            YOUR STUDY SPACE
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Plan a Study Session
          </h1>
        </div>
        <SessionCard />
      </main>

      <SiteFooter />
    </div>
  );
}
