import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Layers, Receipt, ShoppingBag } from "lucide-react";
import { services } from "@/data/services";
import { useAccount } from "@/hooks/use-account";
import { btn } from "@/lib/ui-kit";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  component: Overview,
});

function Overview() {
  const { user, firstName } = useAccount();
  // Purchases and payments are not connected yet, so those cards show no numbers rather than invented ones.
  const stats = [
    { icon: Layers, label: "Active Services", value: "—", note: "No active services yet" },
    { icon: ShoppingBag, label: "Total Purchases", value: "—", note: "No purchases yet" },
    { icon: Receipt, label: "Recent Transactions", value: "—", note: "No transactions yet" },
    {
      icon: BadgeCheck,
      label: "Account Status",
      value: user.confirmed ? "Verified" : "Unverified",
      note: user.email,
    },
  ];
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-primary/25 bg-card p-6 shadow-glow sm:p-8">
        <div className="ambient-emerald absolute -top-32 -right-24 size-96" />
        <div className="bg-grid absolute inset-0" />
        <div className="relative">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand">THINK DIGITAL. GO BEYOND.</p>
          <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">{firstName ? `Welcome back, ${firstName}.` : "Welcome back."}</h2>
          <p className="mt-2 text-muted-foreground">Your digital access workspace is ready.</p>
          <Link to="/dashboard/vpn" className={btn("primary", "md", "mt-6")}>
            Explore services
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, note }, i) => (
          <li
            key={label}
            className="animate-rise min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between gap-2 text-muted-foreground">
              <span className="text-xs font-medium sm:text-sm">{label}</span>
              <Icon className="size-4 shrink-0 text-brand" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-foreground">{value}</p>
            <p className="mt-1 truncate text-xs text-subtle">{note}</p>
          </li>
        ))}
      </ul>

      <section>
        <h3 className="mb-4 text-lg font-bold text-foreground">Services</h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <li
                key={service.slug}
                className="animate-rise flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6"
                style={{ animationDelay: `${200 + i * 60}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-elevated px-2.5 py-1 text-xs font-semibold text-subtle">
                    Not active
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-foreground">{service.name}</h4>
                <p className="mt-1 mb-5 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <Link to={service.dashboardTo} className={btn("outline", "sm", "mt-auto self-start")}>
                  Explore
                  <ArrowRight className="size-4" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
