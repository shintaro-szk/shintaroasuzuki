import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { Cursor } from "@/components/cursor";
import { Shell } from "@/components/shell";
import { DESCRIPTION } from "@/lib/data";
import { HOME, NAME, PLACES, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: NAME, template: `%s | ${NAME}` },
  description: DESCRIPTION,
};

// Matches --lacquer in globals.css: the browser bar on phones continues the top bar, which is dark in both themes.
// "cover" lets the dock reach the very edge of a phone. It keeps clear of the home bar itself (see --safe-b in globals.css).
export const viewport: Viewport = { themeColor: "#111013", viewportFit: "cover" };

// Runs before the first paint. The site is dark unless the visitor chose light before.
// The opening on Home plays once per visit (see data-intro in globals.css).
// An address such as /about starts at its section: the content stays out of sight until START_SCRIPT has moved there (data-start).
// The old addresses had the section after a "#". They lead to the new ones, and /links leads on to /connect (see next.config.ts).
const HEAD_SCRIPT = `(function(){var d=document.documentElement,p=location.pathname.slice(1),h=location.hash.slice(1),all=${JSON.stringify(PLACES)};if(!p&&(h==="links"||all.indexOf(h)>-1))location.replace("/"+h);if(all.indexOf(p)>0)d.setAttribute("data-start",p);try{if(localStorage.getItem("theme")==="light")d.setAttribute("data-theme","light");if(!sessionStorage.getItem("intro")){sessionStorage.setItem("intro","1");if(!p||p===all[0])d.setAttribute("data-intro","")}}catch(e){}})()`;

// Runs when the whole page is there, still before the first paint of the content. After a reload, the browser returns to the old spot by itself.
// Home is the exception: it always opens at the very top.
// Once the fonts are in, texts can be a little higher or lower, so it aligns once more if the visitor has not moved.
const START_SCRIPT = `(function(){var d=document.documentElement,s=document.getElementById(d.getAttribute("data-start")),n=performance.getEntriesByType("navigation")[0];d.removeAttribute("data-start");if(!s&&n&&n.type==="reload"&&(location.pathname==="/"||location.pathname==="/"+${JSON.stringify(HOME)})){history.scrollRestoration="manual";scrollTo({top:0,behavior:"instant"});addEventListener("load",function(){setTimeout(function(){history.scrollRestoration="auto"})})}if(!s||(n&&n.type!=="navigate"))return;s.scrollIntoView({behavior:"instant"});var y=scrollY;document.fonts.ready.then(function(){if(scrollY===y)s.scrollIntoView({behavior:"instant"})})})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <Shell>{children}</Shell>
        <script dangerouslySetInnerHTML={{ __html: START_SCRIPT }} />
        <Cursor />
      </body>
    </html>
  );
}
