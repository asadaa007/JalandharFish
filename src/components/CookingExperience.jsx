import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flame } from "lucide-react";
import Reveal from "./ui/Reveal";

const features = [
  { title: "Fresh Preparation", text: "Cleaned, cut and seasoned fresh — never frozen days ahead." },
  { title: "Traditional Techniques", text: "Time-honored frying methods perfected over generations." },
  { title: "Signature Coating", text: "Our secret spice blend gives that golden, crispy crust." },
  { title: "Crispy Perfection", text: "Fried hot to order for that unmistakable crunch." },
];

const steam = Array.from({ length: 14 });

export default function CookingExperience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-abyss py-28 md:py-36">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 -z-20 scale-125">
        <img
          src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1920&q=80"
          alt="Fish frying in the pan"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-abyss/90 via-ocean-deep/85 to-abyss/95" />
      <div className="steam-layer absolute inset-0 -z-10 opacity-60" />

      {/* Rising steam */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3">
        {steam.map((_, i) => (
          <span
            key={i}
            className="absolute bottom-0 h-2 w-2 rounded-full bg-white/30 blur-[2px]"
            style={{
              left: `${(i * 7 + 4) % 100}%`,
              animation: `steam ${4 + (i % 5) * 0.6}s ease-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="container-custom relative text-center">
        <Reveal>
          <span className="eyebrow justify-center text-fry">
            <Flame className="h-4 w-4" />
            Cooking Experience
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-lg mx-auto mt-4 max-w-2xl text-white">
            Cooked Fresh <span className="text-gradient-fry">Before Your Eyes</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Watch the magic happen — fresh fish dipped in our signature coating and fried
            to golden, crispy perfection right in front of you.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={0.15 + i * 0.1}>
              <div className="glass-dark group h-full rounded-2xl p-6 text-left transition-all duration-300 hover:border-fry/40 hover:shadow-fry">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fry-gradient shadow-fry">
                  <Flame className="h-6 w-6 text-ink transition-transform duration-300 group-hover:scale-110" />
                </span>
                <h3 className="font-serif text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
