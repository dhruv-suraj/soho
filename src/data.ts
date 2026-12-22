import type { GalleryItem, NavLink, Project, Service, Stat } from "./types";

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Studio", href: "#philosophy" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    title: "The Olive Drawing Room",
    category: "Formal living · Residence",
    image: "/images/soho-01.jpeg",
    alt: "Classic formal living room with an olive velvet sectional, marble coffee table, and crystal chandelier",
  },
  {
    title: "The Heritage Dining Hall",
    category: "Formal dining · Residence",
    image: "/images/soho-03.jpeg",
    alt: "Grand dining room with a carved ceiling canopy, marble-top table, and brass-trimmed sideboard",
  },
  {
    title: "The Blossom Suite",
    category: "Master bedroom · Residence",
    image: "/images/soho-08.jpeg",
    alt: "Four-poster bedroom with a blossom mural headboard and woven wood ceiling panel",
  },
  {
    title: "The Boucle Lounge",
    category: "Contemporary living · Residence",
    image: "/images/soho-13.jpeg",
    alt: "Contemporary lounge with a curved boucle sofa, cane wall panel, and sculptural marble coffee table",
  },
  {
    title: "The Golden Wave Dining",
    category: "Dining & lounge · Residence",
    image: "/images/soho-16.jpeg",
    alt: "Modern dining room with a sculptural wave pendant light, arched mirror partition, and boucle chairs",
  },
  {
    title: "The Canopy Bedroom",
    category: "Guest suite · Residence",
    image: "/images/soho-10.jpeg",
    alt: "Canopy bedroom with a brass four-poster frame, embroidered rust headboard, and parquet ceiling",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    caption: "The Ivory Salon",
    image: "/images/soho-07.jpeg",
    alt: "Cream classic living room with a wraparound sofa, gilt mirror, and crystal chandelier",
  },
  {
    caption: "The Sage Dining Room",
    image: "/images/soho-02.jpeg",
    alt: "Sage green formal dining room with coffered ceiling, white columns, and a crystal chandelier",
  },
  {
    caption: "The Marble Media Wall",
    image: "/images/soho-05.jpeg",
    alt: "Marble media wall with backlit panels, brass chandelier, and fluted console",
  },
  {
    caption: "The Terracotta Lounge",
    image: "/images/soho-04.jpeg",
    alt: "Warm living room with a rust sofa, herringbone ceiling inlay, and tiered glass chandelier",
  },
  {
    caption: "The Garden Suite",
    image: "/images/soho-11.jpeg",
    alt: "Canopy bedroom with hand-painted green dresser and floral rug",
  },
  {
    caption: "The Painted Chest",
    image: "/images/soho-12.jpeg",
    alt: "Media wall with a hand-painted olive chest and parquet ceiling",
  },
  {
    caption: "The Brass Screen",
    image: "/images/soho-15.jpeg",
    alt: "Brass screen partition dividing a lounge and dining space with a sculptural ribbon light",
  },
  {
    caption: "The Marble Wall, Evening",
    image: "/images/soho-06.jpeg",
    alt: "Evening view of the marble media wall with drawn drapery and candlelight",
  },
];

export const services: Service[] = [
  {
    title: "Full-Service Interior Design",
    description:
      "Concept to completion — space planning, custom furnishings, procurement, and installation, managed end to end.",
  },
  {
    title: "Renovation & Architecture",
    description:
      "Structural reimagining of homes and commercial spaces, in collaboration with trusted architects and builders.",
  },
  {
    title: "Styling & Art Curation",
    description:
      "The finishing layer — objects, art, and textiles sourced to bring warmth and character to a finished space.",
  },
  {
    title: "Design Consultation",
    description:
      "A focused working session for clients who need direction — palettes, layouts, and a clear roadmap forward.",
  },
];

export const stats: Stat[] = [
  { value: "120+", label: "Projects completed" },
  { value: "14", label: "Design awards" },
  { value: "3", label: "Continents" },
];
