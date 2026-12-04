import Image from "next/image";
import { SectionLabel } from "./ui";

const features = [
  { title: "Senior-only engineers", text: "Every project is led by engineers with 8+ years of hands-on experience." },
  { title: "Security by default", text: "Threat modelling, code scanning and audits are part of every sprint." },
  { title: "Predictable delivery", text: "Two-week sprints, live dashboards and demos — no surprises." },
  { title: "Support that answers", text: "15-minute response SLA for critical incidents, day or night." },
];

const skills = [
  { label: "Cloud Migration", value: 96 },
  { label: "Application Development", value: 92 },
  { label: "Security & Compliance", value: 88 },
];

export default function WhyChoose() {
  return (
    <section id="why" className="relative bg-ink-2 py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div>
          <SectionLabel>Why Choose Us</SectionLabel>
          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            A technology partner that <span className="text-gradient">owns the outcome</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-slate-400">
            We don’t just hand over code. We measure success by your uptime, your release speed and your growth.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-ink/60 p-6 backdrop-blur transition hover:border-cyan/40">
                <span className="font-display text-sm font-bold text-cyan">0{i + 1}.</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&q=75&auto=format&fit=crop"
              alt="Data center server racks"
              fill
              sizes="(min-width:1024px) 520px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          </div>

          <div className="absolute inset-x-5 bottom-5 rounded-3xl border border-white/10 bg-ink/80 p-6 backdrop-blur-xl sm:inset-x-8 sm:bottom-8">
            {skills.map((s) => (
              <div key={s.label} className="mb-5 last:mb-0">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-white">{s.label}</span>
                  <span className="text-cyan">{s.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand to-cyan" style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="absolute -top-6 -left-6 hidden rounded-2xl bg-brand p-5 text-white shadow-2xl shadow-brand/40 sm:block">
            <p className="font-display text-4xl font-bold">12+</p>
            <p className="text-sm text-white/80">Years of excellence</p>
          </div>
        </div>
      </div>
    </section>
  );
}
