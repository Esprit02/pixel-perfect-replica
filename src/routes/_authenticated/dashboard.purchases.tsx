import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { EmptyState, PageIntro, Panel } from "@/components/dashboard/parts";
import { btn } from "@/lib/ui-kit";

export const Route = createFileRoute("/_authenticated/dashboard/purchases")({
  component: Page,
});

const columns = ["Product", "Purchase date", "Amount", "Status", "Access"];

function Page() {
  return (
    <div>
      <PageIntro title="My Purchases" text="Your purchased services and digital products." />
      <Panel className="p-0 sm:p-0">
        <ul className="hidden border-b border-border px-6 py-3 text-xs font-semibold tracking-wider text-subtle uppercase md:grid md:grid-cols-5 md:gap-4">
          {columns.map((column) => (
            <li key={column}>{column}</li>
          ))}
        </ul>
        <div className="p-5 sm:p-6">
          <EmptyState
            icon={ShoppingBag}
            title="No purchases yet"
            text="Services and products you buy are listed here with their access or download links."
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
