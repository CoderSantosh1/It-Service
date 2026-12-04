"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PeakChart } from "@/components/ui/peak-chart";
import { ArrowIcon } from "./ui";

const icons: Record<string, ReactNode> = {
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9a4 4 0 0 1-.5 9H7Z" />,
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3 9 2.2 2.2L15.5 10" />,
  server: <path d="M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />,
  headset: <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19a4 4 0 0 1-4 2h-1" />,
};

// Each card draws its own trend line; hover shows the point value and label.
const services = [
  {
    icon: "cloud",
    title: "Cloud Infrastructure",
    text: "Migrate, architect and optimise workloads on AWS, Azure and GCP with infrastructure-as-code and cost controls built in.",
    accent: "#4f8ef7",
    data: [40, 46, 44, 52, 61, 58, 72, 88, 84, 96, 92, 90],
    format: (v: number) => `${Math.round(v)}% migrated`,
  },
  {
    icon: "code",
    title: "Custom Software",
    text: "Web platforms, mobile apps and internal tools engineered with modern stacks, clean architecture and automated testing.",
    accent: "#22d3ee",
    data: [12, 18, 16, 24, 30, 28, 41, 38, 52, 49, 47, 44],
    format: (v: number) => `${Math.round(v)} features shipped`,
  },
  {
    icon: "shield",
    title: "Cybersecurity",
    text: "Penetration testing, zero-trust networking, SOC monitoring and compliance readiness for SOC 2, ISO 27001 and GDPR.",
    accent: "#6366f1",
    data: [20, 34, 29, 45, 98, 64, 52, 47, 44, 46, 42, 40],
    format: (v: number) => `${Math.round(v)} threats blocked`,
  },
  {
    icon: "server",
    title: "DevOps & Automation",
    text: "CI/CD pipelines, Kubernetes, observability and release automation that let your team ship daily with confidence.",
    accent: "#4f8ef7",
    data: [2, 3, 3, 4, 6, 5, 8, 9, 12, 14, 18, 17],
    format: (v: number) => `${Math.round(v)} deploys / day`,
  },
  {
    icon: "chart",
    title: "Data & AI",
    text: "Data warehouses, real-time dashboards and AI-powered features that turn raw data into decisions and new revenue.",
    accent: "#22d3ee",
    data: [30, 34, 38, 36, 44, 58, 76, 92, 88, 81, 79, 83],
    format: (v: number) => `${Math.round(v)}k insights`,
  },
  {
    icon: "headset",
    title: "Managed IT Support",
    text: "24/7 helpdesk, device management and proactive monitoring with guaranteed response times and one point of contact.",
    accent: "#6366f1",
    data: [82, 86, 85, 90, 93, 92, 96, 99, 98, 97, 98, 98],
    format: (v: number) => `${Math.round(v)}% resolved same day`,
  },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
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

  return (
    <div ref={ref} className="mt-16 flex flex-wrap justify-center" style={{ gap: GAP }}>
      {services.map((s, i) => (
        <PeakChart
          key={s.title}
          width={width}
          accent={s.accent}
          data={s.data}
          labels={months}
          formatValue={s.format}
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
          <p className="mt-[0.6em] text-[0.88em] leading-relaxed text-slate-300/80">{s.text}</p>
          <a
            href="#contact"
            className="mt-[0.9em] inline-flex items-center gap-2 text-[0.85em] font-semibold text-brand-2 transition-all hover:gap-3"
          >
            Learn more <ArrowIcon />
          </a>
        </PeakChart>
      ))}
    </div>
  );
}
