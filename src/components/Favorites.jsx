import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { favorites } from "../data/favorites";
import SectionHeading from "./ui/SectionHeading";

export default function Favorites() {
  return (
    <section className="section-pad section-divider surface-white overflow-hidden">
      <span className="glow-orb left-[-10%] bottom-[10%] h-72 w-72 bg-ocean/10" />
      <div className="container-custom">
        <SectionHeading
          eyebrow="Customer Favorites"
          title="What Everyone Orders"
          subtitle="The dishes our customers reach for again and again — ranked by popularity."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {favorites.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.08 }}
              className="group card-surface overflow-hidden rounded-2xl"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/70 to-transparent" />
                <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ocean backdrop-blur">
                  <TrendingUp className="h-3 w-3 text-aqua" />
                  {item.popularity}%
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold text-ink">{item.name}</h3>
                <p className="text-xs text-ink/55">{item.note}</p>
                {/* Popularity bar */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ocean/10">
                  <motion.span
                    className="block h-full rounded-full bg-aqua-gradient"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.popularity}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
