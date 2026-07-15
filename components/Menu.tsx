import Image from "next/image";
import { menu } from "@/data/content";

export default function Menu() {
  return (
    <section id="menu" className="bg-[#0a0a0a] text-white border-b-2 border-[#0a0a0a]">
      <div className="px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-[90px]">
        <div className="flex justify-between items-end flex-wrap gap-4 mb-9 sm:mb-14">
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.85] tracking-tight text-[clamp(40px,7vw,104px)]">
            Sample
            <br />
            <span className="text-[#ff3b1f]">Menu</span>
          </h2>
          <div className="font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase text-white/55 max-w-[280px] text-right">
            A taste of what&apos;s on. Updated seasonally — this is not the full list.
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {menu.map((item) => (
            <div key={item.no} className="flex flex-col border-2 border-white">
              <div className="relative aspect-square border-b-2 border-white bg-[#161616]">
                <Image src={item.img} alt={item.name} fill className="object-cover" />
              </div>
              <div className="px-4 py-4">
                <div className="flex justify-between items-baseline gap-2.5">
                  <div className="font-[family-name:var(--font-space-mono)] text-xs text-[#ff3b1f]">
                    {item.no}
                  </div>
                  <div className="font-[family-name:var(--font-space-mono)] font-bold text-lg">
                    {item.price}
                  </div>
                </div>
                <div className="font-[family-name:var(--font-archivo)] font-extrabold text-xl uppercase tracking-tight mt-2">
                  {item.name}
                </div>
                <div className="mt-1.5 text-[13.5px] leading-relaxed text-white/55">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
