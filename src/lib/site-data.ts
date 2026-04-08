import type { FaqItem, NavItem, ServiceCategory, Testimonial } from "@/types/site";

export const PHONE_DISPLAY = "(954) 932-0764";
export const PHONE_TEL = "+19549320764";
export const COMPANY = "Top Notch Doors & Windows";
export const TAGLINE = "Fast, Reliable, Affordable";

export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Sliding Door Repair", href: "#services" },
      { label: "Pocket Door Repair", href: "#services" },
      { label: "Barn Door Installation", href: "#services" },
      { label: "Impact Window Installation", href: "#services" },
    ],
  },
  {
    label: "Locations",
    href: "#",
    children: [
      { label: "Miami", href: "#" },
      { label: "Palm Beach", href: "#" },
      { label: "Weston", href: "#" },
      { label: "New York", href: "#" },
    ],
  },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#" },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    label: "Sliding Doors",
    services: [
      { title: "Sliding Door Repair", image: "/images/services/sliding-door-repair.jpg", href: "#" },
      { title: "Sliding Door Replacement", image: "/images/services/sliding-door-replacement.jpg", href: "#" },
      { title: "Sliding Door Installation", image: "/images/services/sliding-door-installation.jpg", href: "#" },
    ],
  },
  {
    label: "Pocket Doors",
    services: [
      { title: "Pocket Door Repair", image: "/images/services/pocket-door-repair.jpg", href: "#" },
      { title: "Pocket Door Installation", image: "/images/services/pocket-door-installation.jpg", href: "#" },
    ],
  },
  {
    label: "Barn Doors",
    services: [
      { title: "Barn Door Installation", image: "/images/services/barn-door-installation.jpg", href: "#" },
      { title: "Barn Door Repair", image: "/images/services/barn-door-repair.jpg", href: "#" },
    ],
  },
  {
    label: "Screen Doors",
    services: [
      { title: "Screen Door Installation", image: "/images/services/screen-door-installation.jpg", href: "#" },
      { title: "Screen Door Repair", image: "/images/services/screen-door-repair.jpg", href: "#" },
    ],
  },
  {
    label: "Glass & Window Services",
    services: [
      { title: "Glass Repair and Cutting", image: "/images/services/glass-repair-cutting.jpg", href: "#" },
      { title: "Impact Window Installation", image: "/images/services/impact-window-installation.jpg", href: "#" },
      { title: "Impact Window Replacement", image: "/images/services/impact-window-replacement.jpg", href: "#" },
      { title: "Impact Window Repair", image: "/images/services/impact-window-repair.jpg", href: "#" },
    ],
  },
  {
    label: "Commercial Services",
    services: [
      { title: "Commercial Door Services", image: "/images/services/commercial-door-services.jpg", href: "#" },
    ],
  },
];

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((c) => c.services);

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Top Notch Doors & Windows truly lives up to their name! They repaired our sliding door quickly and it works like new. The team was professional, on time, and very reasonably priced. Highly recommend!",
    name: "Sarah M.",
    location: "Fort Lauderdale, FL",
  },
  {
    quote:
      "We had impact windows installed throughout our home, and the difference is night and day. The crew was clean, efficient, and explained everything clearly. Great service from start to finish!",
    name: "Jason R.",
    location: "Hollywood, FL",
  },
  {
    quote:
      "I called them for a pocket door repair in my condo, and I'm so impressed with the quality of the work. They gave me a free estimate, showed up right on time, and were super friendly. I'll definitely be using them again!",
    name: "Linda T.",
    location: "Boca Raton, FL",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes! We provide free, no-obligation estimates for all of our services. Just give us a call at (954) 932-0764 or contact us through our website to schedule yours.",
  },
  {
    question: "Are your services covered by a warranty?",
    answer:
      "Absolutely. We stand behind our work and offer warranties on both parts and labor, depending on the service provided. Ask us for details when booking!",
  },
  {
    question: "How quickly can you complete a repair or installation?",
    answer:
      "We aim to provide fast, efficient service. Many repairs can be completed the same day, while installations are typically scheduled within a few days based on availability and project size.",
  },
  {
    question: "Do you work on commercial properties?",
    answer:
      "Yes! We offer commercial door and window services tailored to the needs of businesses, offices, and storefronts.",
  },
  {
    question: "Can you repair or replace older sliding or pocket doors?",
    answer:
      "Yes, we specialize in both modern and older-style doors. Whether it's a repair or a full replacement, we'll find a solution that fits your space and budget.",
  },
  {
    question: "What types of windows do you install?",
    answer:
      "We install standard and impact-resistant windows for both homes and businesses, helping improve safety, energy efficiency, and hurricane protection.",
  },
  {
    question: "Do you offer emergency services?",
    answer:
      "In many cases, yes. If you have a broken door or window that needs immediate attention, give us a call and we'll do our best to assist you as quickly as possible.",
  },
];
