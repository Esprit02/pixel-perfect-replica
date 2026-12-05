import { BookOpen, ShieldCheck, Smartphone, Sparkles } from "lucide-react";

export const services = [
  {
    slug: "vpn",
    name: "VPN Services",
    short: "VPN",
    icon: ShieldCheck,
    description: "Secure your internet connection and access global locations.",
    to: "/vpn",
    dashboardTo: "/dashboard/vpn",
    points: [
      "A private, encrypted connection",
      "Choose from the available server locations",
      "30-day plans paid for in Naira",
    ],
  },
  {
    slug: "sms",
    name: "Virtual SMS",
    short: "Virtual SMS",
    icon: Smartphone,
    description: "Access virtual numbers for supported online verification services.",
    to: "/virtual-sms",
    dashboardTo: "/dashboard/virtual-sms",
    points: [
      "Numbers for supported verification services",
      "Browse by country and platform",
      "Clear Naira pricing before you buy",
    ],
  },
  {
    slug: "library",
    name: "Digital Library",
    short: "Digital Library",
    icon: BookOpen,
    description: "Discover practical ebooks, courses, templates and digital resources.",
    to: "/digital-library",
    dashboardTo: "/dashboard/library",
    points: [
      "Ebooks, courses and templates",
      "Your purchases kept in My Library",
      "Search and browse by category",
    ],
  },
  {
    slug: "tools",
    name: "Digital Tools",
    short: "Digital Tools",
    icon: Sparkles,
    description: "Explore useful AI tools, software and digital subscriptions.",
    to: "/digital-tools",
    dashboardTo: "/dashboard/tools",
    points: [
      "AI tools, software and subscriptions",
      "Organised by category",
      "Simple local payment",
    ],
  },
] as const;

export type Service = (typeof services)[number];

export const SUPPORT_EMAIL = "Espritaccess360@gmail.com";
export const WEBSITE = "espritaccess.com.ng";
