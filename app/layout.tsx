import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { Cursor } from "@/components/cursor";
import { Shell } from "@/components/shell";
import { DESCRIPTION, NAME, TAGLINE } from "@/lib/data";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: `${NAME} | ${TAGLINE}`, template: `%s | ${NAME}` },
  description: DESCRIPTION,
};

// Matches --sumi in globals.css: the browser bar on phones continues the top bar, which is dark in both themes.
// "cover" lets the dock reach the very edge of a phone. It keeps clear of the home bar itself (see --safe-b in globals.css).
export const viewport: Viewport = { themeColor: "#121214", viewportFit: "cover" };

// Runs before the first paint. The site is dark unless the visitor chose light before.
// The opening on Home plays once per visit (see data-intro in globals.css).
const HEAD_SCRIPT = `(function(){var d=document.documentElement;try{if(localStorage.getItem("theme")==="light")d.setAttribute("data-theme","light");if(!sessionStorage.getItem("intro")){sessionStorage.setItem("intro","1");if(location.pathname==="/")d.setAttribute("data-intro","")}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <Shell>{children}</Shell>
        <Cursor />
      </body>
    </html>
  );
}
