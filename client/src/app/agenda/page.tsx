// Page for Cram website where users can view all of their currently planned study sessions

import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Agenda | Cram",
};

export default function AgendaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1 px-8 py-6">
        <p>This is the agenda page</p>
      </main>

      <SiteFooter />
    </div>
  );
}
