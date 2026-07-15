"use client";

import { useEffect, useState } from "react";
import { brand, navLinks } from "@/data/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const s = document.getElementById(id);
      if (s) obs.observe(s);
    });
    return () => obs.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase transition-opacity transition-colors duration-200 ${
      active === id ? "opacity-100 text-[#ff3b1f]" : "opacity-55"
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-10 h-[66px] bg-white border-b-2 border-[#0a0a0a]">
        <a
          href="#home"
          className="font-[family-name:var(--font-archivo)] font-black text-xl sm:text-[22px] tracking-tight uppercase"
        >
          {brand.name}
          <span className="text-[#ff3b1f]">{brand.suffix}</span>
        </a>
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`font-[family-name:var(--font-space-mono)] font-bold text-xs tracking-wide uppercase px-4 py-2 bg-[#ff3b1f] text-white transition-colors duration-200 hover:bg-[#0a0a0a] ${
              active === "contact" ? "opacity-100" : ""
            }`}
          >
            Visit →
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            className="flex items-center text-[#0a0a0a] opacity-60 hover:opacity-100 transition-opacity"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          className="flex md:hidden items-center justify-center w-10 h-10 border-2 border-[#0a0a0a] bg-white text-[#0a0a0a] text-lg leading-none cursor-pointer"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      <div
        className={`${
          open ? "flex" : "hidden"
        } md:hidden flex-col fixed top-[66px] left-0 right-0 z-40 bg-white border-b-2 border-[#0a0a0a] px-5 pb-4 pt-1`}
      >
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            className="font-[family-name:var(--font-space-mono)] py-3.5 border-b border-[#0a0a0a]/15 text-[13px] tracking-wide uppercase"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="font-[family-name:var(--font-space-mono)] font-bold mt-3.5 px-4 py-3.5 text-center bg-[#ff3b1f] text-white text-[13px] tracking-wide uppercase"
        >
          Visit →
        </a>
      </div>
    </>
  );
}
