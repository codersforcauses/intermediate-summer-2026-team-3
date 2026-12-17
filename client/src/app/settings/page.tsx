// Indiviual user settings page for Cram website

import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Settings | Cram",
};

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1 px-8 py-6">
        <p>This is the settings page</p>
      </main>

      <SiteFooter />
    </div>
  );
}
