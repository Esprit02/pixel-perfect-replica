import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail } from "lucide-react";
import { PageIntro, Panel } from "@/components/dashboard/parts";
import { SUPPORT_EMAIL, WEBSITE } from "@/data/services";
import { btn } from "@/lib/ui-kit";

export const Route = createFileRoute("/dashboard/support")({
  component: SupportPage,
});

function SupportPage() {
  return (
    <div>
      <PageIntro title="Help & Support" text="Need a hand with a service or a payment? We're here to help." />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <Mail className="size-5 text-brand" />
          <h3 className="mt-4 text-lg font-bold text-foreground">Email support</h3>
          <p className="mt-1 text-sm break-all text-muted-foreground">{SUPPORT_EMAIL}</p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className={btn("primary", "sm", "mt-5")}>
            Send an email
          </a>
        </Panel>
        <Panel>
          <Globe className="size-5 text-ember" />
          <h3 className="mt-4 text-lg font-bold text-foreground">Website</h3>
          <p className="mt-1 text-sm text-muted-foreground">{WEBSITE}</p>
          <a href={`https://${WEBSITE}`} className={btn("outline", "sm", "mt-5")}>
            Visit website
          </a>
        </Panel>
      </div>
    </div>
  );
}
