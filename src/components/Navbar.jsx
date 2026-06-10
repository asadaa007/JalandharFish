import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { callLink, navLinks, site } from "../data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const linkColor = scrolled ? "text-ink/70" : "text-white/85";
  const brandColor = scrolled ? "text-ink" : "text-white";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ocean/10 bg-cream/85 py-2.5 backdrop-blur-xl shadow-soft"
            : "bg-transparent py-4"
        }`}
      >
        <nav className="container-custom flex items-center justify-between">
          <a href="#home" className="group flex items-center gap-3">
            <img
              src="/jfs-logo.png"
              alt="Jalandhar Fish Shop logo"
              className="h-12 w-auto drop-shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-14"
            />
            <span className="hidden flex-col leading-none sm:flex">
              <span
                className={`font-display text-base font-bold tracking-wide sm:text-lg ${brandColor}`}
              >
                Jalandhar Fish
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-fry">
                Since 1947
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors hover:text-aqua after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-aqua after:transition-all after:duration-300 hover:after:w-full ${linkColor}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href={callLink} className="btn-ocean hidden sm:inline-flex">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
                scrolled
                  ? "border-ocean/15 bg-white text-ocean"
                  : "border-white/25 bg-white/10 text-white"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-abyss/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col gap-8 border-l border-ocean/10 bg-cream p-7"
            >
              <div className="flex items-center justify-between">
                <img
                  src="/jfs-logo.png"
                  alt="Jalandhar Fish Shop"
                  className="h-12 w-auto"
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ocean/15 text-ocean"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="border-b border-ocean/10 py-4 text-lg font-medium text-ink/80 transition-colors hover:text-aqua"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <a href={callLink} className="btn-ocean mt-auto w-full">
                <Phone className="h-4 w-4" />
                {site.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
