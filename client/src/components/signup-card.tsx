// Custom sign in card using shadcn imports from ui/card.tsx
// For use in signup/page.tsx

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

export default function SignUpCard() {
  return (
    <Card className="mx-auto w-full max-w-md rounded-2xl border-line bg-header shadow-sm">
      <CardHeader className="space-y-1.5">
        <span className="mb-2 grid size-10 place-items-center rounded-[10px] bg-brand" />
        <CardTitle className="text-2xl font-medium text-ink">
          Create your Cram account
        </CardTitle>
        <CardDescription className="text-sm text-ink-muted">
          Please enter your details to get started
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="firstName" className={labelClass}>
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="Enter your first name"
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="lastName" className={labelClass}>
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="Enter your last name"
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="institution" className={labelClass}>
            Institution
          </label>
          <input
            id="institution"
            type="text"
            placeholder="Enter your institution"
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>
            Student Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="email@university.student.edu.au"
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
            placeholder="Create a password"
            className={inputClass}
          />
        </div>

        <div className="flex justify-end">
          <Link
            href="/"
            className="text-xs text-brand no-underline hover:underline"
          >
            Already have an account?
          </Link>
        </div>
      </CardContent>

      <CardFooter>
        {/* <button type="submit" className={buttonClass}>Sign up →</button> */}
        <Link
          href="/"
          className="inline-flex w-full items-center justify-center gap-2 rounded-[14px] bg-brand px-4 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-brand-dark"
        >
          Create Account
        </Link>
      </CardFooter>
    </Card>
  );
}
