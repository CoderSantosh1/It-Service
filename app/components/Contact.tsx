"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Phone,
  Mail,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { SectionLabel } from "./ui";
import { site } from "@/data";

const data = site.contact;
const form = data.form;

const icons: Record<string, LucideIcon> = { Phone, Mail, MapPin };

const fieldCls =
  "w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3.5 text-white placeholder:text-slate-500 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink-2 py-24 lg:py-32"
    >
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-brand/15 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">

        {/* Contact Information */}
        <div>
          <SectionLabel>{data.badge}</SectionLabel>

          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            {data.titlePrefix}{" "}
            <span className="text-gradient">{data.titleHighlight}</span>
          </h2>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
            {data.description}
          </p>

          <ul className="mt-12 space-y-7">
            {data.info.map(({ id, icon, label, value, href }) => {
              const Icon = icons[icon] ?? Phone;
              return (
              <li
                key={id}
                className="flex items-center gap-5"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand-2 transition-all duration-300 hover:border-brand/50 hover:bg-brand/20">
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Text */}
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-medium tracking-wide text-slate-500">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="break-words font-semibold text-white transition hover:text-brand-2">
                      {value}
                    </a>
                  ) : (
                    <p className="break-words font-semibold text-white">{value}</p>
                  )}
                </div>
              </li>
              );
            })}
          </ul>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={onSubmit}
          className="rounded-[2rem] border border-white/10 bg-ink-3/60 p-7 backdrop-blur-xl sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {form.nameLabel}
              </span>
              <input
                required
                name="name"
                className={fieldCls}
                placeholder={form.namePlaceholder}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {form.emailLabel}
              </span>
              <input
                required
                type="email"
                name="email"
                className={fieldCls}
                placeholder={form.emailPlaceholder}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {form.companyLabel}
              </span>
              <input
                name="company"
                className={fieldCls}
                placeholder={form.companyPlaceholder}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">
                {form.serviceLabel}
              </span>
              <select
                name="service"
                defaultValue=""
                className={fieldCls}
              >
                <option value="" disabled>
                  {form.servicePlaceholder}
                </option>
                {form.serviceOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm text-slate-300">
                {form.messageLabel}
              </span>
              <textarea
                required
                name="message"
                rows={5}
                className={fieldCls}
                placeholder={form.messagePlaceholder}
              />
            </label>
          </div>

          <button
            type="submit"
            className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 font-semibold text-white shadow-xl shadow-brand/30 transition hover:bg-brand-2 sm:w-auto"
          >
            {form.submitLabel}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

          {sent && (
            <p
              className="mt-5 flex items-center gap-2 text-sm text-emerald-300"
              role="status"
            >
              <Check size={18} />
              {form.successMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
