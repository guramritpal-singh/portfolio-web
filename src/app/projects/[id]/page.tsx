import { DATA, OG_IMAGE } from "@/data/resume";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

function getProject(id: string) {
  return DATA.projects.find((project) => String(project.id) === id);
}

export function generateStaticParams() {
  return DATA.projects.map((project) => ({ id: String(project.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).id);
  if (!project) return {};
  const { title, description } = project;
  return {
    title,
    description,
    openGraph: { title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description },
  };
}

function BulletSection({ title, items }: { title: string; items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-muted-foreground marker:text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function StackSection({ items }: { items: readonly { term: string; detail: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">How it&apos;s built</h2>
      <dl className="mt-4 flex flex-col gap-3">
        {items.map(({ term, detail }) => (
          <div key={term} className="sm:flex sm:gap-4">
            <dt className="font-medium sm:w-24 sm:flex-none">{term}</dt>
            <dd className="text-muted-foreground">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).id);
  if (!project) notFound();

  return (
    <article id="project">
      <p className="text-sm tabular-nums text-muted-foreground">
        Project {String(project.id).padStart(2, "0")}
      </p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tighter md:text-4xl">
        {project.title}
      </h1>
      <p className="mt-8 leading-relaxed text-muted-foreground">{project.description}</p>
      {project.links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 [&_svg]:size-4"
              >
                {link.icon}
                View {link.type.toLowerCase()}
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-10 flex flex-col gap-10">
        <BulletSection title="Key features" items={project.features} />
        <BulletSection title="What I did" items={project.contributions} />
        <StackSection items={project.stack} />
        {project.technologies.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold tracking-tight">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="inline-flex h-8 items-center rounded-md border px-3 text-sm"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
