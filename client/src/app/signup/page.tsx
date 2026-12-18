// Sign-up page for Cram webiste
// Is not complete yet, temporarily go to homepage via link

import type { Metadata } from "next";

import SignUpCard from "@/components/signup-card";

export const metadata: Metadata = {
  title: "SignUp | Cram",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 px-8 py-6">
        <SignUpCard />
      </main>
    </div>
  );
}
