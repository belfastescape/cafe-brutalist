import Image from "next/image";
import { gallery } from "@/data/content";

export default function Gallery() {
  return (
    <section id="gallery" className="border-b-2 border-[#0a0a0a]">
      <div className="px-4 sm:px-8 lg:px-14 pt-12 sm:pt-16 lg:pt-[90px] pb-8 sm:pb-10 lg:pb-12">
        <div className="flex justify-between items-end flex-wrap gap-4">
          <h2 className="font-[family-name:var(--font-archivo)] font-black uppercase leading-[0.88] tracking-tight text-[clamp(32px,5.5vw,80px)]">
            {gallery.heading[0]}
            <br />
            {gallery.heading[1]}
          </h2>
          <p className="font-[family-name:var(--font-space-mono)] text-xs tracking-wide uppercase text-[#555] max-w-[300px]">
            {gallery.caption}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 border-t-2 border-[#0a0a0a]">
        {gallery.images.map((img, i) => (
          <div
            key={i}
            className={`relative aspect-square sm:aspect-auto ${
              img.span === 2 ? "col-span-2 aspect-[2/1]" : "aspect-square"
            } ${i < gallery.images.length - 1 ? "border-r-2 border-[#0a0a0a]" : ""}`}
          >
            <Image src={img.src} alt="Neighbourhood" fill className="object-cover grayscale contrast-[1.06]" />
          </div>
        ))}
      </div>
    </section>
  );
}
