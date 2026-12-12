// Default start-up page, used for login
// Replaces index.tsx
// Backend check is still kept, will be deleted later for implementation

"use client";

import { Inter as FontSans } from "next/font/google";
import { useState } from "react";

import LoginCard from "@/components/info-card";
import { usePings } from "@/hooks/pings";
import { cn } from "@/lib/utils";

import { Button } from "../components/ui/button";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export default function Home() {
  const [clicked, setClicked] = useState(false);
  const { data, isLoading } = usePings({
    enabled: clicked,
  });

  return (
    <main
      className={cn(
        "flex min-h-screen flex-col items-center gap-4 p-24 font-sans",
        fontSans.variable,
      )}
    >
      <h1 className="text-3xl text-primary">Test title</h1>
      <Button onClick={() => setClicked(true)}>
        {isLoading ? "Loading" : "Ping"}
      </Button>
      <p>
        Response from server: <span>{data as string}</span>
      </p>

      <title>Login | Cram</title>
      <p></p>
      <p>This is the login page</p>
      <p>
        Temporarily will keep backend check up, will delete for implementation
      </p>
      <h1>Cram</h1>
      <a href="/signup">New here? Create an account</a>
      <p>YOUR NEXT GOOD STUDY SESSION STARTS HERE</p>
      <LoginCard />
    </main>
  );
}
