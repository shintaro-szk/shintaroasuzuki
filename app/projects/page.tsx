import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { ProjectList } from "@/components/project-list";
import { BUILT, LEARNING } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Games, web apps and course work by Shintaro A. Suzuki.",
};

export default function ProjectsPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Projects" intro="What I have built so far, and the course work I keep in public." />
      <div className="stack gap-2xl">
        <ProjectList title="Things I built" projects={BUILT} />
        <ProjectList title="Learning in the open" projects={LEARNING} />
      </div>
    </Page>
  );
}
