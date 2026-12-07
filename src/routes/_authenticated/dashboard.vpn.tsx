import { createFileRoute } from "@tanstack/react-router";
import { ShieldOff } from "lucide-react";
import { useState } from "react";
import { EmptyState, PageIntro, Panel, SectionTitle, usePurchase } from "@/components/dashboard/parts";
import { PlanCard } from "@/components/site/PlanCard";
import { vpnCountries, vpnPlans } from "@/data/catalog";
import { btn, field } from "@/lib/ui-kit";

export const Route = createFileRoute("/_authenticated/dashboard/vpn")({
  component: VpnPage,
});

function VpnPage() {
  const purchase = usePurchase();
  const [country, setCountry] = useState("");

  return (
    <div className="space-y-8">
      <PageIntro title="VPN Services" text="Secure your internet connection and access global locations." />

      <Panel>
        <SectionTitle>Your VPN subscription</SectionTitle>
        <EmptyState
          icon={ShieldOff}
          title="No active VPN subscription"
          text="After you buy a plan, its name, country, expiry date, connection status and configuration appear here."
        />
      </Panel>

      <section>
        <div className="mb-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <SectionTitle>Choose a plan</SectionTitle>
          <label className="block text-sm font-medium text-foreground sm:w-64">
            Server country
            <select value={country} onChange={(event) => setCountry(event.target.value)} className={`${field} mt-1.5`}>
              <option value="">Select a country</option>
              {vpnCountries.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {vpnPlans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              action={
                <button
                  type="button"
                  disabled={!country}
                  onClick={() => purchase(`VPN ${plan.name} (${country})`)}
                  className={btn(plan.popular ? "primary" : "outline", "md", "w-full")}
                >
                  Purchase {plan.name}
                </button>
              }
            />
          ))}
        </div>
        <p className="mt-4 text-sm text-subtle">
          {country ? `Server country: ${country}.` : "Select a server country to purchase a plan."} The country list is
          a sample until your VPN locations are connected.
        </p>
      </section>
    </div>
  );
}
