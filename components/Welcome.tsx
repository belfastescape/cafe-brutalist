import Image from "next/image";
import { welcome } from "@/data/content";

export default function Welcome() {
  return (
    <section id="welcome" className="border-b-2 border-[#0a0a0a]">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[320px] sm:min-h-[360px] md:min-h-[560px] border-b-2 md:border-b-0 md:border-r-2 border-[#0a0a0a]">
          <Image
            src={welcome.image}
            alt="Inside the cafe"
            fill
            className="object-cover grayscale contrast-[1.06]"
          />
        </div>
        <div className="flex flex-col justify-center px-5 sm:px-8 lg:px-16 py-10 sm:py-16 lg:py-24">
          <div className="font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase text-[#ff3b1f] mb-5">
            {welcome.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.94] tracking-tight text-[clamp(30px,4.2vw,58px)]">
            {welcome.heading[0]}
            <br />
            {welcome.heading[1]}
          </h2>
          {welcome.paragraphs.map((p, i) => (
            <p key={i} className="mt-6 text-[17px] leading-[1.7] text-[#333] max-w-[480px]">
              {p}
            </p>
          ))}
          <div className="mt-7 font-[family-name:var(--font-space-mono)] font-bold text-[15px]">
            {welcome.signature}
          </div>
        </div>
      </div>
    </section>
  );
}
