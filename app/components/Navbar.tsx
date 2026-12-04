"use client";

import { useEffect, useState } from "react";
import { Logo } from "./ui";
import { site } from "@/data";

// The section id each menu item scrolls to, taken from its "#id" href.
const links = site.header.navItems.map((n) => ({ key: n.id, id: n.href.replace(/^#/, ""), label: n.label }));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-white/5 bg-ink/85 py-3 backdrop-blur-xl" : "py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-6 xl:flex 2xl:gap-8">
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={`#${l.id}`}
                className={`relative whitespace-nowrap text-[15px] transition-colors hover:text-white ${
                  active === l.id ? "text-brand-2" : "text-slate-300"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-brand-2 transition-all duration-300 ${
                    active === l.id ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

       

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 xl:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="relative block h-3.5 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      <div className={`overflow-hidden transition-[max-height] duration-300 xl:hidden ${open ? "max-h-[32rem]" : "max-h-0"}`}>
        <ul className="mx-5 mt-3 flex flex-col gap-1 pb-4">
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 ${active === l.id ? "bg-brand/15 text-brand-2" : "text-slate-300"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
