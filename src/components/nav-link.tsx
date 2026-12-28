"use client";

import { withBasePath } from "@/lib/base-path";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** A menu link that is highlighted while its page is open. */
export function NavLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  // "/#projects" scrolls to that section of the home page, but is still highlighted
  // on the /projects pages. Sections without a page of their own never are.
  const page = href.replace("/#", "/");
  const isCurrent = page === "/" ? pathname === "/" : pathname.startsWith(page);

  return (
    // A plain link, so "/#services" also scrolls when the home page is already open
    <a
      href={withBasePath(href)}
      aria-label={label}
      title={label}
      aria-current={isCurrent ? "page" : undefined}
      className="inline-flex h-10 min-w-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
    >
      {children}
    </a>
  );
}
