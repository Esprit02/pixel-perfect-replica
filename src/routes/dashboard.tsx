import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { Bell, LogIn, Menu, Moon, PanelLeft, Search, Sun, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { dashboardNav } from "@/components/dashboard/nav";
import { useTheme } from "@/hooks/use-theme";
import { seo } from "@/lib/seo";
import { btn, field } from "@/lib/ui-kit";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      ...seo("Dashboard — EspritAccess", "Your EspritAccess digital access workspace.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardLayout,
});

function Sidebar({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <Link
        to="/"
        aria-label="EspritAccess home"
        className={cn("flex h-16 shrink-0 items-center border-b border-border", collapsed ? "justify-center" : "px-5")}
      >
        <Logo showName={!collapsed} />
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Dashboard">
        {dashboardNav.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: true }}
            title={collapsed ? label : undefined}
            {...(onNavigate ? { onClick: onNavigate } : {})}
            className={cn(
              "flex h-11 items-center gap-3 rounded-lg border border-transparent text-sm font-medium text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground",
              collapsed ? "justify-center" : "px-3",
            )}
            activeProps={{ className: "!border-primary/30 !bg-primary/10 !text-brand" }}
          >
            <Icon className="size-[18px] shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </Link>
        ))}
      </nav>
      <div className="border-t border-border p-3">
        <div className={cn("flex items-center gap-3", collapsed ? "justify-center" : "px-2 py-1.5")}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-elevated text-muted-foreground">
            <UserRound className="size-4" />
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">Guest</p>
              <p className="truncate text-xs text-subtle">Not signed in</p>
            </div>
          )}
        </div>
        <Link
          to="/sign-in"
          title={collapsed ? "Sign In" : undefined}
          className={cn(btn("ghost", "sm"), "mt-2 w-full", collapsed ? "px-0" : "justify-start")}
        >
          <LogIn className="size-4" />
          {!collapsed && "Sign In"}
        </Link>
      </div>
    </div>
  );
}

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const [bell, setBell] = useState(false);
  const { theme, toggle } = useTheme();
  const pathname = useLocation({ select: (location) => location.pathname }).replace(/\/$/, "");

  useEffect(() => {
    setDrawer(false);
    setQuery("");
    setBell(false);
  }, [pathname]);

  const title = dashboardNav.find((item) => item.to === pathname)?.label ?? "Overview";
  const matches = query.trim()
    ? dashboardNav.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-border bg-card transition-[width] duration-300 lg:block",
          collapsed ? "w-[76px]" : "w-64",
        )}
      >
        <Sidebar collapsed={collapsed} />
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="animate-fade absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setDrawer(false)}
          />
          <div className="animate-slide-in relative h-full w-72 max-w-[85vw] border-r border-border bg-card">
            <Sidebar collapsed={false} onNavigate={() => setDrawer(false)} />
            <button
              type="button"
              aria-label="Close menu"
              className={btn("ghost", "sm", "absolute top-3.5 right-3 size-9 px-0")}
              onClick={() => setDrawer(false)}
            >
              <X className="size-5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-background/85 px-3 backdrop-blur-md sm:gap-3 sm:px-6">
          <button
            type="button"
            aria-label="Open menu"
            className={btn("ghost", "sm", "size-10 px-0 lg:hidden")}
            onClick={() => setDrawer(true)}
          >
            <Menu className="size-5" />
          </button>
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={btn("ghost", "sm", "hidden size-10 px-0 lg:inline-flex")}
            onClick={() => setCollapsed((value) => !value)}
          >
            <PanelLeft className="size-5" />
          </button>
          <h1 className="min-w-0 flex-1 truncate text-lg font-bold text-foreground">{title}</h1>

          <div className="relative hidden w-64 md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
            <input
              type="search"
              aria-label="Quick access"
              placeholder="Quick access…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className={`${field} h-10 pl-9`}
            />
            {query.trim() && (
              <div className="absolute top-12 right-0 left-0 rounded-xl border border-border bg-popover p-1.5 shadow-card">
                {matches.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">No matching page.</p>}
                {matches.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-card"
                  >
                    <Icon className="size-4 text-brand" />
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Notifications"
              aria-expanded={bell}
              className={btn("ghost", "sm", "size-10 px-0")}
              onClick={() => setBell((value) => !value)}
            >
              <Bell className="size-5" />
            </button>
            {bell && (
              <div className="animate-fade absolute top-12 right-0 w-64 rounded-xl border border-border bg-popover p-4 shadow-card">
                <p className="text-sm font-semibold text-foreground">Notifications</p>
                <p className="mt-1 text-sm text-muted-foreground">You have no notifications.</p>
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className={btn("ghost", "sm", "size-10 px-0")}
            onClick={toggle}
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <Link
            to="/dashboard/settings"
            aria-label="Your profile"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-brand"
          >
            <UserRound className="size-4" />
          </Link>
        </header>

        <main key={pathname} className="animate-fade mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
