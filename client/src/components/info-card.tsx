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

// Used in app/page.tsx
export default function LoginCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome back to Cram.</CardTitle>
        <CardDescription>Please enter your account details.</CardDescription>
      </CardHeader>
      <CardContent>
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
          <a href="#">Forgot password?</a>
        </div>
      </CardContent>
      <CardFooter>
        {/*        <button type="submit">Log in →</button> */}
        <a href="/home">Temporaily_ToHomePage</a>
      </CardFooter>
    </Card>
  );
}
