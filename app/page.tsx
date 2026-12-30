import { Page } from "@/components/page";
import { ProjectDetail } from "@/components/project-detail";
import { ProjectSheet } from "@/components/project-sheet";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Events } from "@/components/sections/events";
import { Experience } from "@/components/sections/experience";
import { Hackathons } from "@/components/sections/hackathons";
import { Highlights } from "@/components/sections/highlights";
import { Home } from "@/components/sections/home";
import { Licenses } from "@/components/sections/licenses";
import { Links } from "@/components/sections/links";
import { Posts } from "@/components/sections/posts";
import { Projects } from "@/components/sections/projects";
import { PROJECTS } from "@/lib/data";

const SHEETS = PROJECTS.map((p) => ({ slug: p.slug, title: p.title, content: <ProjectDetail project={p} inSheet /> }));

// The whole site. The order is the order of the menu (see SECTIONS in lib/data.ts).
export default function OnePage() {
  return (
    <ProjectSheet sheets={SHEETS}>
      <Page>
        <Home />
        <About />
        <Posts />
        <Events />
        <Hackathons />
        <Highlights />
        <Projects />
        <Licenses />
        <Experience />
        <Education />
        <Links />
      </Page>
    </ProjectSheet>
  );
}
