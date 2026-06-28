import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { waLink } from "@/lib/lustra";
import haircut from "@/assets/lustra/service-haircut.jpg";
import color from "@/assets/lustra/service-color.jpg";
import beard from "@/assets/lustra/service-beard.jpg";
import skin from "@/assets/lustra/service-skin.jpg";
import bridal from "@/assets/lustra/service-bridal.jpg";
import spa from "@/assets/lustra/service-spa.jpg";

const services = [
  {
    title: "Hair Styling & Cutting",
    desc: "Precision cuts and blowouts crafted around your face, your lifestyle, your day.",
    img: haircut,
    tag: "Signature",
  },
  {
    title: "Hair Colour & Highlights",
    desc: "Global colour, balayage and highlights using premium ammonia-free formulas.",
    img: color,
    tag: "Most Loved",
  },
  {
    title: "Beard Grooming & Styling",
    desc: "Sharp line-ups, hot-towel shaves and beard sculpting by certified male groomers.",
    img: beard,
    tag: "For Him",
  },
  {
    title: "Skin & Facial Treatments",
    desc: "Dermatologist-grade facials, hydration therapy and clean-up rituals for visible glow.",
    img: skin,
    tag: "Glow Up",
  },
  {
    title: "Bridal Makeup Packages",
    desc: "Full bridal looks — engagement, mehendi, reception — with HD airbrush finish.",
    img: bridal,
    tag: "Bridal",
  },
  {
    title: "Spa & Relaxation Therapy",
    desc: "Aromatherapy, hot-stone and de-stress massages in our candlelit spa suites.",
    img: spa,
    tag: "Unwind",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Our Services
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
                Crafted rituals for <span className="italic text-gradient-luxe">every you</span>.
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Every service at Lustra is led by certified senior stylists, paired with
              premium global products and a quiet, hygienic environment.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <a
                href={waLink(`Hi Lustra Salon, I'd like to book a ${s.title} appointment.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-3xl bg-card shadow-soft hover:shadow-elegant transition-all duration-500 hover:-translate-y-1 border border-border"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-foreground">
                    {s.tag}
                  </span>
                  <span className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-foreground opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-foreground">
                    Book this service
                    <span className="h-px w-8 bg-foreground transition-all group-hover:w-14 group-hover:bg-[color:var(--gold)]" />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
