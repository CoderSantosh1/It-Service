"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PeakChart } from "@/components/ui/peak-chart";
import { ArrowIcon } from "./ui";
import { site } from "@/data";

const icons: Record<string, ReactNode> = {
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9a4 4 0 0 1-.5 9H7Z" />,
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3 9 2.2 2.2L15.5 10" />,
  server: <path d="M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />,
  headset: <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19a4 4 0 0 1-4 2h-1" />,
};

const GAP = 24;

/** Card width from the grid: 3 columns on desktop, 2 on tablets, 1 on phones. */
function useCardWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(360);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const cols = w >= 960 ? 3 : w >= 600 ? 2 : 1;
      const next = Math.min(420, (w - GAP * (cols - 1)) / cols);
      setWidth((prev) => (Math.abs(prev - next) < 1 ? prev : Math.floor(next)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, width };
}

export default function ServiceCards() {
  const { ref, width } = useCardWidth();
  const { items, chartLabels } = site.services;

  return (
    <div ref={ref} className="mt-16 flex flex-wrap justify-center" style={{ gap: GAP }}>
      {items.map((s, i) => (
        <PeakChart
          key={s.id}
          width={width}
          accent={s.accent}
          data={s.chartData}
          labels={chartLabels}
          formatValue={(v) => `${Math.round(v)}${s.chartUnit}`}
          updatedText={`Service 0${i + 1}`}
          corner={
            <span className="grid h-[2.4em] w-[2.4em] place-items-center rounded-[0.8em] bg-white/10 text-brand-2 ring-1 ring-white/15">
              <svg
                viewBox="0 0 24 24"
                className="h-[1.3em] w-[1.3em]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {icons[s.icon]}
              </svg>
            </span>
          }
        >
          <h3 className="font-display text-[1.45em] leading-tight font-semibold text-white">{s.title}</h3>
          <p className="mt-[0.6em] text-[0.88em] leading-relaxed text-slate-300/80">{s.description}</p>
          <a
            href={s.href}
            className="mt-[0.9em] inline-flex items-center gap-2 text-[0.85em] font-semibold text-brand-2 transition-all hover:gap-3"
          >
            Learn more <ArrowIcon />
          </a>
        </PeakChart>
      ))}
    </div>
  );
}
