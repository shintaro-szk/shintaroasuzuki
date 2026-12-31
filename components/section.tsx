import { Icons } from "@/components/icons";
import { getSection } from "@/lib/site";

// One part of the page. Its icon is a chip in the lane beside the content, where components/circuit.tsx draws the circuit line.
export function Section({ id, children }: { id: string; children: React.ReactNode }) {
  const { label, intro, icon } = getSection(id);
  const Icon = Icons[icon];
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <header className="section-top">
        <div className="stack gap-m">
          <h2 id={`${id}-title`} className="title">{label}</h2>
          <p className="lead">{intro}</p>
        </div>
        <div className="chip-stop" aria-hidden="true">
          <Icon />
          <span className="chip-lit"><Icon /></span>
        </div>
      </header>
      {children}
    </section>
  );
}
