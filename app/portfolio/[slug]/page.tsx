import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { projects } from "@/lib/content";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const fields = [
    { label: "Project type", value: p.projectType }, { label: "Location", value: p.location },
    { label: "Date", value: p.date }, ...(p.extra || []),
  ].filter((f) => f.value);
  return (
    <main className="post">
      <h1>{p.title}</h1>
      <dl>{fields.map((f, i) => <div key={i}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
      <p>{p.description}</p>
      <p>{p.more}</p>
      <Gallery items={(p.gallery || []).filter((g) => g.file)} />
    </main>
  );
}
