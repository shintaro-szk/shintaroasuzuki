import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, Page } from "@/components/page";
import { ProjectDetail } from "@/components/project-detail";
import { PROJECTS, getProject } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return { title: project?.title, description: project?.summary };
}

// For direct links. On the one page a project opens in a sheet instead (see components/project-sheet.tsx).
export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <Page>
      <BackLink href="/#projects">All projects</BackLink>
      <ProjectDetail project={project} />
    </Page>
  );
}
