import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Specialties from "./components/Specialties";
import WhatSpecial from "./components/WhatSpecial";
import CookingExperience from "./components/CookingExperience";
import Favorites from "./components/Favorites";
import Gallery from "./components/Gallery";
import MenuPreview from "./components/MenuPreview";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import WhyComeBack from "./components/WhyComeBack";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Specialties />
        <WhatSpecial />
        <CookingExperience />
        <Favorites />
        <Gallery />
        <MenuPreview />
        <Reviews />
        <Location />
        <WhyComeBack />
        <CTA />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
