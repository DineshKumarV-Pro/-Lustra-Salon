import { useState, type FormEvent } from "react";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { LUSTRA, waLink } from "@/lib/lustra";

const SERVICES = [
  "Hair Styling & Cutting",
  "Hair Colour & Highlights",
  "Beard Grooming & Styling",
  "Skin & Facial Treatment",
  "Bridal Makeup Package",
  "Spa & Relaxation Therapy",
  "Other",
];

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES[0],
    time: "",
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const msg =
      `Hi Lustra Salon, I'd like to book an appointment.\n\n` +
      `Name: ${form.name || "—"}\n` +
      `Phone: ${form.phone || "—"}\n` +
      `Service: ${form.service}\n` +
      `Preferred time: ${form.time || "—"}`;
    window.open(waLink(msg), "_blank", "noopener");
  }

  return (
    <section id="booking" className="relative py-24 sm:py-32 bg-foreground text-background overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18] [background:var(--gradient-luxe)]"
      />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[color:var(--primary)] blur-3xl opacity-30" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[color:var(--gold)] blur-3xl opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-background/70">
              Book Your Visit
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Book your <span className="italic text-gradient-gold">transformation</span> today.
            </h2>
            <p className="mt-5 max-w-lg text-background/75 leading-relaxed">
              Join hundreds of clients across Chennai who trust Lustra for premium beauty care.
              Reach us instantly on WhatsApp, by phone, or send the form — we usually respond within minutes.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-md">
              <a
                href={waLink("Hi Lustra Salon, I'd like to book an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3.5 text-sm font-semibold hover:brightness-110 transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <a
                href={LUSTRA.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 text-sm font-semibold hover:bg-[color:var(--gold)] transition"
              >
                <Phone className="h-4 w-4" /> Call {LUSTRA.phoneDisplay}
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { v: "< 5 min", l: "Avg. response" },
                { v: "7 days", l: "Open every week" },
                { v: "9 – 9", l: "Daily hours" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl glass-dark p-4">
                  <div className="font-display text-xl text-gradient-gold">{s.v}</div>
                  <div className="text-[11px] text-background/70 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl bg-background text-foreground p-7 sm:p-9 shadow-elegant"
            >
              <h3 className="font-display text-2xl">Request an appointment</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Sends your details straight to our WhatsApp.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Your name">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    type="text"
                    placeholder="Priya Ramesh"
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </Field>
                <Field label="Phone number">
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    type="tel"
                    placeholder="+91 9XXXX XXXXX"
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </Field>
                <Field label="Service required">
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  >
                    {SERVICES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Preferred date & time">
                  <input
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    type="text"
                    placeholder="e.g. Saturday 4 PM"
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground text-background px-6 py-4 text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Confirm on WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                By submitting, you'll be redirected to WhatsApp to complete the booking.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
