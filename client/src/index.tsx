// TSX for Login page for Cram webiste, start page when website loads
// Replaces login.html, made obselete due to needing react UI elements

import "login.css";

import LoginCard from "@/components/info-card";

export default function LoginPage() {
  return (
    <>
      <title>Login | Cram</title>
      <p>This is the login page</p>
      <LoginCard />
    </>
  );
}
