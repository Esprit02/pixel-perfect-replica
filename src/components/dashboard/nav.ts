import {
  BookOpen,
  LayoutGrid,
  LifeBuoy,
  Receipt,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";

export const dashboardNav = [
  { to: "/dashboard", label: "Overview", icon: LayoutGrid },
  { to: "/dashboard/vpn", label: "VPN Services", icon: ShieldCheck },
  { to: "/dashboard/virtual-sms", label: "Virtual SMS", icon: Smartphone },
  { to: "/dashboard/library", label: "Digital Library", icon: BookOpen },
  { to: "/dashboard/tools", label: "Digital Tools", icon: Sparkles },
  { to: "/dashboard/purchases", label: "My Purchases", icon: ShoppingBag },
  { to: "/dashboard/transactions", label: "Transaction History", icon: Receipt },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
  { to: "/dashboard/support", label: "Help & Support", icon: LifeBuoy },
] as const;
