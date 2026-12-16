// Header

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Units", href: "../app/home" },
  { label: "Agenda", href: "../app/agenda" },
  { label: "Sessions", href: "../app/sessions" },
  { label: "Friends", href: "../app/friends" },
  { label: "Settings", href: "../app/settings" },
];

type SiteHeaderProps = {
  userName?: string;
  userRole?: string;
};

export function SiteHeader({
  userName = "XX",
  userRole = "Student",
}: SiteHeaderProps) {
  const pathname = usePathname();
  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-header px-8 py-3">
      <Link
        href="../app/home"
        className="inline-flex items-center gap-3 justify-self-start text-2xl font-medium text-ink no-underline"
      >
        <span className="grid size-10 place-items-center rounded-[10px] bg-brand" />
        Cram
      </Link>

      <nav aria-label="Main" className="flex gap-12">
        {NAV_ITEMS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? "page" : undefined}
            className="text-base text-ink-muted no-underline hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-ink"
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3 justify-self-end">
        <div className="flex flex-col items-end leading-[1.3]">
          <span className="text-[0.95rem]">{userName}</span>
          <span className="text-xs text-ink-muted">{userRole}</span>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-brand-light text-[0.9rem] font-medium text-brand">
          {userName.slice(0, 2).toUpperCase()}
        </span>
      </div>
    </header>
  );
}
