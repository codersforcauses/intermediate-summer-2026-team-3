// Cram footer

import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="flex items-center justify-between border-t border-line bg-footer px-8 py-3">
      <Link
        href="/home"
        className="inline-flex items-center gap-3 text-xl font-medium text-ink no-underline"
      >
        <span className="grid size-9 place-items-center rounded-[10px] bg-brand" />
        Cram
      </Link>
      <span className="text-[1.1rem] font-medium">since 2026</span>
    </footer>
  );
}
