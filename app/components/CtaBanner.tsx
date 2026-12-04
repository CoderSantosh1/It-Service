import { ArrowIcon } from "./ui";
import { site } from "@/data";

export default function CtaBanner() {
  const data = site.cta;

  return (
    <section className="bg-ink px-5 pb-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-[#2552d9] to-navy px-8 py-16 text-center sm:px-16">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-3xl leading-tight font-bold text-white sm:text-5xl">
            {data.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/80">{data.description}</p>
          <a
            href={data.button.href}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-2xl"
          >
            {data.button.label} <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
