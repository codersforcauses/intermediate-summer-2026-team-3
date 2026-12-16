// Custom sign in card using imports from ui/card.tsx
// Added tailwind css

import Link from "next/link";
import * as React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const labelClass = "text-sm font-medium text-ink";

const inputClass =
  "w-full rounded-xl border border-line bg-header px-4 py-3 text-sm text-ink " +
  "placeholder:text-ink-muted/70 focus:border-brand focus:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-brand/30";

// Used in app/page.tsx
export default function LoginCard() {
  return (
    <Card className="mx-auto w-full max-w-md rounded-2xl border-line bg-header shadow-sm">
      <CardHeader className="space-y-1.5">
        <span className="mb-2 grid size-10 place-items-center rounded-[10px] bg-brand" />
        <CardTitle className="text-2xl font-medium text-ink">
          Welcome back to Cram.
        </CardTitle>
        <CardDescription className="text-sm text-ink-muted">
          Please enter your account details.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>
            Student email
          </label>
          <input
            id="email"
            type="email"
            placeholder="youemail@university.student.edu.au"
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className={inputClass}
          />
        </div>

        <div className="flex justify-end">
          <a
            href="/signup"
            className="text-xs text-brand no-underline hover:underline"
          >
            Need to create account?
          </a>
        </div>
      </CardContent>

      <CardFooter>
        {/* <button type="submit" className={buttonClass}>Log in →</button> */}
        <Link
          href="/home"
          className="inline-flex w-full items-center justify-center gap-2 rounded-[14px] bg-brand px-4 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-brand-dark"
        >
          Temporaily_ToHomePage
        </Link>
      </CardFooter>
    </Card>
  );
}
