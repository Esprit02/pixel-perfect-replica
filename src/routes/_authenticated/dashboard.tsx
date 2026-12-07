import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { LogOut, Menu, PanelLeft, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AmbientLights, Logo } from "@/components/brand/Logo";
import { dashboardNav } from "@/components/dashboard/nav";
import { Notifications } from "@/components/dashboard/Notifications";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { useAccount, useSignOut } from "@/hooks/use-account";
import { seo } from "@/lib/seo";
import { btn, field } from "@/lib/ui-kit";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      ...seo("Dashboard — EspritAccess", "Your EspritAccess digital access workspace.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardLayout,
});

function initials(name: string, email: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  const letters = parts.length ? parts.slice(0, 2).map((part) => part.charAt(0)) : [email.charAt(0)];
  return letters.join("").toUpperCase();
}

function Avatar({ className }: { className?: string }) {
  const { user, fullName } = useAccount();
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-xs font-bold text-brand",
        className,
      )}
    >
      {initials(fullName, user.email)}
    </span>
  );
}

/** Jump to any dashboard page by name. */
function QuickSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = term ? dashboardNav.filter((item) => item.label.toLowerCase().includes(term)) : [];
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
      <input
        type="search"
        aria-label="Quick access"
        placeholder="Quick access…"
        autoFocus={autoFocus}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className={`${field} h-10 pl-9`}
      />
      {term && (
        <div className="absolute top-12 right-0 left-0 z-10 rounded-xl border border-border bg-popover p-1.5 shadow-card">
          {matches.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">No matching page.</p>}
          {matches.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setQuery("")}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-card"
            >
              <Icon className="size-4 text-brand" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Sidebar({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { user, fullName } = useAccount();
  const signOut = useSignOut();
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
          <Avatar />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{fullName || "Your account"}</p>
              <p className="truncate text-xs text-subtle">{user.email}</p>
            </div>
          )}
        </div>
        <button
          type="button"
          title={collapsed ? "Sign Out" : undefined}
          onClick={() => void signOut()}
          className={cn(btn("ghost", "sm"), "mt-2 w-full", collapsed ? "px-0" : "justify-start")}
        >
          <LogOut className="size-4" />
          {!collapsed && "Sign Out"}
        </button>
      </div>
    </div>
  );
}

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const { user } = useAccount();
  const pathname = useLocation({ select: (location) => location.pathname }).replace(/\/$/, "");

  useEffect(() => {
    setDrawer(false);
    setSearch(false);
  }, [pathname]);

  const title = dashboardNav.find((item) => item.to === pathname)?.label ?? "Overview";

  return (
    <div className="flex min-h-screen">
      <AmbientLights />
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-border bg-card/85 backdrop-blur-md transition-[width] duration-300 lg:block",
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
        <header className="sticky top-0 z-30 border-b border-border bg-background/75 backdrop-blur-md">
          <div className="flex h-16 items-center gap-1 px-3 sm:gap-2 sm:px-6">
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
            <h1 className="min-w-0 flex-1 truncate px-1 text-lg font-bold text-foreground">{title}</h1>

            <div className="hidden w-64 md:block">
              <QuickSearch key={pathname} />
            </div>
            <button
              type="button"
              aria-label="Search"
              aria-expanded={search}
              className={btn("ghost", "sm", "size-10 px-0 md:hidden")}
              onClick={() => setSearch((value) => !value)}
            >
              <Search className="size-5" />
            </button>
            <Notifications userId={user.id} />
            <ThemeToggle />
            <Link to="/dashboard/settings" aria-label="Your profile" className="ml-1">
              <Avatar />
            </Link>
          </div>
          {search && (
            <div className="animate-fade border-t border-border px-3 py-2.5 md:hidden">
              <QuickSearch autoFocus />
            </div>
          )}
        </header>

        <main key={pathname} className="animate-fade mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
