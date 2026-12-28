import { ModeToggle } from "@/components/mode-toggle";
import { NavLink } from "@/components/nav-link";
import { DATA } from "@/data/resume";

/** The site menu, fixed at the top of every page. Phones show icons only. */
export default function Navbar() {
  return (
    // Same width and padding as the home page column, right of the 340px left pane,
    // so the menu starts in line with the headline
    <div className="pointer-events-none fixed inset-x-0 top-4 z-30 lg:left-[340px]">
      <div className="mx-auto max-w-4xl px-4 lg:pr-4 lg:pl-12">
        <nav
          aria-label="Main"
          className="pointer-events-auto flex w-fit items-center gap-0.5 rounded-full border bg-card/90 p-1.5 shadow-[0_0_10px_3px] shadow-primary/5 backdrop-blur-3xl"
        >
          {DATA.navbar.map(({ href, label, icon: Icon }) => (
            <NavLink key={href} href={href} label={label}>
              <Icon className="size-4 flex-none" aria-hidden />
              <span className="hidden md:inline">{label}</span>
            </NavLink>
          ))}
          <span aria-hidden className="mx-1 h-6 w-px flex-none bg-border" />
          <ModeToggle className="size-10 flex-none rounded-full p-3 text-muted-foreground hover:bg-muted hover:text-foreground" />
        </nav>
      </div>
    </div>
  );
}
