// TSX for Login page for Cram webiste, start page when website loads
// Replaces login.html, made obselete due to needing react UI elements

import "login.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Cram",
};

export default function LoginPage() {
  return <p>This is the login page</p>;
}
