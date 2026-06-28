import { MapPin, Clock, Phone, MessageCircle, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { LUSTRA, waLink } from "@/lib/lustra";

export function LocationContact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Visit Us
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Find us in <span className="italic text-gradient-luxe">Velachery</span>.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-soft aspect-[4/3] lg:aspect-auto lg:h-[520px]">
              <iframe
                title="Lustra Salon location"
                src={LUSTRA.mapsEmbed}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-card border border-border shadow-soft p-7 sm:p-9 flex flex-col">
              <h3 className="font-display text-2xl">Lustra Salon — Velachery</h3>
              <p className="mt-2 text-muted-foreground">
                A calm, premium space in the heart of South Chennai. Walk-ins welcome, appointments recommended.
              </p>

              <div className="mt-7 space-y-5">
                <Row icon={MapPin} label="Address">
                  {LUSTRA.address}
                  <a
                    href={LUSTRA.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-1 text-sm text-primary hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </Row>
                <Row icon={Clock} label="Opening hours">
                  {LUSTRA.hours}
                </Row>
                <Row icon={Phone} label="Call us">
                  <a href={LUSTRA.phoneHref} className="hover:text-primary transition-colors">
                    {LUSTRA.phoneDisplay}
                  </a>
                </Row>
                <Row icon={Mail} label="Email">
                  <a href={`mailto:${LUSTRA.email}`} className="hover:text-primary transition-colors">
                    {LUSTRA.email}
                  </a>
                </Row>
              </div>

              <a
                href={waLink("Hi Lustra Salon, I'd like to book an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3.5 text-sm font-semibold hover:brightness-110 transition"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-background">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 text-foreground/90">{children}</div>
      </div>
    </div>
  );
}
