import { SectionLabel } from "./ui";
import ServiceCards from "./ServiceCards";
import { site } from "@/data";

export default function Services() {
  const data = site.services;

  return (
    <section id="services" className="relative overflow-hidden bg-ink py-24 lg:py-32">
      <div className="absolute top-0 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ">
          <div className="max-w-2xl">
            <SectionLabel>{data.badge}</SectionLabel>
            <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
              {data.titlePrefix} <span className="text-gradient">{data.titleHighlight}</span>
            </h2>
          </div>
          
        </div>

        <ServiceCards />
      </div>
    </section>
  );
}
