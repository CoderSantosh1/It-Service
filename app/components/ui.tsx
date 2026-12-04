import type { ReactNode } from "react";
import { site } from "@/data";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href={site.brand.href} className={`flex items-center gap-2.5 ${className}`} aria-label={`${site.brand.name} ${site.brand.tagline} home`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4d8bff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path d="M20 2 36 11v18L20 38 4 29V11Z" fill="none" stroke="url(#lg)" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M12 28V12l16 16V12" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-white">
        {site.brand.name}
        <span className="ml-2 hidden text-sm font-normal sm:inline tracking-[0.18em] text-slate-400">{site.brand.tagline}</span>
      </span>
    </a>
  );
}

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-3 text-[20px] font-bold uppercase tracking-[0.22em] ${
        light ? "text-brand" : "text-brand-2"
      }`}
    >
     
      {children}
    </p>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
