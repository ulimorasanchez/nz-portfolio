import Media from "@/components/Media";
import { about } from "@/lib/content";

export default function About() {
  return (
    <main className="about">
      {about.background && <Media src={about.background} className="bg" />}
      <ul>{about.links?.map((l) => <li key={l.label}><a href={l.url}>{l.label}</a></li>)}</ul>
      <div className="bio"><p>{about.bio}</p><p>{about.details}</p></div>
    </main>
  );
}
