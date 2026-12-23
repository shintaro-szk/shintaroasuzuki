function Glyph({ children }: { children: React.ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
      {children}
    </svg>
  );
}

export const Icons = {
  home: () => <Glyph><path d="M3 8.2L9 3l6 5.2V15h-4.2v-4H7.2v4H3z" /></Glyph>,
  about: () => <Glyph><path d="M6 3h6v5H6zM3 15v-3h12v3" /></Glyph>,
  services: () => <Glyph><path d="M2.5 5.5h7M14 5.5h1.5M2.5 12.5H4M8.5 12.5h7M9.5 3.3H14v4.4H9.5zM4 10.3h4.5v4.4H4z" /></Glyph>,
  blog: () => <Glyph><path d="M3 4h12M3 9h12M3 14h7" /></Glyph>,
  experience: () => <Glyph><path d="M2.5 6h13v8.5h-13zM6.5 6V3.5h5V6M2.5 10h13" /></Glyph>,
  education: () => <Glyph><path d="M9 3.8L2 7.2l7 3.4 7-3.4zM4.8 9v4.2L9 15.2l4.2-2V9" /></Glyph>,
  licenses: () => <Glyph><path d="M9 11.5H2.5V3h13v5M5.5 6h6M5.5 8.5h2.5M11 10h4v3.5h-4zM11.5 13.5V16l1.5-1 1.5 1v-2.5" /></Glyph>,
  projects: () => <Glyph><path d="M3 3h7v7H3zM10 10h5v5h-5z" /></Glyph>,
  skills: () => <Glyph><path d="M5.5 5L2 9l3.5 4M12.5 5L16 9l-3.5 4M10.3 3.5l-2.6 11" /></Glyph>,
  recommendations: () => <Glyph><path d="M2.5 3.5h13v8.5H9L5.5 15v-3h-3zM6 7.8h6" /></Glyph>,
  publications: () => <Glyph><path d="M9 5.2v10M9 5.2L7.5 3.7h-5v9.8h5L9 15.2l1.5-1.7h5V3.7h-5z" /></Glyph>,
  honors: () => <Glyph><path d="M5.5 3h7v5L9 11 5.5 8zM5.5 4.5H3V7l2.5 1M12.5 4.5H15V7l-2.5 1M9 11v3M6 15h6" /></Glyph>,
  links: () => <Glyph><path d="M3 3h5v5H3zM10 10h5v5h-5zM8 5.5h4.5V10M10 12.5H5.5V8" /></Glyph>,
  linktree: () => <Glyph><path d="M9 2v14M4 4.5l5 5 5-5M3 9.5h12" /></Glyph>,
  linkedin: () => <Glyph><path d="M4 7.5v7M4 3.6v.1M8 14.5v-7M8 10.5c0-1.8 1.1-3 2.8-3s2.7 1.2 2.7 3v4" /></Glyph>,
  // GitHub's own mark, the only one that cannot be redrawn in lines.
  github: () => (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  ),
  facebook: () => <Glyph><path d="M12.8 2.5h-1.6c-1.5 0-2.4 1-2.4 2.5v10.5M6 8.5h6" /></Glyph>,
  instagram: () => <Glyph><path d="M3 3h12v12H3zM9 6.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zM12.3 5.6v.1" /></Glyph>,
  left: () => <Glyph><path d="M15 9H3M7.5 4.5L3 9l4.5 4.5" /></Glyph>,
  right: () => <Glyph><path d="M3 9h12M10.5 4.5L15 9l-4.5 4.5" /></Glyph>,
  top: () => <Glyph><path d="M9 15V3M4.5 7.5L9 3l4.5 4.5" /></Glyph>,
  down: () => <Glyph><path d="M9 3v12M4.5 10.5L9 15l4.5-4.5" /></Glyph>,
  up: () => <Glyph><path d="M4 15h7V3.5M7 7.5l4-4 4 4" /></Glyph>,
  out: () => <Glyph><path d="M5 13l8-8M6.5 5H13v6.5" /></Glyph>,
  menu: () => <Glyph><path d="M2.5 5h13M2.5 9h13M2.5 13h13" /></Glyph>,
  close: () => <Glyph><path d="M4 4l10 10M14 4L4 14" /></Glyph>,
  sun: () => <Glyph><path d="M6 6h6v6H6zM9 1.5v1.2M9 15.3v1.2M1.5 9h1.2M15.3 9h1.2M3.7 3.7l.8.8M13.5 13.5l.8.8M14.3 3.7l-.8.8M4.5 13.5l-.8.8" /></Glyph>,
  moon: () => <Glyph><path d="M8 2.8A6.4 6.4 0 1 0 15.2 10 5 5 0 0 1 8 2.8z" strokeLinejoin="round" /></Glyph>,
  expand: () => <Glyph><path d="M3 7V3h4M15 11v4h-4M11 3h4v4M7 15H3v-4" /></Glyph>,
};
