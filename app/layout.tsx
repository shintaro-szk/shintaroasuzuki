import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { Shell } from "@/components/shell";
import { DESCRIPTION, NAME, TAGLINE } from "@/lib/data";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: `${NAME} | ${TAGLINE}`, template: `%s | ${NAME}` },
  description: DESCRIPTION,
};

// Applies the saved theme before the first paint. Without a saved choice the content side is light.
const THEME_SCRIPT = `(function(){try{if(localStorage.getItem("theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
