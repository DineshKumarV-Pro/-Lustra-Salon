import { Instagram, Facebook, Phone, MessageCircle, MapPin } from "lucide-react";
import { LUSTRA, waLink } from "@/lib/lustra";

export function Footer() {
  return (
    <footer className="relative bg-[#0c0a13] text-white/85">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-foreground font-display text-lg leading-none">
                L
              </span>
              <span className="font-display text-2xl">
                Lustra <span className="text-gradient-gold">Salon</span>
              </span>
            </div>
            <p className="mt-5 max-w-md text-white/65 leading-relaxed">
              A premium beauty studio in Velachery, Chennai — where certified
              stylists, world-class products and a calm, refined space come
              together for a beauty experience worth returning to.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={LUSTRA.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10 transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={LUSTRA.facebook}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10 transition"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={waLink("Hi Lustra Salon!")}
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10 transition"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-lg text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {[
                ["#services", "Services"],
                ["#about", "About"],
                ["#pricing", "Pricing"],
                ["#gallery", "Gallery"],
                ["#testimonials", "Reviews"],
                ["#booking", "Book Now"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-display text-lg text-white">Contact</h4>
            <ul className="mt-4 space-y-3.5 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--gold)]" />
                <span>{LUSTRA.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--gold)]" />
                <a href={LUSTRA.phoneHref} className="hover:text-white">
                  {LUSTRA.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--gold)]" />
                <a
                  href={waLink("Hi Lustra Salon!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp · {LUSTRA.phoneDisplay}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/50">{LUSTRA.hours}</p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/50">
          <p>© {new Date().getFullYear()} Lustra Salon. All rights reserved.</p>
          <p className="tracking-wide">
            Designed &amp; Developed by{" "}
            <span className="text-white/75">Dinesh Kumar V.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
