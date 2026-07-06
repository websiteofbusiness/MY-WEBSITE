export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  duration: string;
  recovery: string;
  icon: string;
}

export const servicesData: Service[] = [
  {
    id: "teeth-cleaning",
    title: "Teeth Cleaning & Scaling",
    description: "Deep scaling and polishing to remove plaque, tartar, and surface stains for optimal oral health.",
    benefits: ["Prevents gum disease", "Eliminates bad breath", "Brightens your smile"],
    duration: "30 - 45 Mins",
    recovery: "Immediate recovery",
    icon: "✨"
  },
  {
    id: "dental-implants",
    title: "Premium Dental Implants",
    description: "Permanent, natural-looking tooth replacements using premium titanium fixtures and custom crowns.",
    benefits: ["Restores chewing power", "Prevents bone loss", "Lasts a lifetime"],
    duration: "1 - 2 Hours (per stage)",
    recovery: "3 - 6 Days minimal swelling",
    icon: "🦷"
  },
  {
    id: "root-canal",
    title: "Painless Root Canal Therapy",
    description: "Advanced, microscopic endodontic treatments designed to save infected teeth painlessly.",
    benefits: ["Stops severe toothaches", "Saves natural teeth", "Quick single-session options"],
    duration: "45 - 60 Mins",
    recovery: "1 - 2 Days mild tenderness",
    icon: "🔬"
  },
  {
    id: "braces-invisalign",
    title: "Invisalign & Clear Aligners",
    description: "Straighten your teeth discreetly with custom-made, virtually invisible removable aligners.",
    benefits: ["Completely removable", "Highly comfortable", "Undetectable design"],
    duration: "6 - 18 Months total",
    recovery: "No downtime",
    icon: "💎"
  }
];