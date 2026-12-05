"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "./ui";
import { getIcon } from "./icons";
import { site } from "@/data";

const data = site.services;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Services() {
  const [active, setActive] = useState(0);
  const total = pad(data.items.length);

  return (
    <section id="services" className="relative overflow-hidden bg-ink py-24 lg:py-32">
      <div className="absolute top-0 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <SectionLabel>{data.badge}</SectionLabel>
            <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
              {data.titlePrefix} <span className="text-gradient">{data.titleHighlight}</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-slate-400 lg:justify-self-end">{data.description}</p>
        </div>

        {/* Desktop: panels that widen on hover, focus or click */}
        <div className="mt-16 hidden h-[560px] gap-3 lg:flex">
          {data.items.map((s, i) => {
            const Icon = getIcon(s.icon);
            const on = active === i;
            return (
              <article
                key={s.id}
                tabIndex={0}
                aria-label={s.title}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-[2rem] ring-1 ring-white/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] outline-none focus-visible:ring-2 focus-visible:ring-brand-2 ${
                  on ? "flex-[5]" : "flex-1"
                }`}
              >
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width:1024px) 760px, 100vw"
                  className={`object-cover transition-transform duration-[1.2s] ease-out ${on ? "scale-100" : "scale-125"}`}
                />
                <div
                  className={`absolute inset-0 transition-colors duration-700 ${
                    on ? "bg-gradient-to-t from-ink via-ink/55 to-ink/5" : "bg-ink/70 group-hover:bg-ink/60"
                  }`}
                />

                {/* collapsed: number, icon and vertical title */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity duration-300 ${
                    on ? "pointer-events-none opacity-0" : "opacity-100 delay-200"
                  }`}
                  aria-hidden={on}
                >
                  <span className="font-display text-sm font-bold text-brand-2">{pad(i + 1)}</span>
                  <span className="rotate-180 font-display text-lg font-semibold whitespace-nowrap text-white [writing-mode:vertical-rl]">
                    {s.title}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15 backdrop-blur">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                </div>

                {/* expanded: full copy */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-9 transition-all duration-500 ${
                    on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-6 opacity-0"
                  }`}
                  aria-hidden={!on}
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/40">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-sm font-semibold tracking-widest text-slate-300">
                      {pad(i + 1)} / {total}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold text-white xl:text-4xl">{s.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-slate-300">{s.description}</p>
                  <a
                    href={s.href}
                    tabIndex={on ? 0 : -1}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:gap-3 hover:bg-brand hover:text-white"
                  >
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Phones and tablets: image cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:hidden">
          {data.items.map((s, i) => {
            const Icon = getIcon(s.icon);
            return (
              <article key={s.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-ink-2">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/40">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="absolute top-5 right-5 font-display text-sm font-bold text-white/80">{pad(i + 1)}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{s.description}</p>
                  <a href={s.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-2 transition-all hover:gap-3">
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
