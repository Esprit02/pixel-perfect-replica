import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { services } from "@/data/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/digital-tools")({
  head: () => seo("Digital Tools — EspritAccess", "AI tools, software and digital subscriptions with simple local payment."),
  component: Page,
});

function Page() {
  return <ServiceLanding service={services[3]} />;
}
