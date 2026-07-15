import Image from "next/image";
import { brand, marqueeWords } from "@/data/content";

export default function Hero() {
  const marquee = [...marqueeWords, ...marqueeWords, ...marqueeWords];
  return (
    <section id="home" className="pt-[66px]">
      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] border-b-2 border-[#0a0a0a]">
        <div className="flex flex-col justify-center px-4 sm:px-8 lg:px-14 py-9 sm:py-14 lg:py-20 border-b-2 md:border-b-0 md:border-r-2 border-[#0a0a0a]">
          <div className="animate-rise [animation-delay:.1s] font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase text-[#ff3b1f] mb-5">
            {brand.eyebrow}
          </div>
          <h1 className="animate-rise [animation-delay:.2s] font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.86] tracking-tight text-[clamp(46px,8.5vw,132px)]">
            {brand.heroLines[0]}
            <br />
            {brand.heroLines[1]}
            <br />
            <span className="text-[#ff3b1f]">{brand.heroLines[2]}</span>
          </h1>
          <p className="animate-rise [animation-delay:.35s] mt-6 max-w-[420px] text-[clamp(15px,1.4vw,18px)] leading-relaxed text-[#333]">
            {brand.heroSub}
          </p>
          <div className="animate-rise [animation-delay:.5s] mt-8 flex flex-wrap">
            <a
              href="#menu"
              className="font-[family-name:var(--font-space-mono)] font-bold px-7 py-4 bg-[#0a0a0a] text-white text-xs tracking-wide uppercase transition-colors hover:bg-[#ff3b1f]"
            >
              See the menu →
            </a>
            <a
              href="#contact"
              className="font-[family-name:var(--font-space-mono)] font-bold px-7 py-4 border-2 border-l-0 border-[#0a0a0a] text-xs tracking-wide uppercase transition-colors hover:bg-[#0a0a0a] hover:text-white"
            >
              Find us
            </a>
          </div>
        </div>
        <div className="relative min-h-[340px] sm:min-h-[50vh] lg:min-h-[620px] overflow-hidden">
          <Image
            src="/images/counter-hero.jpg"
            alt="Counter coffee bar"
            fill
            priority
            className="object-cover grayscale contrast-[1.08] animate-kb"
          />
        </div>
      </div>
      <div className="overflow-hidden whitespace-nowrap bg-[#ff3b1f] text-white border-b-2 border-[#0a0a0a] py-2.5">
        <div className="inline-block animate-mar font-[family-name:var(--font-archivo)] font-extrabold text-base tracking-wide uppercase">
          {marquee.map((w, i) => (
            <span key={i} className="px-5">
              {w}
              <span className="ml-5">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
