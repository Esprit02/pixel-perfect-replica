import { createFileRoute, Link } from "@tanstack/react-router";
import { LogIn, Moon, Sun } from "lucide-react";
import { PageIntro, Panel, SectionTitle } from "@/components/dashboard/parts";
import { useTheme } from "@/hooks/use-theme";
import { btn, field } from "@/lib/ui-kit";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="space-y-6">
      <PageIntro title="Settings" text="Manage your personal details, password and preferences." />

      <Panel>
        <SectionTitle>Account</SectionTitle>
        <p className="text-sm text-muted-foreground">
          You're not signed in. Sign in to edit your personal information, email address and password.
        </p>
        <fieldset disabled className="mt-5 grid gap-4 opacity-60 sm:grid-cols-2">
          <label className="block text-sm font-medium text-foreground">
            Full name
            <input className={`${field} mt-1.5`} />
          </label>
          <label className="block text-sm font-medium text-foreground">
            Email address
            <input type="email" className={`${field} mt-1.5`} />
          </label>
          <label className="block text-sm font-medium text-foreground">
            New password
            <input type="password" className={`${field} mt-1.5`} />
          </label>
          <label className="block text-sm font-medium text-foreground">
            Confirm new password
            <input type="password" className={`${field} mt-1.5`} />
          </label>
        </fieldset>
        <Link to="/sign-in" className={btn("primary", "md", "mt-6")}>
          <LogIn className="size-4" />
          Sign In
        </Link>
      </Panel>

      <Panel>
        <SectionTitle>Theme preference</SectionTitle>
        <div className="grid max-w-md grid-cols-2 gap-3">
          {(
            [
              { value: "dark", label: "Dark", icon: Moon },
              { value: "light", label: "Light", icon: Sun },
            ] as const
          ).map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => setTheme(value)}
              className={cn(
                "flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors",
                theme === value
                  ? "border-primary/50 bg-primary/12 text-brand"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </Panel>
    </div>
  );
}
