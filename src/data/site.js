// Central business configuration for Jalandhar Fish.
// Update these values to change contact info, links, etc. across the whole site.

export const site = {
  name: "Jalandhar Fish",
  nameUrdu: "جالندھر فش",
  tagline: "Faisalabad's Famous Fish House",
  phoneDisplay: "+92 300 7602604",
  phoneRaw: "+923007602604",
  whatsappRaw: "923007602604",
  rating: "4.2",
  reviewCount: "1,900",
  priceRange: "Rs 1 – Rs 1,000 / person",
  hoursShort: "Daily · 11:00 AM – 1:00 AM",
  hoursPeak: "Lunch · Dinner · Late-Night",
  address: {
    line1: "Main Bhawana Bazar",
    line2: "Near Jalandhar Fish, Sadar",
    city: "Faisalabad, Pakistan",
  },
  // Google Maps query for the embed + directions
  mapsQuery: "Jalandhar Fish, Main Bhawana Bazar, Sadar, Faisalabad",
  services: [
    "Dine-In",
    "Takeaway",
    "Outdoor Seating",
    "Table Service",
    "Group Dining",
  ],
  socials: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
    youtube: "#",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Specialties", href: "#specialties" },
  { label: "Gallery", href: "#gallery" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

// Pre-built helper links
export const whatsappLink = `https://wa.me/${site.whatsappRaw}?text=${encodeURIComponent(
  "Assalam o Alaikum! I'd like to place a takeaway order from Jalandhar Fish."
)}`;
export const callLink = `tel:${site.phoneRaw}`;
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  site.mapsQuery
)}`;
export const mapEmbedLink = `https://maps.google.com/maps?q=${encodeURIComponent(
  site.mapsQuery
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
