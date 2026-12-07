import { createFileRoute } from "@tanstack/react-router";
import { MessageSquareOff } from "lucide-react";
import {
  EmptyState,
  PageIntro,
  Panel,
  SampleNotice,
  SectionTitle,
  StatusPill,
  usePurchase,
} from "@/components/dashboard/parts";
import { smsOffers } from "@/data/catalog";
import { btn, field, formatNaira } from "@/lib/ui-kit";

type Search = { country?: string; service?: string };

export const Route = createFileRoute("/_authenticated/dashboard/virtual-sms")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    ...(typeof search["country"] === "string" && search["country"] ? { country: search["country"] } : {}),
    ...(typeof search["service"] === "string" && search["service"] ? { service: search["service"] } : {}),
  }),
  component: SmsPage,
});

const countries = Array.from(new Set(smsOffers.map((offer) => offer.country)));
const platforms = Array.from(new Set(smsOffers.map((offer) => offer.service)));

function SmsPage() {
  const { country = "", service = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const purchase = usePurchase();

  const update = (next: Search) => {
    void navigate({
      to: ".",
      replace: true,
      search: {
        ...(next.country ? { country: next.country } : {}),
        ...(next.service ? { service: next.service } : {}),
      },
    });
  };

  const offers = smsOffers.filter(
    (offer) => (!country || offer.country === country) && (!service || offer.service === service),
  );

  return (
    <div className="space-y-8">
      <PageIntro
        title="Virtual SMS"
        text="Access virtual numbers for supported online verification services."
      />

      <Panel>
        <SectionTitle>Your active numbers</SectionTitle>
        <EmptyState
          icon={MessageSquareOff}
          title="No active numbers"
          text="Numbers you buy appear here with their verification status."
        />
      </Panel>

      <section>
        <SectionTitle>Browse numbers</SectionTitle>
        <SampleNotice />
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-foreground">
            Country
            <select
              value={country}
              onChange={(event) => update({ country: event.target.value, service })}
              className={`${field} mt-1.5`}
            >
              <option value="">All countries</option>
              {countries.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-foreground">
            Platform or service
            <select
              value={service}
              onChange={(event) => update({ country, service: event.target.value })}
              className={`${field} mt-1.5`}
            >
              <option value="">All services</option>
              {platforms.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>

        {offers.length === 0 ? (
          <EmptyState
            icon={MessageSquareOff}
            title="No numbers match"
            text="Try a different country or service."
          />
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {offers.map((offer) => (
              <li
                key={offer.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 p-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto_auto] sm:px-6"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">{offer.service}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {offer.country} · {offer.type}
                  </p>
                </div>
                <div className="justify-self-end sm:justify-self-start">
                  <StatusPill ok={offer.available}>{offer.available ? "Available" : "Unavailable"}</StatusPill>
                </div>
                <p className="font-display text-lg font-bold text-foreground">{formatNaira(offer.price)}</p>
                <button
                  type="button"
                  disabled={!offer.available}
                  onClick={() => purchase(`${offer.service} number (${offer.country})`)}
                  className={btn("outline", "sm", "justify-self-end")}
                >
                  Purchase
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
