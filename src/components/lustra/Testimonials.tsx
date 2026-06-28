import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  {
    name: "Priya R.",
    role: "Bride, Adyar",
    text:
      "Booked Lustra for my engagement and reception — every single detail was perfect. The bridal team is patient, talented and incredibly calming on a stressful day.",
  },
  {
    name: "Karthik S.",
    role: "Software Engineer, Velachery",
    text:
      "Best beard grooming I've ever had in Chennai. The space feels premium without being pretentious, and they actually listen to what you want.",
  },
  {
    name: "Aisha M.",
    role: "Returning client of 4 years",
    text:
      "I've been coming to Lustra since 2021 and have never had a bad experience. Their colour work is in a different league — my friends keep asking who does my hair.",
  },
  {
    name: "Divya N.",
    role: "First-time visit",
    text:
      "Walked in for a haircut, walked out feeling brand new. Spotlessly clean, friendly staff, and surprisingly affordable for the quality.",
  },
  {
    name: "Rahul V.",
    role: "Groom & monthly regular",
    text:
      "Got my groom makeover done here — entire family ended up booking the package. Worth every rupee and then some.",
  },
];

export function Testimonials() {
  // duplicate list for seamless marquee
  const loop = [...reviews, ...reviews];
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Loved by Chennai
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              4.9 stars, <span className="italic text-gradient-luxe">10,000+ stories</span>.
            </h2>
            <div className="mt-5 inline-flex items-center gap-1 text-[color:var(--gold)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                Based on 1,200+ Google reviews
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-background to-transparent" />
          <div className="flex gap-5 marquee w-max">
            {loop.map((r, i) => (
              <article
                key={i}
                className="w-[88vw] sm:w-[420px] shrink-0 rounded-3xl bg-card border border-border shadow-soft p-7"
              >
                <Quote className="h-6 w-6 text-[color:var(--gold)]" />
                <p className="mt-4 text-foreground/90 leading-relaxed">"{r.text}"</p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <div className="font-display text-lg">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.role}</div>
                  </div>
                  <div className="flex gap-0.5 text-[color:var(--gold)]">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
