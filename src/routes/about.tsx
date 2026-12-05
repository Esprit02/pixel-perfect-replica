import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { CtaBand, Eyebrow, SiteLayout } from "@/components/site/SiteLayout";
import { SUPPORT_EMAIL } from "@/data/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About — EspritAccess",
      "EspritAccess is a Nigerian digital-access platform bringing VPN, virtual numbers, digital resources and online tools together.",
    ),
  component: About,
});

const values = [
  { title: "Trust", text: "Clear prices, honest records and no surprises." },
  { title: "Technology", text: "Modern digital services, brought together carefully." },
  { title: "Accessibility", text: "Built for customers who pay locally, in Naira." },
  { title: "Convenience", text: "One account and one dashboard for everything." },
];

function About() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-grid absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-4 text-4xl font-extrabold text-foreground sm:text-5xl">
            A Nigerian gateway to the digital world.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            EspritAccess is a digital-access platform. We make secure VPN connections, virtual numbers, digital
            resources and essential online tools easier to get — with convenient local payment and a single place to
            manage it all.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <li key={value.title} className="bg-background p-6">
              <span className="font-display text-sm font-bold text-subtle">0{i + 1}</span>
              <h2 className="mt-3 text-xl font-bold text-foreground">{value.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-10 inline-flex items-center gap-2 break-all text-sm font-semibold text-brand hover:underline"
        >
          <Mail className="size-4 shrink-0" />
          {SUPPORT_EMAIL}
        </a>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
