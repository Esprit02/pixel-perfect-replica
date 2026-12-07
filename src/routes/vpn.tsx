import { createFileRoute, Link } from "@tanstack/react-router";
import { PlanCard } from "@/components/site/PlanCard";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { Eyebrow } from "@/components/site/SiteLayout";
import { vpnPlans } from "@/data/catalog";
import { services } from "@/data/services";
import { seo } from "@/lib/seo";
import { btn } from "@/lib/ui-kit";

export const Route = createFileRoute("/vpn")({
  head: () =>
    seo(
      "VPN Services — EspritAccess",
      "Secure your internet connection and access global locations. 30-day VPN plans from ₦3,999.",
    ),
  component: Page,
});

function Page() {
  return (
    <ServiceLanding service={services[0]}>
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:pt-20">
        <Eyebrow>Plans</Eyebrow>
        <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">Simple 30-day plans.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {vpnPlans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              action={
                <Link to="/auth" search={{ mode: "signup" }} className={btn(plan.popular ? "primary" : "outline", "md", "w-full")}>
                  Choose {plan.name}
                </Link>
              }
            />
          ))}
        </div>
      </section>
    </ServiceLanding>
  );
}
