import { motion } from "framer-motion";
import {
  Award,
  Clock,
  Fish,
  Flame,
  MapPin,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const reasons = [
  { icon: Award, title: "Famous Local Reputation", text: "A trusted name in Faisalabad for generations." },
  { icon: Fish, title: "Fresh Fish Daily", text: "Quality fish sourced and prepared every day." },
  { icon: Flame, title: "Freshly Fried", text: "Cooked hot to order — never fried in advance." },
  { icon: Wallet, title: "Affordable Pricing", text: "Honest prices that fit every budget." },
  { icon: Users, title: "Family Friendly", text: "Spacious setup perfect for families & groups." },
  { icon: Clock, title: "Open Until Late Night", text: "Serving daily from 11 AM all the way to 1 AM." },
  { icon: Utensils, title: "Consistent Taste", text: "The same great flavor on every single visit." },
  { icon: MapPin, title: "Central Location", text: "Right in the heart of Main Bhawana Bazar." },
];

export default function WhyComeBack() {
  return (
    <section className="section-pad surface-white overflow-hidden">
      <span className="glow-orb right-[-10%] top-[10%] h-80 w-80 bg-fry/10" />
      <span className="glow-orb left-[-12%] bottom-[10%] h-72 w-72 bg-aqua/15" />
      <div className="container-custom">
        <SectionHeading
          eyebrow="Why Customers Keep Coming Back"
          title="Reasons Faisalabad Trusts Us"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group card-surface relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-ocean"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-aqua/15 text-aqua transition-colors duration-300 group-hover:bg-aqua group-hover:text-white">
                <r.icon className="h-6 w-6" />
              </span>
              <h3 className="font-semibold text-ink">{r.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
