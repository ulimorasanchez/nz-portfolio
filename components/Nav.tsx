"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav({ name }: { name: string }) {
  const path = usePathname();
  return (
    <header>
      <Link href="/" className="name">{name}</Link>
      <nav>
        <Link href="/" aria-current={path === "/" ? "page" : undefined}>about</Link>
        <Link href="/portfolio" aria-current={path.startsWith("/portfolio") ? "page" : undefined}>portfolio</Link>
      </nav>
    </header>
  );
}
