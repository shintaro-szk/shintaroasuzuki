import { Page } from "@/components/page";
import { ProjectDetail } from "@/components/project-detail";
import { ProjectSheet } from "@/components/project-sheet";
import { About } from "@/components/sections/about";
import { Blog } from "@/components/sections/blog";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Home } from "@/components/sections/home";
import { Honors } from "@/components/sections/honors";
import { Licenses } from "@/components/sections/licenses";
import { Links } from "@/components/sections/links";
import { Projects } from "@/components/sections/projects";
import { Publications } from "@/components/sections/publications";
import { Recommendations } from "@/components/sections/recommendations";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { PROJECTS } from "@/lib/data";

const SHEETS = PROJECTS.map((p) => ({ slug: p.slug, title: p.title, content: <ProjectDetail project={p} inSheet /> }));

// The whole site. The order is the order of the menu (see SECTIONS in lib/data.ts).
export default function OnePage() {
  return (
    <ProjectSheet sheets={SHEETS}>
      <Page>
        <Home />
        <About />
        <Services />
        <Blog />
        <Experience />
        <Education />
        <Licenses />
        <Projects />
        <Skills />
        <Recommendations />
        <Publications />
        <Honors />
        <Links />
      </Page>
    </ProjectSheet>
  );
}
