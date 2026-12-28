import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import type { ReactNode } from "react";

/** Centered reading column for pages without the profile panel. */
export default function PageContainer({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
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
      <div className="relative z-10 max-w-2xl mx-auto pt-24 pb-12 sm:pb-24 px-6">
        {children}
      </div>
    </>
  );
}
