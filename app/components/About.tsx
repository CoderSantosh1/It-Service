import Image from "next/image";
import Counter from "./Counter";
import { ArrowIcon, CheckIcon, SectionLabel } from "./ui";
import { site, type Cta } from "@/data";

function HireBadge({ label, href }: Cta) {
  const ring = `${label} • `.repeat(3);
  return (
    <a
      href={href}
      className="group absolute top-1/2 left-1/2 z-20 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-mist p-2 sm:h-36 sm:w-36"
      aria-label={label}
    >
      <span className="relative grid h-full w-full place-items-center rounded-full bg-brand shadow-xl shadow-brand/40">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
          <defs>
            <path id="circle" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
          </defs>
          <text className="fill-white font-display text-[10.5px] font-semibold tracking-[0.28em] uppercase">
            <textPath href="#circle">{ring}</textPath>
          </text>
        </svg>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white transition-transform duration-300 group-hover:rotate-[-45deg]">
          <ArrowIcon className="h-5 w-5" />
        </span>
      </span>
    </a>
  );
}

export default function About() {
  const data = site.about;
  const [img1, img2, img3, img4] = data.images;

  return (
    <section id="about" className="relative overflow-hidden bg-mist py-24 text-slate-900 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Collage */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -top-6 -left-6 h-[58%] w-[66%] rounded-[3rem_1rem_1rem_1rem]  sm:-top-8 sm:-left-8" />
          <div className="absolute -right-5 -bottom-5 h-[50%] w-[64%] rounded-[1rem_1rem_3rem_1rem]  sm:-right-7 sm:-bottom-7" />

          <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
            <div className="relative col-span-7 aspect-[5/4.4] overflow-hidden rounded-[2.5rem_1rem_1rem_1rem]">
              <Image src={img1.src} alt={img1.alt} fill sizes="(min-width:1024px) 340px, 60vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
            <div className="relative col-span-5 overflow-hidden rounded-[1rem_5rem_1rem_1rem]">
              <Image src={img2.src} alt={img2.alt} fill sizes="(min-width:1024px) 240px, 40vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
            <div className="relative col-span-5 aspect-[4/4.4] overflow-hidden rounded-[1rem_1rem_1rem_5rem]">
              <Image src={img3.src} alt={img3.alt} fill sizes="(min-width:1024px) 240px, 40vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
            <div className="relative col-span-7 overflow-hidden rounded-[1rem_1rem_2.5rem_1rem]">
              <Image src={img4.src} alt={img4.alt} fill sizes="(min-width:1024px) 340px, 60vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
          </div>

          <HireBadge {...data.hireBadge} />
        </div>

        {/* Copy */}
        <div>
          <SectionLabel light>{data.badge}</SectionLabel>
          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-navy sm:text-5xl">
            {data.titlePrefix} <span className="text-brand">{data.titleHighlight}</span>
            <br />
            <span className="text-brand">{data.titleSecondLine}</span>
          </h2>
         

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.checklist.map((t) => (
              <li key={t} className="flex items-center gap-3 text-slate-700">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand/10 text-brand">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-3 gap-6 border-y border-slate-200 py-8">
            {data.stats.map((s) => (
              <div key={s.id}>
                <p className="font-display text-3xl font-bold text-navy sm:text-4xl xl:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-slate-500 sm:text-base">{s.label}</p>
              </div>
            ))}
          </div>

         
        </div>
      </div>
    </section>
  );
}
