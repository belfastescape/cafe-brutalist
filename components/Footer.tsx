import { brand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white px-4 sm:px-8 lg:px-14 py-10 sm:py-14 lg:py-18 border-t-2 border-[#0a0a0a]">
      <div className="flex justify-between items-end flex-wrap gap-6">
        <div className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.82] tracking-tight text-[clamp(44px,9vw,120px)]">
          {brand.name}
          <span className="text-[#ff3b1f]">{brand.suffix}</span>
        </div>
        <div className="flex flex-col gap-1.5 font-[family-name:var(--font-space-mono)] text-xs uppercase text-white/60 text-right">
          <a href={brand.instagram} target="_blank" rel="noopener" className="opacity-85">
            Instagram ↗
          </a>
          <a href={`mailto:${brand.email}`} className="opacity-85">
            {brand.email}
          </a>
          <span className="mt-2 opacity-50">© 2026 · Coffee Bar</span>
        </div>
      </div>
    </footer>
  );
}
