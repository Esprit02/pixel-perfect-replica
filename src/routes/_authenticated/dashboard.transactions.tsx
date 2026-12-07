import { createFileRoute, Link } from "@tanstack/react-router";
import { Receipt } from "lucide-react";
import { EmptyState, PageIntro, Panel } from "@/components/dashboard/parts";
import { btn } from "@/lib/ui-kit";

export const Route = createFileRoute("/_authenticated/dashboard/transactions")({
  component: Page,
});

const columns = ["Reference", "Product or service", "Amount", "Date", "Payment status"];

function Page() {
  return (
    <div>
      <PageIntro title="Transaction History" text="A record of every payment on your account." />
      <Panel className="p-0 sm:p-0">
        <ul className="hidden border-b border-border px-6 py-3 text-xs font-semibold tracking-wider text-subtle uppercase md:grid md:grid-cols-5 md:gap-4">
          {columns.map((column) => (
            <li key={column}>{column}</li>
          ))}
        </ul>
        <div className="p-5 sm:p-6">
          <EmptyState
            icon={Receipt}
            title="No transactions yet"
            text="Your payment records appear here once you make a purchase."
            action={
              <Link to="/dashboard" className={btn("outline", "sm")}>
                Browse services
              </Link>
            }
          />
        </div>
      </Panel>
    </div>
  );
}
