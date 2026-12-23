import { Icons } from "@/components/icons";
import { LINKS_SECTION } from "@/lib/data";

// The content of the contact button in the sidebar. On hover a darker red fills it and the arrow runs down.
export function ConnectLabel() {
  return (
    <>
      <span className="connect-fill" />
      <span className="connect-icon"><Icons.down /><Icons.down /></span>
      <span className="connect-text">{LINKS_SECTION.label}</span>
    </>
  );
}
