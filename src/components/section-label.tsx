/** Centred label on a fading line, at the top of each home page section. */
export default function SectionLabel({
  children,
  as: Tag = "span",
}: {
  children: string;
  /** Use "h2" where the section has no other heading */
  as?: "span" | "h2";
}) {
  return (
    <div className="flex w-full items-center">
      <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
      <Tag className="rounded-xl border bg-primary px-4 py-1 text-sm/6 font-medium text-background">
        {children}
      </Tag>
      <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
    </div>
  );
}
