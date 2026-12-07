import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Headset,
  LayoutDashboard,
  Lock,
  MousePointerClick,
  Wallet,
  Zap,
} from "lucide-react";
import { HeroVisual } from "@/components/site/HeroVisual";
import { CtaBand, Eyebrow, SiteLayout } from "@/components/site/SiteLayout";
import { services } from "@/data/services";
import { seo } from "@/lib/seo";
import { btn } from "@/lib/ui-kit";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    ...seo(
      "EspritAccess — Your Digital World. Without Limits.",
      "Access secure VPN connections, virtual numbers, digital resources and essential online tools from one platform, paid for in Naira.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "EspritAccess",
          url: "https://espritaccess.com.ng",
          slogan: "Think Digital. Go Beyond.",
          email: "Espritaccess360@gmail.com",
          areaServed: "NG",
        }),
      },
    ],
  }),
  component: Index,
});

const highlights = [
  { icon: Wallet, title: "Convenient local payment", text: "Pay in Nigerian Naira, the way you already pay." },
  { icon: Zap, title: "Simple access and delivery", text: "Choose a service and receive it in your account." },
  { icon: Lock, title: "Secure digital services", text: "Services chosen with your privacy and safety in mind." },
  { icon: LayoutDashboard, title: "Centralised dashboard", text: "Every purchase and service in one place." },
];

const steps = [
  "Create your EspritAccess account.",
  "Select the digital service you need.",
  "Pay conveniently and access your service.",
];

const reasons = [
  { icon: MousePointerClick, title: "Convenience", text: "Four kinds of digital service behind a single sign-in." },
  { icon: Wallet, title: "Accessibility", text: "Local payment removes the usual barriers to getting online services." },
  { icon: Headset, title: "Reliable support", text: "Real help by email whenever you need it." },
  { icon: LayoutDashboard, title: "Centralised platform", text: "Track purchases, payments and access from one dashboard." },
];

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="ambient-emerald absolute -top-48 -left-40 size-[40rem]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-24">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/8 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-brand">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-primary" />
              THINK DIGITAL. GO BEYOND.
            </p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold text-foreground sm:text-6xl lg:text-[4.25rem]">
              Your Digital World. <span className="text-brand">Without Limits.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Access secure VPN connections, virtual numbers, digital resources and essential online tools — all from
              one convenient platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth" search={{ mode: "signup" }} className={btn("primary", "lg")}>
                Get Started
                <ArrowRight className="size-4" />
              </Link>
              <a href="#services" className={btn("outline", "lg")}>
                Explore Services
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Pay in Naira", "Secure access", "One dashboard"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-ember" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-rise" style={{ animationDelay: "150ms" }}>
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* Trust and value */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:py-20">
          <div>
            <Eyebrow>One gateway</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">
              Everything You Need. One Gateway.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              EspritAccess makes digital services easier to reach — especially if you prefer to pay conveniently and
              locally in Nigerian Naira. No juggling of separate sites: your services live together in one account.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-background p-6">
                <Icon className="size-5 text-brand" />
                <h3 className="mt-4 font-semibold tracking-normal text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-20">
        <Eyebrow>Services</Eyebrow>
        <h2 className="mt-4 max-w-2xl text-3xl font-extrabold text-foreground sm:text-4xl">
          Four services. One account.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon;
            const ember = i === 1 || i === 2;
            return (
              <Link
                key={service.slug}
                to={service.to}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card sm:p-8"
              >
                <div
                  className={cn(
                    "absolute -top-24 -right-24 size-64 opacity-60 transition-opacity duration-300 group-hover:opacity-100",
                    ember ? "ambient-ember" : "ambient-emerald",
                  )}
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span
                      className={cn(
                        "flex size-12 items-center justify-center rounded-xl",
                        ember ? "bg-ember/12 text-ember" : "bg-primary/12 text-brand",
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                    <span className="font-display text-sm font-bold text-subtle">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-foreground">{service.name}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Explore Service
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">Three steps to access.</h2>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            <div className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-linear-to-r from-primary/60 via-primary/20 to-ember/60 md:block" />
            {steps.map((step, i) => (
              <li key={step} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-background font-display text-base font-bold text-brand">
                  {i + 1}
                </span>
                <p className="max-w-xs pt-2.5 font-medium text-foreground md:pt-2">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why EspritAccess */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>Why EspritAccess?</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">Digital Access Made Simpler.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We bring the services you need online into one trusted place, and keep getting them straightforward.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 border-t border-border pt-6">
                <Icon className="mt-0.5 size-5 shrink-0 text-ember" />
                <div>
                  <h3 className="font-semibold tracking-normal text-foreground">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
