import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown, Fish, Phone, ShoppingBag, Star, UtensilsCrossed } from "lucide-react";
import { callLink, site, whatsappLink } from "../data/site";
import WaterBackground from "./ui/WaterBackground";

const badges = [
  "1,900+ Reviews",
  "Fresh Fish Daily",
  "Famous Fried Fish",
  "Open Until 1 AM",
];

// Rising bubbles for the underwater effect.
const bubbles = Array.from({ length: 16 });

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden bg-abyss"
    >
      {/* Animated WebGL ocean shader background */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 scale-110">
        <WaterBackground />
      </motion.div>

      {/* Fried fish photo layer, blended over the water shader */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 z-[1] scale-110 opacity-40 mix-blend-luminosity"
      >
        <img
          src="https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=1920&q=80"
          alt="Freshly fried fish"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Dark overlays for text legibility / blend into next section */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-abyss/70 via-abyss/40 to-cream" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-abyss/70 via-transparent to-ocean/40" />
      <div className="steam-layer absolute inset-0 z-[2] opacity-40" />

      {/* Rising bubbles */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-2/3">
        {bubbles.map((_, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full border border-white/40 bg-white/10"
            style={{
              left: `${(i * 6.5 + 3) % 100}%`,
              height: `${6 + (i % 4) * 4}px`,
              width: `${6 + (i % 4) * 4}px`,
              animation: `bubble ${5 + (i % 5) * 0.8}s ease-in ${i * 0.5}s infinite`,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: yContent, opacity }}
        className="container-custom relative z-10 flex h-full flex-col items-center justify-center pt-20 text-center"
      >
        <motion.img
          src="/jfs-logo.png"
          alt="Jalandhar Fish Shop — Since 1947"
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-5 h-28 w-auto drop-shadow-2xl sm:h-36 lg:h-40"
        />

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow mb-5 text-fry"
        >
          <Fish className="h-4 w-4" />
          Faisalabad's Iconic Fish House Since 1947
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="heading-xl max-w-4xl text-white"
        >
          Faisalabad's Famous Fish{" "}
          <span className="text-gradient-fry">Since Generations</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          Freshly fried fish, signature spices, unique chutneys, and unforgettable
          flavors that keep customers coming back.
        </motion.p>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {badges.map((b) => (
            <span
              key={b}
              className="glass-dark flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90"
            >
              <span className="text-fry">✓</span>
              {b}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a href="#menu" className="btn-fry w-full sm:w-auto">
            <UtensilsCrossed className="h-4 w-4" />
            View Menu
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn-ocean w-full sm:w-auto"
          >
            <ShoppingBag className="h-4 w-4" />
            Order Takeaway
          </a>
          <a href={callLink} className="btn-outline-light w-full sm:w-auto">
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </motion.div>
      </motion.div>

      {/* Floating rating badge */}
      <motion.a
        href="#reviews"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="glass-dark absolute bottom-24 right-5 z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-aqua sm:flex md:right-10 md:bottom-28 lg:animate-float"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-fry-gradient text-lg font-bold text-ink">
          {site.rating}
        </span>
        <span className="flex flex-col">
          <span className="flex text-fry">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </span>
          <span className="text-xs text-white/75">{site.reviewCount}+ Reviews</span>
        </span>
      </motion.a>

      {/* Scroll indicator */}
      <motion.a
        href="#story"
        style={{ opacity }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </motion.a>
    </section>
  );
}
