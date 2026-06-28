import { Award, Sparkles, Users, HeartHandshake } from "lucide-react";
import aboutImg from "@/assets/lustra/about.jpg";
import { Reveal } from "./Reveal";

const stats = [
  { v: "10+", l: "Years of Excellence" },
  { v: "50+", l: "Expert Stylists" },
  { v: "10,000+", l: "Clients Served" },
  { v: "4.9★", l: "Avg. Customer Rating" },
];

const pillars = [
  {
    icon: Award,
    title: "Certified Master Stylists",
    desc: "L'Oréal & Schwarzkopf trained professionals with global salon experience.",
  },
  {
    icon: Sparkles,
    title: "Luxury Hygiene Standards",
    desc: "Single-use tools, sanitised stations and a calm, immaculate environment.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Consultations",
    desc: "Every visit begins with a quiet conversation — never a rushed assembly line.",
  },
  {
    icon: Users,
    title: "Trusted by Chennai",
    desc: "From students to brides to executives, Lustra is a return-every-month ritual.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <img
                src={aboutImg}
                alt="Inside Lustra Salon"
                width={1280}
                height={1280}
                loading="lazy"
                className="w-full aspect-square object-cover rounded-[2rem] shadow-elegant"
              />
              <div className="absolute -bottom-8 -right-4 sm:-right-8 rounded-3xl glass-card shadow-soft px-6 py-5 max-w-[260px]">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Est. 2014
                </p>
                <p className="mt-2 font-display text-2xl leading-tight">
                  A decade of <span className="italic text-gradient-gold">beauty crafted</span> with care.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                About Lustra
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
                A premium beauty <br />
                experience, designed <span className="italic text-gradient-luxe">for you</span>.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed max-w-xl">
                Lustra Salon began with a simple belief — that beauty care should
                feel calm, considered and entirely yours. A decade and 10,000+
                clients later, we remain Chennai's go-to studio for guests who
                care about the details, from the products on the shelf to the
                hands on their hair.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.l} delay={i * 80}>
                  <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <div className="font-display text-3xl sm:text-4xl text-gradient-gold">
                      {s.v}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="flex gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-foreground text-background">
                      <p.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg">{p.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
