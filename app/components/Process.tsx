import { SectionLabel } from "./ui";

const steps = [
  { title: "Discover", text: "Workshops to map your goals, users, systems and constraints." },
  { title: "Design", text: "Architecture, UX prototypes and a clear roadmap with fixed milestones." },
  { title: "Build", text: "Agile sprints with weekly demos, automated tests and security reviews." },
  { title: "Launch & Scale", text: "Zero-downtime release, monitoring and continuous improvement." },
];

export default function Process() {
  return (
    <section className="bg-ink py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            From idea to impact in <span className="text-gradient">four steps</span>
          </h2>
        </div>

        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute top-8 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent md:block" />
          {steps.map((s, i) => (
            <div key={s.title} className="relative text-center">
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-brand/40 bg-ink-2 font-display text-xl font-bold text-white shadow-[0_0_40px_-8px] shadow-brand">
                {i + 1}
                <span className="absolute inset-[-6px] rounded-full border border-dashed border-cyan/30 animate-spin-slow" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
