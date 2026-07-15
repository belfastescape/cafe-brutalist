"use client";

import { useState, FormEvent } from "react";
import { hours, location, contact } from "@/data/content";

export default function HoursContact() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="hours-contact">
      <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr]">
        <div
          id="hours"
          className="px-5 sm:px-8 lg:px-13 py-12 sm:py-16 lg:py-24 border-b-2 md:border-b-0 md:border-r-2 border-[#0a0a0a]"
        >
          <div className="font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase text-[#ff3b1f] mb-6">
            // Opening hours
          </div>
          <div className="flex flex-col">
            {hours.map((row) => (
              <div
                key={row.day}
                className="flex justify-between gap-4 py-4 border-b border-[#0a0a0a]/15 font-[family-name:var(--font-space-mono)] text-sm"
              >
                <span className="uppercase">{row.day}</span>
                <span className="text-[#555]">{row.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 font-[family-name:var(--font-space-mono)] text-[13px] leading-relaxed text-[#333] uppercase">
            <div className="font-bold text-[#0a0a0a]">{location.heading}</div>
            <div className="mt-2">
              {location.lines.map((l, i) => (
                <span key={i}>
                  {l}
                  {i < location.lines.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div id="contact" className="px-5 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-24">
          <div className="font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase text-[#ff3b1f] mb-5">
            {contact.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.92] tracking-tight text-[clamp(28px,4vw,54px)]">
            {contact.heading[0]}
            <br />
            {contact.heading[1]}
          </h2>
          {sent ? (
            <div className="mt-7 p-6 bg-[#ff3b1f] text-white font-[family-name:var(--font-archivo)] font-extrabold text-xl uppercase">
              {contact.thanks}
            </div>
          ) : (
            <form onSubmit={submit} className="mt-7 flex flex-col max-w-[540px] border-2 border-[#0a0a0a]">
              <div className="grid grid-cols-2">
                <input
                  required
                  placeholder="NAME"
                  className="px-4 py-4 bg-white border-0 border-r-2 border-b-2 border-[#0a0a0a] font-[family-name:var(--font-space-mono)] text-[13px] uppercase text-[#0a0a0a] outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="EMAIL"
                  className="px-4 py-4 bg-white border-0 border-b-2 border-[#0a0a0a] font-[family-name:var(--font-space-mono)] text-[13px] uppercase text-[#0a0a0a] outline-none"
                />
              </div>
              <textarea
                rows={4}
                placeholder="MESSAGE"
                className="px-4 py-4 bg-white border-0 border-b-2 border-[#0a0a0a] font-[family-name:var(--font-space-mono)] text-[13px] uppercase text-[#0a0a0a] outline-none resize-y"
              />
              <button
                type="submit"
                className="px-4 py-4 bg-[#0a0a0a] text-white font-[family-name:var(--font-space-mono)] font-bold text-[13px] tracking-wide uppercase cursor-pointer transition-colors hover:bg-[#ff3b1f]"
              >
                Send message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
