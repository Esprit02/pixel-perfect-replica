import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { services } from "@/data/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/digital-library")({
  head: () => seo("Digital Library — EspritAccess", "Practical ebooks, courses, templates and digital resources, with prices in Naira."),
  component: Page,
});

function Page() {
  return <ServiceLanding service={services[2]} />;
}
