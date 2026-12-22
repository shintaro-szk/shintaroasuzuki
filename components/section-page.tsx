import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { Pager } from "@/components/pager";
import { NAME, SECTIONS, getSection } from "@/lib/data";

export function sectionMetadata(href: string): Metadata {
  const { label, intro } = getSection(href);
  return { title: label, description: `${NAME}. ${intro}` };
}

// A page from the menu. Its previous and next links follow the menu, and the last page leads back to the first.
export function SectionPage({ href, children }: { href: string; children: React.ReactNode }) {
  const { label, intro, at } = getSection(href);
  const neighbor = (step: number) => SECTIONS[(at + step + SECTIONS.length) % SECTIONS.length];
  const previous = neighbor(-1);
  const next = neighbor(1);
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title={label} intro={intro} section={at} />
      {children}
      <Pager
        label="More pages"
        previous={{ href: previous.href, hint: "Previous", title: previous.label }}
        next={{ href: next.href, hint: "Next", title: next.label }}
      />
    </Page>
  );
}
