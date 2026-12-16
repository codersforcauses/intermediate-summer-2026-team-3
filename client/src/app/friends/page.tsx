// Page for Cram website for indiviudal users to add/view/delete the other users they are friends with

import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Friends | Cram",
};

export default function FriendsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1 px-8 py-6">
        <p>This is the friends page</p>
      </main>

      <SiteFooter />
    </div>
  );
}
