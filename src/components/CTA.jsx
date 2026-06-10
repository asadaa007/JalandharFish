import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation, Phone, Store } from "lucide-react";
import { callLink, directionsLink, site } from "../data/site";
import Reveal from "./ui/Reveal";

export default function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-abyss py-28 md:py-36">
      <motion.div style={{ y }} className="absolute inset-0 -z-20 scale-125">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&q=80"
          alt="Fresh fish serving"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss via-ocean-deep/85 to-ocean/60" />
      <div className="steam-layer absolute inset-0 -z-10 opacity-50" />

      <div className="container-custom relative text-center">
        <Reveal>
          <h2 className="heading-xl mx-auto max-w-3xl text-white">
            Ready For Faisalabad's{" "}
            <span className="text-gradient-fry">Favorite Fish?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/75 md:text-lg">
            Freshly fried, perfectly seasoned, and served hot every day.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={directionsLink} target="_blank" rel="noreferrer" className="btn-fry w-full sm:w-auto">
              <Store className="h-4 w-4" />
              Visit Today
            </a>
            <a href={callLink} className="btn-ocean w-full sm:w-auto">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={directionsLink}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-light w-full sm:w-auto"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-7 inline-flex items-center gap-2 text-sm text-white/60">
            <MapPin className="h-4 w-4 text-fry" />
            {site.address.line1}, {site.address.city}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
