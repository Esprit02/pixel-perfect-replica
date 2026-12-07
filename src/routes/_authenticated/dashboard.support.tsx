import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Globe, Mail } from "lucide-react";
import { PageIntro, Panel } from "@/components/dashboard/parts";
import { SUPPORT_EMAIL, WEBSITE } from "@/data/services";
import { btn } from "@/lib/ui-kit";

export const Route = createFileRoute("/_authenticated/dashboard/support")({
  component: SupportPage,
});

const faqs = [
  {
    q: "Where do I find what I've bought?",
    a: "Everything you purchase is listed under My Purchases, and each payment under Transaction History.",
  },
  {
    q: "How do I change my password?",
    a: "Open Settings and use the Password section. If you've forgotten it, sign out and choose \"Forgot password?\" on the sign-in page.",
  },
  {
    q: "How do I update my name or email?",
    a: "Open Settings. A change of email takes effect once you open the confirmation link we send to the new address.",
  },
  {
    q: "What should I include when I contact support?",
    a: "The email on your account, the service involved and, for payments, the transaction reference. It helps us answer faster.",
  },
];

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

      <Panel className="mt-4">
        <h3 className="text-lg font-bold text-foreground">Common questions</h3>
        <div className="mt-3 divide-y divide-border">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                {faq.q}
                <ChevronDown className="size-4 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </Panel>
    </div>
  );
}
