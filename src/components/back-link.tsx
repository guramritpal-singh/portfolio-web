import { ChevronLeft } from "lucide-react";
import Link from "next/link";

/** Sits above the page title, below the fixed menu. */
export default function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group mb-6 inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-px" aria-hidden />
      {label}
    </Link>
  );
}
