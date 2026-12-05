import { Check } from "lucide-react";
import type { ReactNode } from "react";
import type { VpnPlan } from "@/data/catalog";
import { formatNaira } from "@/lib/ui-kit";
import { cn } from "@/lib/utils";

export function PlanCard({ plan, action }: { plan: VpnPlan; action: ReactNode }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl border bg-card p-6 transition-transform duration-200 hover:-translate-y-1",
        plan.popular ? "border-primary/60 shadow-glow" : "border-border",
      )}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
          Most popular
        </span>
      )}
      <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
      <p className="mt-1 min-h-10 text-sm text-muted-foreground">{plan.description}</p>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="font-display text-4xl font-extrabold tracking-tight text-foreground">
          {formatNaira(plan.price)}
        </span>
        <span className="text-sm text-muted-foreground">/ {plan.durationDays} days</span>
      </p>
      <ul className="mt-6 mb-7 space-y-3 text-sm text-muted-foreground">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-brand" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto">{action}</div>
    </article>
  );
}
