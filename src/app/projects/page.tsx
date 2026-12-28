import BackLink from "@/components/back-link";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA, OG_IMAGE } from "@/data/resume";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const description = "Recent work: what I built and the part I played.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: { title: "Projects", description, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: "Projects", description },
};

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsPage() {
  // In number order; the home page uses the hand-picked order from resume.tsx
  const projects = [...DATA.projects].sort((a, b) => a.id - b.id);

  return (
    <section id="projects">
      <BackLink href="/" label="Back to Home" />
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="text-2xl font-semibold tracking-tight mb-2">
          Projects{" "}
          <span className="ml-1 bg-card border border-border rounded-md px-2 py-1 text-muted-foreground text-sm">
            {DATA.projects.length}
          </span>
        </h1>
        <p className="text-sm text-muted-foreground mb-8">{description}</p>
      </BlurFade>
      <ul className="flex flex-col gap-8">
        {projects.map((project, index) => (
          <li key={project.id}>
            <BlurFade delay={BLUR_FADE_DELAY * 2 + index * 0.05}>
              <Link
                href={`/projects/${project.id}`}
                className="group flex items-start gap-x-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className="mt-[5px] text-xs font-mono font-medium tabular-nums">
                  {String(project.id).padStart(2, "0")}.
                </span>
                <div className="flex flex-1 flex-col gap-y-2">
                  <h2 className="text-lg font-medium tracking-tight">
                    {project.title}
                    <ChevronRight
                      className="ml-1 inline-block size-4 stroke-3 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </Link>
            </BlurFade>
          </li>
        ))}
      </ul>
    </section>
  );
}
