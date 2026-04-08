export interface Service {
  title: string;
  image: string;
  href: string;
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
