import { ProjectCards, ProjectRows } from "@/components/project-list";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { BUILT, LEARNING } from "@/lib/data";

export const metadata = sectionMetadata("/projects");

export default function ProjectsPage() {
  return (
    <SectionPage href="/projects">
      <div className="stack gap-3xl">
        <ProjectCards title="Things I built" projects={BUILT} preload />
        <ProjectRows title="Learning in the open" projects={LEARNING} />
      </div>
    </SectionPage>
  );
}
