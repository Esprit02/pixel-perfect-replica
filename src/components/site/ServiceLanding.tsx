import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import type { Service } from "@/data/services";
import { btn } from "@/lib/ui-kit";
import { CtaBand, Eyebrow, SiteLayout } from "./SiteLayout";

/** Public page for one service. `children` adds service-specific content below the intro. */
export function ServiceLanding({ service, children }: { service: Service; children?: ReactNode }) {
  const Icon = service.icon;
  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-grid absolute inset-0" />
        <div className="ambient-emerald absolute -top-40 -left-32 size-[34rem]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
          <div className="animate-rise">
            <Eyebrow>EspritAccess service</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold text-foreground sm:text-5xl">{service.name}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{service.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth" search={{ mode: "signup" }} className={btn("primary", "lg")}>
                Get Started
                <ArrowRight className="size-4" />
              </Link>
              <Link to={service.dashboardTo} className={btn("outline", "lg")}>
                Open in dashboard
              </Link>
            </div>
          </div>
          <div className="animate-rise rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8" style={{ animationDelay: "120ms" }}>
            <span className="flex size-14 items-center justify-center rounded-xl bg-primary/12 text-brand">
              <Icon className="size-7" />
            </span>
            <ul className="mt-6 space-y-4">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-brand" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {children}
      <CtaBand />
    </SiteLayout>
  );
}
