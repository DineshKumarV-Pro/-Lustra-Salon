import { Star, ShieldCheck, Crown, Phone, MessageCircle, Sparkles } from "lucide-react";
import heroImg from "@/assets/lustra/hero.jpg";
import { LUSTRA, waLink } from "@/lib/lustra";

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Lustra Salon luxury interior"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 [background:var(--gradient-dark-overlay)]" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 sm:px-8 lg:px-12 pb-16 pt-32 sm:pt-40">
        <div className="max-w-3xl text-white">
          <div className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-1.5 text-xs sm:text-sm uppercase tracking-[0.18em] text-white/90">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--gold)]" />
            Chennai's Award-Winning Beauty Studio
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] tracking-tight">
            Where Beauty <br className="hidden sm:block" />
            Meets <span className="italic text-gradient-gold">Elegance</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-white/85">
            Trusted by hundreds of clients across Chennai for premium hair, skin
            and grooming care — delivered in a refined, hygienic studio designed
            for the way you live.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-6 py-3.5 text-sm font-semibold shadow-soft hover:bg-[color:var(--gold)] hover:text-foreground transition-colors"
            >
              Book Appointment
            </a>
            <a
              href={waLink("Hi Lustra Salon, I'd like to book an appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3.5 text-sm font-semibold hover:brightness-110 transition"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Booking
            </a>
            <a
              href={LUSTRA.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            <li className="flex items-center gap-3 rounded-2xl glass-dark px-4 py-3">
              <Star className="h-5 w-5 text-[color:var(--gold)] fill-current" />
              <span className="text-sm text-white/90">5-Star Rated Salon</span>
            </li>
            <li className="flex items-center gap-3 rounded-2xl glass-dark px-4 py-3">
              <ShieldCheck className="h-5 w-5 text-[color:var(--gold)]" />
              <span className="text-sm text-white/90">Certified Stylists</span>
            </li>
            <li className="flex items-center gap-3 rounded-2xl glass-dark px-4 py-3">
              <Crown className="h-5 w-5 text-[color:var(--gold)]" />
              <span className="text-sm text-white/90">10,000+ Happy Clients</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
