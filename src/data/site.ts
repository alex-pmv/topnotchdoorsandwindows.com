export interface Service {
  title: string;
  image: string;
  href: string;
  slug: string;
}

export interface ServiceCategory {
  label: string;
  services: Service[];
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Location {
  slug: string;
  name: string;
  state: string;
  phoneDisplay: string;
  phoneTel: string;
  address?: string;
}

export const PHONE_DISPLAY = "(954) 932-0764";
export const PHONE_TEL = "+19549320764";
export const COMPANY = "Top Notch Doors & Windows";
export const TAGLINE = "Fast, Reliable, Affordable";

export const LOCATIONS: Location[] = [
  { slug: "miami", name: "Miami", state: "FL", phoneDisplay: "(954) 932-0764", phoneTel: "+19549320764" },
  { slug: "palm-beach", name: "Palm Beach", state: "FL", phoneDisplay: "(954) 932-0764", phoneTel: "+19549320764" },
  { slug: "weston", name: "Weston", state: "FL", phoneDisplay: "(954) 932-0764", phoneTel: "+19549320764" },
  { slug: "new-york", name: "New York", state: "NY", phoneDisplay: "(646) 914-9984", phoneTel: "+16469149984", address: "130 7th Ave unit 3, New York, NY 10014" },
];

export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/#services",
    children: [
      { label: "Sliding Door Repair", href: "/service/sliding-door-repair/" },
      { label: "Sliding Door Replacement", href: "/service/sliding-door-replacement/" },
      { label: "Sliding Door Installation", href: "/service/sliding-door-installation/" },
      { label: "Pocket Door Repair", href: "/service/pocket-door-repair/" },
      { label: "Pocket Door Installation", href: "/service/pocket-door-installation/" },
      { label: "Barn Door Installation", href: "/service/barn-door-installation/" },
      { label: "Barn Door Repair", href: "/service/barn-door-repair/" },
      { label: "Screen Door Installation", href: "/service/screen-door-installation/" },
      { label: "Screen Door Repair", href: "/service/screen-door-repair/" },
      { label: "Glass Repair and Cutting", href: "/service/glass-repair-and-cutting/" },
      { label: "Impact Window Installation", href: "/service/impact-window-installation/" },
      { label: "Impact Window Replacement", href: "/service/impact-window-replacement/" },
      { label: "Impact Window Repair", href: "/service/impact-window-repair/" },
      { label: "Commercial Door Services", href: "/service/commercial-door-services/" },
    ],
  },
  {
    label: "Locations",
    href: "#",
    children: LOCATIONS.map((l) => ({ label: l.name, href: `/location/${l.slug}/` })),
  },
  { label: "About Us", href: "/about-us/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Blog", href: "/blog/" },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    label: "Sliding Doors",
    services: [
      { slug: "sliding-door-repair", title: "Sliding Door Repair", image: "/images/services/sliding-door-repair.jpg", href: "/service/sliding-door-repair/" },
      { slug: "sliding-door-replacement", title: "Sliding Door Replacement", image: "/images/services/sliding-door-replacement.jpg", href: "/service/sliding-door-replacement/" },
      { slug: "sliding-door-installation", title: "Sliding Door Installation", image: "/images/services/sliding-door-installation.jpg", href: "/service/sliding-door-installation/" },
    ],
  },
  {
    label: "Pocket Doors",
    services: [
      { slug: "pocket-door-repair", title: "Pocket Door Repair", image: "/images/services/pocket-door-repair.jpg", href: "/service/pocket-door-repair/" },
      { slug: "pocket-door-installation", title: "Pocket Door Installation", image: "/images/services/pocket-door-installation.jpg", href: "/service/pocket-door-installation/" },
    ],
  },
  {
    label: "Barn Doors",
    services: [
      { slug: "barn-door-installation", title: "Barn Door Installation", image: "/images/services/barn-door-installation.jpg", href: "/service/barn-door-installation/" },
      { slug: "barn-door-repair", title: "Barn Door Repair", image: "/images/services/barn-door-repair.jpg", href: "/service/barn-door-repair/" },
    ],
  },
  {
    label: "Screen Doors",
    services: [
      { slug: "screen-door-installation", title: "Screen Door Installation", image: "/images/services/screen-door-installation.jpg", href: "/service/screen-door-installation/" },
      { slug: "screen-door-repair", title: "Screen Door Repair", image: "/images/services/screen-door-repair.jpg", href: "/service/screen-door-repair/" },
    ],
  },
  {
    label: "Glass & Window Services",
    services: [
      { slug: "glass-repair-and-cutting", title: "Glass Repair and Cutting", image: "/images/services/glass-repair-cutting.jpg", href: "/service/glass-repair-and-cutting/" },
      { slug: "impact-window-installation", title: "Impact Window Installation", image: "/images/services/impact-window-installation.jpg", href: "/service/impact-window-installation/" },
      { slug: "impact-window-replacement", title: "Impact Window Replacement", image: "/images/services/impact-window-replacement.jpg", href: "/service/impact-window-replacement/" },
      { slug: "impact-window-repair", title: "Impact Window Repair", image: "/images/services/impact-window-repair.jpg", href: "/service/impact-window-repair/" },
    ],
  },
  {
    label: "Commercial Services",
    services: [
      { slug: "commercial-door-services", title: "Commercial Door Services", image: "/images/services/commercial-door-services.jpg", href: "/service/commercial-door-services/" },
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
