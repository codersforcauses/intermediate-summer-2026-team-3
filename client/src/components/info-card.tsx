// Custom sign in card using imports from ui/card.tsx

import * as React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginCard() {
  return (
    <Card>
      <CardHeader>
        <div>Cram</div>
        <a href="/signup">New here? Create an account</a>
        <p>YOUR NEXT GOOD STUDY SESSION STARTS HERE</p>
        <CardTitle>Welcome back to Cram.</CardTitle>
        <CardDescription>Please enter your account details.</CardDescription>
      </CardHeader>
      <CardContent>
        <button type="button">Continue with Google</button>
        <p>or log in with email</p>
        <div>
          <label htmlFor="email">Student email</label>
          <input
            id="email"
            type="email"
            placeholder="youemail@university.student.edu.au"
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" placeholder="Enter your password" />
        </div>
        <div>
          <a href="/forgot-password">Forgot password?</a>
        </div>
      </CardContent>
      <CardFooter>
        <button type="submit">Log in →</button>
      </CardFooter>
    </Card>
  );
}
