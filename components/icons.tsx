import type { IconName } from "@/lib/data";

function Glyph({ children }: { children: React.ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
      {children}
    </svg>
  );
}

export const Icons = {
  blog: () => <Glyph><path d="M3 4h12M3 9h12M3 14h7" /></Glyph>,
  links: () => <Glyph><path d="M7 5H3v8h4M11 5h4v8h-4M6 9h6" /></Glyph>,
  projects: () => <Glyph><path d="M3 3h7v7H3zM10 10h5v5h-5z" /></Glyph>,
  about: () => <Glyph><path d="M6 3h6v5H6zM3 15v-3h12v3" /></Glyph>,
  left: () => <Glyph><path d="M15 9H3M7.5 4.5L3 9l4.5 4.5" /></Glyph>,
  right: () => <Glyph><path d="M3 9h12M10.5 4.5L15 9l-4.5 4.5" /></Glyph>,
  out: () => <Glyph><path d="M5 13l8-8M6.5 5H13v6.5" /></Glyph>,
  menu: () => <Glyph><path d="M2.5 5h13M2.5 9h13M2.5 13h13" /></Glyph>,
  close: () => <Glyph><path d="M4 4l10 10M14 4L4 14" /></Glyph>,
  copy: () => <Glyph><path d="M3 3h8v8H3zM7 14.5h7.5V7" /></Glyph>,
  check: () => <Glyph><path d="M3.5 9.5l3.5 3.5 7.5-8" /></Glyph>,
  theme: () => <Glyph><path d="M3 3h12v12H3z" /><path d="M9 3h6v12H9z" fill="currentColor" /></Glyph>,
};

// The GitHub mark is from Octicons (MIT). The others are drawn for this site.
const BRAND: Record<IconName, () => React.ReactNode> = {
  github: () => (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  ),
  linkedin: () => <Glyph><path d="M4 8v6.5M4 4v.2M8 14.5V8M8 11c0-4 6.5-4 6.5 0v3.5" /></Glyph>,
  facebook: () => <Glyph><path d="M12.5 3H11C9.3 3 8.5 4 8.5 5.5V15M6 9h6" /></Glyph>,
  instagram: () => <Glyph><path d="M3 3h12v12H3z" /><circle cx="9" cy="9" r="2.8" /><path d="M12.6 5.4v.01" /></Glyph>,
  mail: () => <Glyph><path d="M2.5 4h13v10h-13zM3 4.5l6 5 6-5" /></Glyph>,
};

export function BrandIcon({ name }: { name: IconName }) {
  return BRAND[name]();
}
