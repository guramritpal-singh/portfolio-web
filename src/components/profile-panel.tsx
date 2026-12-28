/* eslint-disable @next/next/no-img-element */
import { Icons } from "@/components/icons";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";
import { withBasePath } from "@/lib/base-path";

const CONTACT_LINKS = [
  { href: DATA.contact.social.LinkedIn.url, label: "LinkedIn", icon: Icons.linkedin },
  { href: `mailto:${DATA.contact.email}`, label: "Email", icon: Icons.email },
];

const CONTACT_ICON =
  "flex size-11 items-center justify-center rounded-md border bg-background text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring";

/**
 * Left panel shared by the home and case study pages. Place it inside a
 * `relative flex flex-col lg:flex-row lg:items-start` wrapper.
 *
 * On lg+ it is a sticky column. Below that the <aside> becomes display:
 * contents, so the profile is order-1 and the rest is order-3: give the page's
 * opening content order-2 to place it between them.
 */
export default function ProfilePanel() {
  return (
    <aside
      aria-label="Profile, engagements and education"
      className="contents lg:flex lg:flex-col lg:gap-9 lg:sticky lg:top-0 lg:h-dvh lg:w-[340px] lg:flex-none lg:overflow-y-auto lg:[scrollbar-width:thin] lg:[scrollbar-color:var(--border)_transparent] lg:border-r lg:px-8 lg:py-10"
    >
      {/* Sparkles behind the top quarter of the panel (of the screen on phones) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[25dvh] overflow-hidden"
      >
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative order-1 flex flex-col gap-5 px-6 pt-24 pb-8 lg:p-0">
        <div className="flex items-center gap-4">
          <img
            src={withBasePath(DATA.avatarUrl)}
            alt={DATA.name}
            className="size-20 flex-none rounded-lg object-cover"
          />
          <div className="min-w-0">
            <p className="text-xl font-semibold leading-tight">{DATA.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{DATA.location}</p>
          </div>
        </div>
        <p className="font-medium text-primary">{DATA.role}</p>
        <ul className="flex gap-2">
          {CONTACT_LINKS.map(({ href, label, icon: Icon }) => {
            const isExternal = href.startsWith("http");
            return (
              <li key={label}>
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                  className={CONTACT_ICON}
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="relative order-3 flex flex-col gap-9 px-6 py-10 lg:p-0">
        <nav aria-label="Services" className="flex flex-col gap-3">
          <h2 className="font-semibold text-primary">Services</h2>
          {/* Plain links, not next/link: the browser itself opens the closed <details> at the #id */}
          <ul className="-mx-2 flex flex-col">
            {DATA.services.map(({ id, title, icon: Icon }) => (
              <li key={id}>
                <a
                  href={withBasePath(`/#${id}`)}
                  className="group flex min-h-11 items-center gap-3 rounded-md px-2 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring lg:min-h-9"
                >
                  <Icon
                    className="size-4.5 flex-none text-muted-foreground transition-colors group-hover:text-foreground"
                    aria-hidden
                  />
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <section id="work" className="flex flex-col gap-5 scroll-mt-24">
          <h2 className="font-semibold text-primary">Engagements</h2>
          <WorkSection />
        </section>
        <section id="education" className="flex flex-col gap-5 scroll-mt-24">
          <h2 className="font-semibold text-primary">Education</h2>
          {DATA.education.map((education) => (
            <a
              key={education.school}
              href={education.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <span className="block font-semibold leading-snug group-hover:underline underline-offset-4">
                {education.school}
              </span>
              <span className="block text-sm">{education.degree}</span>
              <span className="block text-sm tabular-nums text-muted-foreground">
                {education.start} to {education.end}
              </span>
            </a>
          ))}
        </section>
        <section id="certifications" className="flex flex-col gap-2 scroll-mt-24">
          <h2 className="font-semibold text-primary">Certification</h2>
          {DATA.certifications.map((certification) => (
            <p key={certification}>{certification}</p>
          ))}
        </section>
      </div>
    </aside>
  );
}
