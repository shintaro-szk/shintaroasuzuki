import { Contributions } from "@/components/contributions";
import { ProjectCards, ProjectRows } from "@/components/project-list";
import { Section } from "@/components/section";
import { BUILT, LEARNING } from "@/lib/data";

export function Projects() {
  return (
    <Section id="projects">
      <ProjectCards title="Things I built" projects={BUILT} />
      <ProjectRows title="Learning in the open" projects={LEARNING} />
      <Contributions />
    </Section>
  );
}
