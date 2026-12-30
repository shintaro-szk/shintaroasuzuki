import { Page, PageHeader } from "@/components/page";

export default function NotFound() {
  return (
    <Page>
      <PageHeader back={{ href: "/home", label: "Home" }} title="Page not found" intro="This address does not match a page on the site. It may have moved." />
    </Page>
  );
}
