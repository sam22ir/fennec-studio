import type { ProjectSlug } from "../projects/project-data";

// Each product keeps its own colour: `ink` is text-safe on the page background, `tile` sits behind its icon.
export const productBrands: Record<
  ProjectSlug,
  { ink: string; tile: string; mark: string }
> = {
  "lamsa-studio": { ink: "#0B6B52", tile: "#0B6B52", mark: "/projects/marks/lamsa-studio.svg" },
  bac: { ink: "#0A7A55", tile: "#0E9E6E", mark: "/projects/marks/bac.webp" },
  koupa: { ink: "#16706E", tile: "#1A7A78", mark: "/projects/marks/koupa.webp" },
  lamsa: { ink: "#A3405F", tile: "#FBEDEC", mark: "/projects/marks/lamsa.webp" },
};
