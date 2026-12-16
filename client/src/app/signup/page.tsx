// Sign-up page for Cram webiste
// Is not complete yet, temporarily go to homepage via link

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SignUp | Cram",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 px-8 py-6">
        <p>This is the signup page</p>
        <a href="/home">Temporarily: Go to home</a>
      </main>
    </div>
  );
}
