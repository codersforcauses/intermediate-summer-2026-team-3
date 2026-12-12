// TSX for Login page for Cram webiste, start page when website loads
// Replaces login.html, made obselete due to needing react UI elements
// Renamed from login.tsx to index.tsx due to the sign-in page being the defualt page loaded
// Moved content into src/app/page.tsx, index.tsx will be deleted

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
