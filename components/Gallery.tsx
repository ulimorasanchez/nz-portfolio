"use client";
import { useEffect, useRef, useState } from "react";
import Media from "./Media";
import type { Item } from "@/lib/content";

export default function Gallery({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const move = (d: number) => setI((n) => (n + d + items.length) % items.length);
  useEffect(() => { if (open) box.current?.showModal(); }, [open]);
  const cur = items[i];
  return (
    <>
      <div className="gallery">
        {items.map((it, n) => (
          <button key={n} onClick={() => { setI(n); setOpen(true); }} aria-label={it.title || `Open item ${n + 1}`}>
            <Media src={it.file} alt={it.title} />
          </button>
        ))}
      </div>
      {open && cur && (
        <dialog ref={box} onClose={() => setOpen(false)}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}>
          <button className="close" onClick={() => setOpen(false)}>Close</button>
          <button onClick={() => move(-1)} aria-label="Previous">‹</button>
          <figure>
            <Media key={i} src={cur.file} alt={cur.title} controls />
            <figcaption><h2>{cur.title}</h2><p>{cur.description}</p></figcaption>
          </figure>
          <button onClick={() => move(1)} aria-label="Next">›</button>
        </dialog>
      )}
    </>
  );
}
