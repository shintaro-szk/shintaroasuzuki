import type { Metadata } from "next";
import { CopyEmailRow } from "@/components/copy-email";
import { BrandIcon, Icons } from "@/components/icons";
import { Page, PageHeader } from "@/components/page";
import { SOCIAL_LINKS, WORK_LINKS, type LinkItem } from "@/lib/data";

export const metadata: Metadata = {
  title: "Links",
  description: "Where to find Shintaro A. Suzuki online.",
};

function LinkRow({ link }: { link: LinkItem }) {
  return (
    <li>
      <a href={link.href} target="_blank" rel="noreferrer" className="row">
        <span className="row-icon"><BrandIcon name={link.icon} /></span>
        <span className="row-body">
          <span className="row-title">{link.label}</span>
          <span className="row-sub">{link.detail}</span>
        </span>
        <span className="row-arrow"><Icons.out /></span>
      </a>
    </li>
  );
}

export default function LinksPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Links" intro="Where to find me online." />
      <div className="stack gap-2xl">
        <section>
          <div className="section-head"><h2 className="section-title">Work</h2></div>
          <ul>
            {WORK_LINKS.map((l) => <LinkRow key={l.href} link={l} />)}
            <li><CopyEmailRow icon={<BrandIcon name="mail" />} /></li>
          </ul>
        </section>
        <section>
          <div className="section-head"><h2 className="section-title">Social</h2></div>
          <ul>{SOCIAL_LINKS.map((l) => <LinkRow key={l.href} link={l} />)}</ul>
        </section>
      </div>
    </Page>
  );
}
