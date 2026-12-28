import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import SectionLabel from "@/components/section-label";
import { DATA } from "@/data/resume";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
    return (
        <section id="projects" className="scroll-mt-24">
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="flex flex-col gap-y-4 items-center justify-center">
                    <SectionLabel>Projects</SectionLabel>
                    <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl">Check out my latest work</h2>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
                    {DATA.projects.map((project, id) => (
                        <BlurFade
                            key={project.title}
                            delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                            className="h-full"
                        >
                            <ProjectCard
                                href={`/projects/${project.id}`}
                                key={project.title}
                                title={project.title}
                                description={project.description}
                                tags={project.technologies}
                                image={project.image}
                                video={project.video}
                                links={project.links}
                            />
                        </BlurFade>
                    ))}
                </div>
                <Link
                    href="/projects"
                    className="mx-auto inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                    View all projects
                </Link>
            </div>
        </section>
    );
}

