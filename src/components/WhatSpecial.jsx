import { motion } from "framer-motion";
import { ChefHat, Fish, Flame, Leaf, Soup, Star } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const features = [
  {
    icon: Fish,
    title: "Fresh Fish Selection",
    text: "Hand-picked fresh fish brought in daily for the finest quality.",
  },
  {
    icon: Flame,
    title: "Fried To Order",
    text: "Nothing sits waiting — your fish is fried fresh the moment you order.",
  },
  {
    icon: Leaf,
    title: "Signature Spice Blend",
    text: "Our secret coating gives every bite that unmistakable Jalandhar taste.",
  },
  {
    icon: Soup,
    title: "Special Chutneys",
    text: "House-made chutneys served fresh with every single fish order.",
  },
  {
    icon: ChefHat,
    title: "Authentic Recipes",
    text: "Traditional methods perfected over generations of loyal service.",
  },
  {
    icon: Star,
    title: "Customer Favorite",
    text: "A trusted local legend with 1,900+ reviews and counting.",
  },
];

export default function WhatSpecial() {
  return (
    <section className="section-pad surface-cream overflow-hidden">
      <span className="glow-orb right-[-10%] top-[10%] h-80 w-80 bg-fry/10" />
      <span className="glow-orb left-[-12%] bottom-[10%] h-72 w-72 bg-aqua/15" />
      <div className="container-custom">
        <SectionHeading
          eyebrow="What Makes Our Fish Special"
          title="Why Our Fish Tastes Different"
          subtitle="Fresh ingredients, traditional technique, and a signature flavor you simply won't find anywhere else."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group card-surface relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-ocean"
            >
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ocean-gradient text-white shadow-ocean transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-7 w-7" />
              </span>
              <h3 className="font-serif text-xl font-bold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.text}</p>
              <span className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-aqua/5 transition-all duration-500 group-hover:bg-fry/10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
