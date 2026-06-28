import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { LUSTRA, waLink } from "@/lib/lustra";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 transition-all duration-500 ${
          scrolled
            ? "rounded-full glass-card shadow-soft mt-2 mx-3 sm:mx-6 py-2.5"
            : "py-3"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background font-display text-lg leading-none">
            L
          </span>
          <span className="font-display text-xl tracking-wide">
            Lustra <span className="text-gradient-gold">Salon</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-foreground/80 hover:text-foreground transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LUSTRA.phoneHref}
            aria-label="Call Lustra Salon"
            className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-secondary transition-colors"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={waLink("Hi Lustra Salon, I'd like to book an appointment.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-border bg-card"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mx-3 mt-2 rounded-3xl glass-card shadow-soft p-4">
          <nav className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 border-b border-border/60 last:border-0 text-foreground/90"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={LUSTRA.phoneHref}
                className="rounded-full border border-border py-2.5 text-center text-sm"
              >
                Call
              </a>
              <a
                href={waLink("Hi Lustra Salon, I'd like to book an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-foreground text-background py-2.5 text-center text-sm"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
