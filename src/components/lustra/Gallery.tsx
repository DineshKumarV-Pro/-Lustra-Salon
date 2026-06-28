import { useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "./Reveal";
import g1 from "@/assets/lustra/gallery-1.jpg";
import g2 from "@/assets/lustra/gallery-2.jpg";
import g3 from "@/assets/lustra/gallery-3.jpg";
import g4 from "@/assets/lustra/gallery-4.jpg";
import g5 from "@/assets/lustra/gallery-5.jpg";
import g6 from "@/assets/lustra/gallery-6.jpg";
import g7 from "@/assets/lustra/gallery-7.jpg";
import g8 from "@/assets/lustra/gallery-8.jpg";

const items = [
  { src: g1, alt: "Bridal makeup", span: "row-span-2" },
  { src: g7, alt: "Salon lounge", span: "" },
  { src: g2, alt: "Hair styling result", span: "" },
  { src: g5, alt: "Hair colour transformation", span: "row-span-2" },
  { src: g3, alt: "Reception detail", span: "" },
  { src: g4, alt: "Spa room", span: "row-span-2" },
  { src: g6, alt: "Men's grooming", span: "" },
  { src: g8, alt: "Bridal portrait", span: "" },
];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Gallery
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
                A look inside <span className="italic text-gradient-luxe">Lustra</span>.
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Real results from real clients — and a peek at the space where it all happens.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-4">
            {items.map((it) => (
              <button
                key={it.src}
                type="button"
                onClick={() => setOpen(it.src)}
                className={`group relative overflow-hidden rounded-2xl shadow-soft ${it.span}`}
              >
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white border border-white/20"
            onClick={() => setOpen(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={open}
            alt="Enlarged"
            className="max-h-[88vh] max-w-[95vw] object-contain rounded-2xl shadow-elegant"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
