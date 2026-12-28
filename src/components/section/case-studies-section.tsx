import SectionLabel from "@/components/section-label";
import { allPosts } from "content-collections";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const MAX_SHOWN = 4;

/** Newest case studies from content/, or a short note while there are none. */
export default function CaseStudiesSection() {
  const posts = [...allPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <section id="case-studies" className="flex scroll-mt-24 flex-col gap-y-8">
      <div className="flex flex-col gap-y-4">
        <SectionLabel>Case Studies</SectionLabel>
        <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">
          Real problems, practical solutions
        </h2>
      </div>

      {posts.length === 0 ? (
        <p className="rounded-xl border border-dashed px-4 py-12 text-center text-muted-foreground">
          Case studies are on the way. Check back soon!
        </p>
      ) : (
        <>
          <ul className="border-b">
            {posts.slice(0, MAX_SHOWN).map((post) => (
              <li key={post._meta.path} className="border-t">
                <Link
                  href={`/case-studies/${post._meta.path.replace(/\.mdx$/, "")}`}
                  className="group flex items-center justify-between gap-4 rounded-sm py-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="underline-offset-4 group-hover:underline">{post.title}</span>
                  <ChevronRight className="size-4 flex-none text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/case-studies"
            className="mx-auto inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            View all case studies
          </Link>
        </>
      )}
    </section>
  );
}
