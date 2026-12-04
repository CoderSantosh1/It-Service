import { ArrowIcon } from "./ui";

export default function CtaBanner() {
  return (
    <section className="bg-ink px-5 pb-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-[#2552d9] to-navy px-8 py-16 text-center sm:px-16">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-3xl leading-tight font-bold text-white sm:text-5xl">
            Ready to modernise your IT? Get a free 30-minute strategy call.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/80">No sales pitch — just a practical roadmap from a senior architect.</p>
          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-2xl"
          >
            Book a Free Call <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
