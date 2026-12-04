import Image from "next/image";

const nodes: [number, number][] = [
  [60, 120], [180, 60], [260, 190], [120, 260], [330, 90], [400, 230], [220, 330],
  [1140, 110], [1260, 60], [1330, 200], [1200, 250], [1380, 320], [1080, 300], [1300, 420],
];
const edges: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [2, 3], [1, 4], [4, 5], [2, 5], [3, 6], [2, 6],
  [7, 8], [8, 9], [7, 10], [9, 10], [10, 11], [9, 11], [10, 12], [12, 13], [11, 13],
];

const brands = ["AWS Partner", "Microsoft Azure", "Google Cloud", "Kubernetes", "Cisco", "VMware", "Salesforce", "Oracle"];

function FlowLines() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="flow" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0" />
          <stop offset="0.5" stopColor="#4d8bff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="node">
          <stop offset="0" stopColor="#7ee8fa" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>

      {Array.from({ length: 9 }).map((_, i) => (
        <path
          key={i}
          d={`M-50 ${620 + i * 14} C 380 ${420 + i * 18}, 760 ${820 - i * 10}, 1500 ${360 + i * 16}`}
          fill="none"
          stroke="url(#flow)"
          strokeWidth={i % 3 === 0 ? 1.6 : 0.8}
          strokeDasharray="40 160"
          className="animate-dash"
          style={{ animationDuration: `${4 + i * 0.6}s`, opacity: 0.35 + (i % 4) * 0.12 }}
        />
      ))}

      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="#22d3ee"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r="14"
            fill="url(#node)"
            className="animate-pulse-soft"
            style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${(i % 5) * 0.5}s` }}
          />
          <circle cx={x} cy={y} r="3.2" fill="#a5f3fc" />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      <Image
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2000&q=75"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(5,11,26,0.35)_0%,rgba(5,11,26,0.92)_70%)]" />
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="-z-10">
        <FlowLines />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-32 pb-16 text-center">
        <div className="animate-rise mb-7 inline-flex items-center gap-2 rounded-full border border-brand-2/30 bg-brand/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px] shadow-cyan" />
          Trusted IT partner for 150+ growing companies
        </div>

        <h1
          className="animate-rise font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-white [text-shadow:0_6px_40px_rgba(0,0,0,0.6)] sm:text-7xl lg:text-[5.6rem]"
          style={{ animationDelay: "0.1s" }}
        >
          Next-Gen IT &amp;
          <br />
          <span className="text-gradient">Cloud Solutions</span>
        </h1>

       
        <div className="pointer-events-none absolute left-[6%] top-[38%] hidden animate-float rounded-2xl border border-white/10 bg-ink-2/70 p-4 text-left backdrop-blur-xl xl:block">
          <p className="text-xs text-slate-400">System uptime</p>
          <p className="font-display text-2xl font-bold text-white">99.99%</p>
          <div className="mt-2 flex h-8 items-end gap-1">
            {[40, 65, 50, 80, 70, 95, 85].map((h, i) => (
              <span key={i} className="w-2 rounded-sm bg-gradient-to-t from-brand to-cyan" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div
          className="pointer-events-none absolute right-[6%] top-[56%] hidden animate-float rounded-2xl border border-white/10 bg-ink-2/70 p-4 text-left backdrop-blur-xl xl:block"
          style={{ animationDelay: "1.5s" }}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9a4 4 0 0 1-.5 9H7Z" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Deployment live</p>
              <p className="text-xs text-slate-400">eu-west · 42ms latency</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-white/5 bg-ink/70 py-6 backdrop-blur">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-16 pr-16">
            {[...brands, ...brands].map((b, i) => (
              <span key={i} className="whitespace-nowrap font-display text-lg font-semibold text-slate-500">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
