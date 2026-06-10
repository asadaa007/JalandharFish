import { Fish, HandPlatter, Heart, Sparkles, Users } from "lucide-react";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const points = [
  {
    icon: Sparkles,
    title: "Traditional Preparation",
    text: "Time-tested techniques and recipes passed down through generations.",
  },
  {
    icon: Fish,
    title: "Fresh Ingredients",
    text: "Fresh fish sourced daily and fried to order, never in advance.",
  },
  {
    icon: Heart,
    title: "Loyal Customers",
    text: "A community of regulars who've made us part of their routine.",
  },
];

export default function Story() {
  return (
    <section id="story" className="section-pad surface-cream overflow-hidden">
      <span className="glow-orb left-[-10%] top-[20%] h-72 w-72 bg-aqua/20" />
      <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
        {/* Image collage */}
        <Reveal direction="right" className="relative">
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=700&q=80"
                alt="Golden fried fish"
                loading="lazy"
                className="h-56 w-full rounded-2xl object-cover shadow-soft sm:h-64"
              />
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80"
                alt="Restaurant seating"
                loading="lazy"
                className="h-40 w-full rounded-2xl object-cover shadow-soft sm:h-44"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80"
                alt="Fish frying in the pan"
                loading="lazy"
                className="h-40 w-full rounded-2xl object-cover shadow-soft sm:h-44"
              />
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80"
                alt="Fresh fish platter"
                loading="lazy"
                className="h-56 w-full rounded-2xl object-cover shadow-soft sm:h-64"
              />
            </div>
          </div>
          {/* Floating stat card */}
          <div className="glass absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl px-6 py-4 text-center shadow-soft">
            <p className="font-serif text-3xl font-bold text-gradient-ocean">Decades</p>
            <p className="text-xs uppercase tracking-widest text-ink/55">Serving Faisalabad</p>
          </div>
        </Reveal>

        {/* Story */}
        <div className="flex flex-col gap-7">
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="A Local Favorite For Decades"
          />
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-ink/70 md:text-lg">
              In the heart of Bhawana Bazar, Jalandhar Fish has become a name Faisalabad
              trusts. For years, customers have gathered here for freshly fried fish
              prepared with traditional recipes and the kind of taste that never changes.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base leading-relaxed text-ink/70 md:text-lg">
              From the sizzle of fish hitting hot oil to our signature chutneys served with
              every order, every plate carries the heritage of a true local fish house —
              authentic, affordable, and freshly cooked to order, every single day.
            </p>
          </Reveal>

          <div className="mt-2 grid gap-5 sm:grid-cols-3">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.1}>
                <div className="flex flex-col gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aqua/15 text-aqua">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-ink/55">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
