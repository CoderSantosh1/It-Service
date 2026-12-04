"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SectionLabel } from "./ui";

type Item = { id: string; title: string; cat: string; tall?: boolean };

const items: Item[] = [
  { id: "1460925895917-afdab827c52f", title: "FinPulse Analytics Platform", cat: "Data & AI", tall: true },
  { id: "1550751827-4bd374c3f58b", title: "Zero-Trust Rollout for HealthCo", cat: "Security" },
  { id: "1488590528505-98d2b5aba04b", title: "Retail Commerce Rebuild", cat: "Software" },
  { id: "1518770660439-4636190af475", title: "IoT Edge Network", cat: "Cloud", tall: true },
  { id: "1551434678-e076c223a692", title: "Agile Team Augmentation", cat: "Software" },
  { id: "1504384308090-c894fdcc538d", title: "Hybrid Cloud Migration", cat: "Cloud" },
  { id: "1488590528505-98d2b5aba04b", title: "Retail Commerce Rebuild", cat: "Software" },

];

const cats = ["All", "Cloud", "Software", "Security", ];

const src = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const shown = items.filter((i) => cat === "All" || i.cat === cat);

  return (
    <section id="gallery" className="bg-mist py-24 text-slate-900 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel light>Gallery</SectionLabel>
            <h2 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Work we’re <span className="text-brand">proud of</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  cat === c ? "bg-navy text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((it, i) => (
            <figure
              key={it.id}
              className={`group relative overflow-hidden rounded-3xl ${it.tall && cat === "All" ? "lg:row-span-2" : ""}`}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open ${it.title}`}
                className="absolute inset-0 z-10 cursor-zoom-in rounded-3xl focus-visible:ring-4 focus-visible:ring-brand focus-visible:outline-none"
              />
              <Image
                src={src(it.id, 900)}
                alt={it.title}
                fill
                sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent opacity-80 transition group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">{it.cat}</span>
                  <p className="mt-3 font-display text-lg font-semibold text-white">{it.title}</p>
                </div>
                
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {open !== null && <Lightbox items={shown} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: Item[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const n = items.length;
  const it = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const go = (d: number) => onChange((index + d + n) % n);

  // keyboard: Esc closes, arrows move; lock page scroll while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((index + 1) % n);
      else if (e.key === "ArrowLeft") onChange((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onChange, onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      opener?.focus();
    };
  }, []);

  const navBtn =
    "grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-brand hover:ring-brand focus-visible:ring-4 focus-visible:ring-brand focus-visible:outline-none";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={it.title}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="fixed inset-0 z-[100] flex animate-[lightbox-in_0.25s_ease-out_both] flex-col bg-ink/95 backdrop-blur-sm"
    >
      {/* top bar */}
      <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm font-medium text-slate-300 tabular-nums">
          {index + 1} / {n}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={navBtn}>
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* image + arrows */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
        {n > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous image"
            className={`${navBtn} absolute left-3 z-10 sm:left-8`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <div
          key={it.id}
          onClick={(e) => e.stopPropagation()}
          className="relative h-full max-h-[78vh] w-full max-w-5xl animate-[fade-up_0.35s_ease-out_both] overflow-hidden rounded-2xl"
        >
          <Image src={src(it.id, 1600)} alt={it.title} fill sizes="(min-width:1024px) 1024px, 100vw" className="object-contain" priority />
        </div>

        {n > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next image"
            className={`${navBtn} absolute right-3 z-10 sm:right-8`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* caption */}
      
    </div>
  );
}
