import { Icons } from "@/components/icons";
import { LINKTREE_URL } from "@/lib/data";

// The way to contact Shintaro. On hover the red icon square walks across the button and the text says where it leads.
export function ConnectButton() {
  return (
    <a href={LINKTREE_URL} target="_blank" rel="noreferrer" className="connect" aria-label="Let's connect. Open my Linktree in a new tab">
      <span className="connect-fill" />
      <span className="connect-icon"><Icons.out /><Icons.out /></span>
      <span className="connect-text">
        <span>Let&apos;s connect</span>
        <span>Open my Linktree</span>
      </span>
    </a>
  );
}
