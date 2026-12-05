import { Link } from "@tanstack/react-router";
import { ArrowRight, Globe, Mail, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { services, SUPPORT_EMAIL, WEBSITE } from "@/data/services";
import { btn } from "@/lib/ui-kit";

const nav = [
  { to: "/", label: "Home" },
  { to: "/vpn", label: "VPN" },
  { to: "/virtual-sms", label: "Virtual SMS" },
  { to: "/digital-library", label: "Digital Library" },
  { to: "/digital-tools", label: "Digital Tools" },
  { to: "/about", label: "About" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="EspritAccess home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/sign-in" className={btn("ghost", "sm")}>
            Sign In
          </Link>
          <Link to="/get-started" className={btn("primary", "sm")}>
            Get Started
          </Link>
        </div>
        <button
          type="button"
          className={btn("ghost", "sm", "size-11 px-0 lg:hidden")}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div className="animate-fade border-t border-border bg-background px-4 pt-2 pb-5 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-muted-foreground"
                activeProps={{ className: "text-brand" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link to="/sign-in" className={btn("outline")} onClick={() => setOpen(false)}>
              Sign In
            </Link>
            <Link to="/get-started" className={btn("primary")} onClick={() => setOpen(false)}>
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            One gateway to secure VPN connections, virtual numbers, digital resources and online tools — paid for
            conveniently in Naira.
          </p>
          <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-brand">THINK DIGITAL. GO BEYOND.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Services</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={s.to} className="transition-colors hover:text-brand">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Company</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="transition-colors hover:text-brand">
                About
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="transition-colors hover:text-brand">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="transition-colors hover:text-brand">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Support</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center gap-2 break-all transition-colors hover:text-brand"
              >
                <Mail className="size-4 shrink-0" />
                {SUPPORT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href={`https://${WEBSITE}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-brand"
              >
                <Globe className="size-4 shrink-0" />
                {WEBSITE}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-subtle sm:px-6">
          © {new Date().getFullYear()} EspritAccess. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="animate-fade flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-card px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
        <div className="ambient-emerald absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2" />
        <div className="ambient-ember absolute -right-24 -bottom-32 size-80" />
        <div className="relative">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Ready to Go Beyond?</h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Your next digital experience starts here.
          </p>
          <Link to="/get-started" className={btn("primary", "lg", "mt-8")}>
            Create Your Account
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Small uppercase label that opens a section. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-brand uppercase">
      <span className="h-px w-6 bg-primary" />
      {children}
    </p>
  );
}

/** Simple text page (policies). */
export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-extrabold text-foreground">{title}</h1>
        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </SiteLayout>
  );
}
