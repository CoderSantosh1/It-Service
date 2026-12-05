"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Counter from "./Counter";
import { SectionLabel } from "./ui";
import { getIcon } from "./icons";
import { site } from "@/data";

const data = site.whyChoose;
const clients = site.about.stats[0];
const R = 44;
const C = 2 * Math.PI * R;

/** Ring gauge that fills to `value` percent once `seen` turns true. */
function Ring({ value, label, seen }: { value: number; label: string; seen: boolean }) {
  return (
    <div className="flex items-center gap-5">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="7" />
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke="url(#why-ring)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={seen ? C * (1 - value / 100) : C}
            className="transition-[stroke-dashoffset] duration-[1.6s] ease-out motion-reduce:transition-none"
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-xl font-bold text-white">
          <Counter to={value} suffix="%" />
        </span>
      </div>
      <p className="font-medium text-slate-200">{label}</p>
    </div>
  );
}

export default function WhyChoose() {
  const ringsRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ringsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="why" className="relative overflow-hidden bg-white py-24 text-slate-900 lg:py-32">
      <div className="absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-brand/10 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[120px]" />

      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="why-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#4d8bff" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* heading */}
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <SectionLabel light>{data.badge}</SectionLabel>
            <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
              {data.titlePrefix} <span className="text-brand">{data.titleHighlight}</span>
            </h2>
          </div>
          
        </div>

        {/* bento */}
        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] lg:col-span-5">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              fill
              sizes="(min-width:1024px) 500px, 100vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
            <div className="absolute top-5 left-5 rounded-2xl bg-brand px-5 py-4 text-white shadow-xl shadow-brand/40">
              <p className="font-display text-4xl leading-none font-bold">{data.experience.value}</p>
              <p className="mt-1 text-sm text-white/85">{data.experience.label}</p>
            </div>
            {clients && (
              <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
                <span className="font-display text-3xl font-bold text-white">
                  {clients.value}
                  {clients.suffix}
                </span>
                <span className="text-sm leading-snug text-white/85">{clients.label} trust us with their stack</span>
              </div>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {data.features.map((f, i) => {
              const Icon = getIcon(f.icon);
              const dark = i === 0;
              return (
                <div
                  key={f.id}
                  className={`group relative overflow-hidden rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 ${
                    dark
                      ? "bg-navy text-white shadow-xl shadow-navy/25"
                      : "border border-slate-200 bg-mist hover:border-brand/30 hover:bg-white hover:shadow-xl hover:shadow-indigo-900/10"
                  }`}
                >
                  <span
                    className={`absolute top-5 right-6 font-display text-5xl font-bold ${
                      dark ? "text-white/10" : "text-navy/5 group-hover:text-brand/10"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-300 ${
                      dark ? "bg-brand text-white" : "bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className={`mt-6 font-display text-xl font-semibold ${dark ? "text-white" : "text-navy"}`}>{f.title}</h3>
                  <p className={`mt-2 leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{f.description}</p>
                </div>
              );
            })}
          </div>

          <div
            ref={ringsRef}
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-[#0d2266] to-ink-2 p-8 lg:col-span-12 lg:p-10"
          >
            <div className="grid-bg absolute inset-0 opacity-40" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-xs font-display text-2xl leading-snug font-semibold text-white">{data.skillsTitle}</p>
              <div className="grid gap-6 sm:grid-cols-3 lg:gap-12">
                {data.skills.map((s) => (
                  <Ring key={s.id} value={s.value} label={s.label} seen={seen} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
