import BlurFade from "@/components/magicui/blur-fade";
import ProfilePanel from "@/components/profile-panel";
import SectionLabel from "@/components/section-label";
import CaseStudiesSection from "@/components/section/case-studies-section";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import { DATA } from "@/data/resume";
import { withBasePath } from "@/lib/base-path";
import { ChevronDown } from "lucide-react";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const DISCUSS_BUTTON =
  "mt-7 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function Page() {
  return (
    <div className="relative flex flex-col lg:flex-row lg:items-start">
      <ProfilePanel />
      <main className="contents lg:block lg:flex-1 lg:min-w-0">
        <div className="order-2 w-full max-w-4xl mx-auto px-6 pt-12 pb-16 lg:px-12 lg:pt-28">
          <section id="hero">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <h1 className="max-w-3xl text-3xl sm:text-4xl xl:text-[2.75rem] font-semibold leading-[1.12]! tracking-tight text-balance">
                {DATA.headline}
              </h1>
              <div className="mt-5 flex flex-col gap-4 prose max-w-[65ch] text-pretty font-sans leading-relaxed text-muted-foreground prose-p:my-0 dark:prose-invert">
                <Markdown
                  components={{
                    a: ({ href, children }) => <a href={withBasePath(href ?? "")}>{children}</a>,
                  }}
                >
                  {DATA.summary}
                </Markdown>
              </div>
              <a href="#contact" className={DISCUSS_BUTTON}>
                Build your website
              </a>
            </BlurFade>
          </section>
        </div>

        <div className="order-4 w-full max-w-4xl mx-auto px-6 pt-16 pb-16 flex flex-col gap-16 lg:px-12 lg:pt-0">
          <section id="services" className="scroll-mt-24">
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <SectionLabel as="h2">Services</SectionLabel>
              {/* Native <details>: closed bullets stay in the HTML for search and find-in-page */}
              <div className="mt-6 border-b">
                {DATA.services.map((service, index) => (
                  // The browser may open one from the URL #id before React hydrates
                  <details suppressHydrationWarning key={service.id} className="group border-t">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                      <div>
                        <p className="text-sm tabular-nums text-muted-foreground">
                          Service {String(index + 1).padStart(2, "0")} of{" "}
                          {String(DATA.services.length).padStart(2, "0")}
                        </p>
                        <h3 className="mt-0.5 text-xl font-semibold tracking-tight underline-offset-4 [summary:hover_&]:underline">
                          {service.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className="size-5 flex-none text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                        aria-hidden
                      />
                    </summary>
                    <ul id={service.id} className="scroll-mt-28 list-disc pt-2 pb-4 pl-5 gap-x-12 marker:text-muted-foreground sm:columns-2">
                      {service.points.map((point) => (
                        <li
                          key={point.term}
                          className="mb-4 break-inside-avoid pl-1 text-muted-foreground"
                        >
                          <strong className="font-semibold text-foreground">{point.term}</strong>
                          {" – "}
                          {point.detail}
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </BlurFade>
          </section>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <ProjectsSection />
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <CaseStudiesSection />
          </BlurFade>
          <section id="contact" className="scroll-mt-24">
            <BlurFade delay={BLUR_FADE_DELAY * 7} className="flex flex-col gap-8">
              <SectionLabel>Contact</SectionLabel>
              <ContactSection />
            </BlurFade>
          </section>
        </div>
      </main>
    </div>
  );
}
