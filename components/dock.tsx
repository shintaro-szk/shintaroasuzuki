import { Icons } from "@/components/icons";
import { SectionLink } from "@/components/section-link";
import { LINKS_SECTION, SECTIONS } from "@/lib/site";

// The sidebar of small screens: a row of squares at the bottom, in reach of the thumb.
const STOPS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "about" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "experience", label: "Experience", icon: "experience" },
  { id: LINKS_SECTION.id, label: "Connect", icon: "links" },
] as const;

type DockProps = {
  isHome: boolean;
  current: string;
  open: boolean;
  menuButton: React.Ref<HTMLButtonElement>;
  onMenu: () => void;
  onNavigate: () => void;
};

export function Dock({ isHome, current, open, menuButton, onMenu, onNavigate }: DockProps) {
  // The red square rests on the menu while that is open, and in every section without a square of its own.
  const own = STOPS.findIndex((s) => s.id === current);
  const at = !open && own >= 0 ? own : STOPS.length;
  const lost = !open && own < 0 && !SECTIONS.some((s) => s.id === current);

  return (
    <nav className="dock" aria-label="Main sections">
      <div className={`dock-walker${lost ? " is-in" : ""}`} style={{ "--at": at } as React.CSSProperties} aria-hidden="true" />
      {STOPS.map(({ id, label, icon }, i) => {
        const Icon = Icons[icon];
        return (
          <SectionLink key={id} id={id} isHome={isHome} active={own === i} onClick={onNavigate} className={`dock-item${at === i ? " is-lit" : ""}`}>
            <Icon />
            <span>{label}</span>
          </SectionLink>
        );
      })}
      <button ref={menuButton} type="button" className={`dock-item${at === STOPS.length && !lost ? " is-lit" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="panel" onClick={onMenu}>
        <span className={`dock-swap${open ? " is-open" : ""}`}><Icons.menu /><Icons.close /></span>
        <span>{open ? "Close" : "Menu"}</span>
      </button>
    </nav>
  );
}
