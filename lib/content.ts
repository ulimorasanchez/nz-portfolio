import style from "@/content/style.json";
import about from "@/content/about.json";
import portfolio from "@/content/portfolio.json";

export type Item = { file?: string; title?: string; description?: string };
export type Project = {
  title?: string; description?: string; cover?: string; projectType?: string; location?: string;
  date?: string; more?: string; extra?: { label?: string; value?: string }[]; gallery?: Item[];
};
const slugify = (s = "") => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "post";

const seen = new Set<string>();
export const projects = ((portfolio.projects || []) as Project[]).map((p) => {
  const base = slugify(p.title);
  let slug = base, n = 2;
  while (seen.has(slug)) slug = `${base}-${n++}`;
  seen.add(slug);
  return { ...p, slug };
});
export { style, about };
