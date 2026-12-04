
import { Logo } from "./ui";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const cols = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Case Studies", "Blog"],
  },
  {
    title: "Services",
    links: [
      "Cloud Infrastructure",
      "Custom Software",
      "Cybersecurity",
      "Managed IT",
    ],
  },
  {
    title: "Support",
    links: ["Help Center", "Status", "Privacy Policy", "Terms of Service"],
  },
];

const socials = [
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "#" },
  { name: "X", Icon: FaXTwitter, href: "#" },
  { name: "Instagram", Icon: FaInstagram, href: "#" },
  { name: "Facebook", Icon: FaFacebookF, href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink pt-16 pb-8 lg:pt-20 lg:pb-10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Footer Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">

          {/* Logo & Description */}
          <div className="col-span-2 lg:col-span-1">
            <Logo />

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70 sm:text-base">
              Next-gen IT &amp; cloud solutions for businesses that refuse to
              stand still.
            </p>
          </div>

          {/* Footer Links */}
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-display text-base font-semibold text-white">
                {c.title}
              </h3>

              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="inline-block text-sm text-white/60 transition-colors duration-300 hover:translate-x-1 hover:text-brand-2 sm:text-base"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/5 pt-7 sm:mt-16 sm:flex-row sm:items-center sm:gap-4 sm:pt-8">

          {/* Copyright */}
          <p className="text-xs leading-6 text-white/60 sm:text-sm">
            © 2026 Nexus IT Solutions. All rights reserved. Powered By{" "}
            <a
              href="https://lestow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white transition hover:text-brand-2 hover:underline"
            >
              Lestow.
            </a>
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socials.map(({ name, Icon, href }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-white"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
