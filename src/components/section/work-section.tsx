/* eslint-disable @next/next/no-img-element */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-5">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer rounded-sm group [&>svg]:hidden">
            <div className="flex items-start gap-x-3 w-full text-left">
              {work.logoUrl && (
                <img
                  src={work.logoUrl}
                  alt=""
                  className="size-10 p-1 border rounded-md bg-background object-contain flex-none"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-base font-semibold leading-snug">
                  {work.company}
                </div>
                <div className="text-sm font-normal">{work.title}</div>
                <div className="text-sm font-normal tabular-nums text-muted-foreground">
                  {work.start} to {work.end === "Present" ? "present" : work.end}
                </div>
              </div>
              <ChevronDown
                className="mt-1 size-4 flex-none text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden
              />
            </div>
          </AccordionTrigger>
          {/* Outside the trigger, because a link can't sit inside a button */}
          {work.href && (
            <a
              href={work.href}
              target="_blank"
              rel="noopener noreferrer"
              className="-mt-2 w-fit rounded-sm text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {work.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
            </a>
          )}
          <AccordionContent className="p-0 text-sm leading-relaxed text-muted-foreground">
            {work.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
