"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowIcon, SectionLabel } from "./ui";

const INTERVAL = 5000;

const stories = [
  {
    id: "1494790108377-be9c29b29330",
    metric: "38% lower cloud costs",
    quote: "Nexus moved our whole platform to AWS in six weeks — with zero downtime and a bill that finally makes sense.",
    name: "Sarah Mitchell",
    company: "FinPulse",
  },
  {
    id: "1500648767791-00dcc994a43e",
    metric: "SOC 2 passed on the first attempt",
    quote: "Their security team found issues three previous audits had missed. Compliance went from scary to routine.",
    name: "James Okafor",
    company: "Brightline Health",
  },
  {
    id: "1544005313-94ddf0286df2",
    metric: "3× faster release cycles",
    quote: "They feel like our own engineering team. Weekly demos, honest estimates and a product our customers love.",
    name: "Priya Sharma",
    company: "Cartly",
  },
  {
    id: "1560250097-0b93528c311a",
    metric: "99.99% uptime, 12 months running",
    quote: "We used to dread Black Friday. Now we watch the dashboards and drink coffee while traffic triples.",
    name: "Marcus Lee",
    company: "Northwind Retail",
  },
  {
    id: "1580489944761-15a19d654956",
    metric: "40 hours saved every week",
    quote: "Automating our reporting pipeline gave the ops team their Fridays back. Best investment we made this year.",
    name: "Elena Rossi",
    company: "Orbital Logistics",
  },
];

const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const n = stories.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = (i: number) => setActive(((i % n) + n) % n);
  const at = (offset: number) => stories[(active + offset + n) % n];
  const s = stories[active];

  const thumb = (offset: number, className: string) => {
    const t = at(offset);
    return (
      <button
        type="button"
        key={`${t.id}-${offset}`}
        onClick={() => go(active + offset)}
        aria-label={`Show story from ${t.name}`}
        className={`group relative shrink-0 animate-[thumb-in_0.6s_cubic-bezier(0.2,0.7,0.2,1)_both] overflow-hidden rounded-[1.4rem] bg-white p-1.5 shadow-xl shadow-indigo-900/10 transition hover:-translate-y-1 ${className}`}
      >
        <span className="relative block h-full w-full overflow-hidden rounded-[1rem]">
          <Image src={img(t.id, 240)} alt="" fill sizes="96px" className="object-cover transition duration-500 group-hover:scale-110" />
        </span>
      </button>
    );
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-mist py-10 text-slate-900 lg:py-10"
      aria-roledescription="carousel"
      aria-label="Client stories"
    >
      {/* soft pastel backdrop */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#e8efff_0%,#f3ecff_55%,#fff6ec_100%)]" />
      <div className="absolute -top-32 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/25 blur-[130px]" />
      <div className="absolute top-1/2 -right-40 -z-10 h-[420px] w-[520px] rounded-full bg-fuchsia-300/40 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 -z-10 h-[420px] w-[520px] rounded-full bg-amber-200/50 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 ">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel light>Client Stories</SectionLabel>
          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
            Real clients. <span className="text-brand">Real results.</span>
          </h2>
        </div>

        <div
          className="mt-16 flex items-center justify-center gap-3 sm:gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {thumb(-2, "hidden h-32 w-14 lg:block")}
          {thumb(-1, "hidden h-48 w-20 md:block lg:h-56 lg:w-24")}

          {/* active card */}
          <article
            key={s.id}
            aria-live="polite"
            className="w-full max-w-3xl animate-[card-in_0.7s_cubic-bezier(0.2,0.7,0.2,1)_both] rounded-[2rem] bg-white p-2.5 shadow-2xl shadow-indigo-900/15 ring-1 ring-white"
          >
            <div className="grid gap-2.5 md:grid-cols-[1.05fr_1fr]">
              <div className="flex flex-col justify-between gap-10 p-6 sm:p-8">
                <p className="animate-[fade-up_0.6s_0.15s_both] font-display text-2xl leading-snug font-semibold text-navy sm:text-[1.7rem]">
                  {s.metric}
                </p>
                <div className="animate-[fade-up_0.6s_0.3s_both]">
                  <blockquote className="font-serif text-xl leading-relaxed text-slate-800 sm:text-[1.35rem]">
                    “{s.quote}”
                  </blockquote>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium">
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-700">{s.name}</span>
                    <span className="rounded-full bg-brand/10 px-3 py-1.5 text-brand">{s.company}</span>
                  </div>
                </div>
              </div>

              <div className="relative min-h-80 overflow-hidden rounded-[1.6rem]">
                <Image
                  src={img(s.id, 800)}
                  alt={`${s.name}, ${s.company}`}
                  fill
                  sizes="(min-width:768px) 380px, 100vw"
                  className="animate-[zoom-out_1.2s_cubic-bezier(0.2,0.7,0.2,1)_both] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                <p className="absolute bottom-5 left-6 font-display text-2xl font-extrabold tracking-tight text-white">
                  {s.company}
                </p>
              </div>
            </div>
          </article>

          {thumb(1, "hidden h-48 w-20 md:block lg:h-56 lg:w-24")}
          {thumb(2, "hidden h-32 w-14 lg:block")}
        </div>

        {/* controls */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous story"
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow-md transition hover:bg-navy hover:text-white"
          >
            <ArrowIcon className="h-4 w-4 rotate-180" />
          </button>

          <div className="flex items-center gap-2">
            {stories.map((st, i) => (
              <button
                key={st.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to story ${i + 1}`}
                aria-current={i === active}
                className={`relative h-1.5 overflow-hidden rounded-full bg-navy/15 transition-all duration-500 ${
                  i === active ? "w-12" : "w-1.5 hover:bg-navy/40"
                }`}
              >
                {i === active && (
                  <span
                    key={`${st.id}-${active}`}
                    className={`absolute inset-y-0 left-0 rounded-full bg-brand ${
                      reducedMotion ? "w-full" : "animate-[progress_linear_both]"
                    }`}
                    style={
                      reducedMotion
                        ? undefined
                        : { animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }
                    }
                    onAnimationEnd={reducedMotion ? undefined : () => go(active + 1)}
                  />
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next story"
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow-md transition hover:bg-navy hover:text-white"
          >
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
