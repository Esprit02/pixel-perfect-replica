/**
 * Catalogue content. VPN plan names, prices and durations are the real ones.
 * Everything marked SAMPLE is placeholder content to be replaced by the live store.
 */

export type VpnPlan = {
  id: string;
  name: string;
  price: number;
  durationDays: number;
  popular: boolean;
  description: string;
  features: string[];
};

export const vpnPlans: VpnPlan[] = [
  {
    id: "standard",
    name: "Standard",
    price: 3999,
    durationDays: 30,
    popular: false,
    description: "Essential protection for everyday browsing.",
    features: ["30 days of access", "Choose your server country", "Setup details in your dashboard"],
  },
  {
    id: "plus",
    name: "Plus",
    price: 6999,
    durationDays: 30,
    popular: true,
    description: "Our most chosen plan for regular use.",
    features: ["30 days of access", "Choose your server country", "Setup details in your dashboard"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 8500,
    durationDays: 30,
    popular: false,
    description: "For customers who need the most from their connection.",
    features: ["30 days of access", "Choose your server country", "Setup details in your dashboard"],
  },
];

// SAMPLE
export const vpnCountries = ["United States", "United Kingdom", "Germany", "Netherlands", "Canada"];

export type SmsOffer = {
  id: string;
  country: string;
  service: string;
  type: "One-time" | "Rental";
  price: number;
  available: boolean;
};

// SAMPLE
export const smsOffers: SmsOffer[] = [
  { id: "s1", country: "United States", service: "WhatsApp", type: "One-time", price: 1500, available: true },
  { id: "s2", country: "United States", service: "Telegram", type: "One-time", price: 1200, available: true },
  { id: "s3", country: "United Kingdom", service: "WhatsApp", type: "One-time", price: 1800, available: true },
  { id: "s4", country: "United Kingdom", service: "Google", type: "Rental", price: 4500, available: false },
  { id: "s5", country: "Canada", service: "Telegram", type: "One-time", price: 1300, available: true },
  { id: "s6", country: "Germany", service: "Google", type: "One-time", price: 1600, available: true },
];

export type Book = {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  hue: number;
  featured: boolean;
};

// SAMPLE
export const books: Book[] = [
  { id: "b1", title: "Start Selling Online", category: "Business", price: 3500, description: "A practical guide to launching your first online store.", hue: 155, featured: true },
  { id: "b2", title: "Freelancing From Nigeria", category: "Business", price: 4000, description: "Find clients, price your work and get paid.", hue: 40, featured: true },
  { id: "b3", title: "AI For Everyday Work", category: "Technology", price: 4500, description: "Use AI tools to save hours every week.", hue: 200, featured: true },
  { id: "b4", title: "Content Calendar Pack", category: "Templates", price: 2000, description: "Ready-to-use planning templates for social media.", hue: 300, featured: false },
  { id: "b5", title: "Digital Skills Starter", category: "Courses", price: 7500, description: "A short course covering the essentials of working online.", hue: 120, featured: false },
  { id: "b6", title: "Focus And Finish", category: "Personal Growth", price: 2500, description: "Simple habits for getting meaningful work done.", hue: 20, featured: false },
];

export type Tool = {
  id: string;
  name: string;
  category: string;
  price: number;
  period: string;
  description: string;
  available: boolean;
};

// SAMPLE
export const tools: Tool[] = [
  { id: "t1", name: "AI Writing Assistant", category: "AI Tools", price: 9500, period: "month", description: "Draft, rewrite and summarise text in seconds.", available: true },
  { id: "t2", name: "AI Image Generator", category: "AI Tools", price: 12000, period: "month", description: "Create images from a short written description.", available: true },
  { id: "t3", name: "Design Suite", category: "Software", price: 8000, period: "month", description: "Templates and editing tools for graphics and social posts.", available: true },
  { id: "t4", name: "Video Editor Licence", category: "Software", price: 15000, period: "year", description: "Desktop video editing for creators.", available: false },
  { id: "t5", name: "Cloud Storage 100 GB", category: "Subscriptions", price: 2500, period: "month", description: "Back up and share your files securely.", available: true },
  { id: "t6", name: "Productivity Suite", category: "Subscriptions", price: 6000, period: "month", description: "Documents, spreadsheets and email in one subscription.", available: true },
];

export function categoriesOf(items: { category: string }[]) {
  return Array.from(new Set(items.map((item) => item.category)));
}
