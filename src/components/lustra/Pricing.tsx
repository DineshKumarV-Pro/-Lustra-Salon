import { Check, Crown } from "lucide-react";
import { Reveal } from "./Reveal";
import { waLink } from "@/lib/lustra";

const tiers = [
  {
    name: "Basic Glow",
    price: "₹299",
    blurb: "Quick refresh for a polished, put-together look.",
    features: [
      "Signature haircut",
      "Wash & blow-dry styling",
      "Scalp consultation",
      "Complimentary beverage",
    ],
    cta: "Book Basic Glow",
    featured: false,
  },
  {
    name: "Signature Look",
    price: "₹599",
    blurb: "Our most-booked ritual — hair, beard and skin in one elevated sitting.",
    features: [
      "Premium haircut & styling",
      "Beard grooming or eyebrow shaping",
      "Express facial treatment",
      "Head & shoulder massage",
      "Priority appointment slot",
    ],
    cta: "Book Signature Look",
    featured: true,
  },
  {
    name: "Luxury Transformation",
    price: "₹999",
    blurb: "A complete makeover — for events, weddings or simply because.",
    features: [
      "Full makeover & styling consult",
      "Premium spa therapy session",
      "Bridal/event makeup option",
      "Hair treatment of choice",
      "Priority stylist of your choice",
    ],
    cta: "Book Luxury Transformation",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Pricing
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Transparent packages, <br />
              <span className="italic text-gradient-luxe">luxury results</span>.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Starting prices below — final pricing is confirmed during consultation, with no
              hidden surprises and no pressure to upgrade.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="h-full">
              <div
                className={`relative h-full flex flex-col rounded-3xl p-8 sm:p-9 border transition-all duration-500 ${
                  t.featured
                    ? "bg-foreground text-background border-transparent shadow-elegant md:-translate-y-3 ring-1 ring-[color:var(--gold)]"
                    : "bg-card border-border shadow-soft hover:-translate-y-1 hover:shadow-elegant"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--gold)] text-foreground px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold shadow-gold">
                    <Crown className="h-3.5 w-3.5" /> Most Popular
                  </span>
                )}
                <div>
                  <h3 className="font-display text-2xl">{t.name}</h3>
                  <p
                    className={`mt-2 text-sm ${
                      t.featured ? "text-background/70" : "text-muted-foreground"
                    }`}
                  >
                    {t.blurb}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl">{t.price}</span>
                  <span
                    className={`text-sm ${
                      t.featured ? "text-background/60" : "text-muted-foreground"
                    }`}
                  >
                    /onwards
                  </span>
                </div>

                <ul className="mt-7 space-y-3.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          t.featured
                            ? "bg-[color:var(--gold)] text-foreground"
                            : "bg-foreground text-background"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className={t.featured ? "text-background/90" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(`Hi Lustra Salon, I'd like to book the ${t.name} package (${t.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                    t.featured
                      ? "bg-[color:var(--gold)] text-foreground hover:brightness-110"
                      : "bg-foreground text-background hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  {t.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Custom bridal & group packages available on request — message us on WhatsApp for a quote.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
