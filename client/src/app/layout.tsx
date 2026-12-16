// Deletd main wrapping so that header and footer could be placed in select pages only

import "@/styles/globals.css";

import { Inter } from "next/font/google";

import Providers from "@/components/main/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
