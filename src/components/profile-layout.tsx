import ProfilePanel from "@/components/profile-panel";
import type { ReactNode } from "react";

/** Left profile panel plus a centred reading column, for every page but home. */
export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex flex-col lg:flex-row lg:items-start">
      <ProfilePanel />
      <main className="relative order-2 w-full lg:flex-1 lg:min-w-0">
        <div className="max-w-3xl mx-auto px-6 pt-10 pb-12 lg:pt-24 lg:pb-24">
          {children}
        </div>
      </main>
    </div>
  );
}
