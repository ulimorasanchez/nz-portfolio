import Link from "next/link";
import Media from "@/components/Media";
import { projects } from "@/lib/content";

export default function Portfolio() {
  return (
    <main className="grid">
      {projects.map((p) => (
        <Link key={p.slug} href={`/portfolio/${p.slug}`} className="card">
          <Media src={p.cover} alt={p.title} />
          <span><strong>{p.title}</strong>{p.description}</span>
        </Link>
      ))}
    </main>
  );
}
