import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { services } from "@/data/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/virtual-sms")({
  head: () => seo("Virtual SMS — EspritAccess", "Virtual numbers for supported online verification services, with prices in Naira."),
  component: Page,
});

function Page() {
  return <ServiceLanding service={services[1]} />;
}
