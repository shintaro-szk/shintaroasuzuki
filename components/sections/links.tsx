import { Icons } from "@/components/icons";
import { Section } from "@/components/section";
import { LINKS } from "@/lib/data";

export function Links() {
  return (
    <Section id="connect">
      <ul className="tiles">
        {LINKS.map(({ label, handle, href, icon }) => {
          const Icon = Icons[icon];
          return (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="tile">
                <span className="tile-fill" />
                <span className="tile-icon"><Icon /></span>
                <span className="tile-text">
                  <span className="tile-name">{label}</span>
                  <span className="tile-handle mono">{handle}</span>
                </span>
                <span className="tile-out"><Icons.out /></span>
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
