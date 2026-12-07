import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, LogOut, Moon, Sun } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { PageIntro, Panel, SectionTitle } from "@/components/dashboard/parts";
import { Notice, type NoticeState } from "@/components/site/Notice";
import { useAccount, useSignOut } from "@/hooks/use-account";
import { useTheme } from "@/hooks/use-theme";
import { supabase } from "@/integrations/supabase/client";
import { btn, field } from "@/lib/ui-kit";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/dashboard/settings")({
  component: SettingsPage,
});

/** A settings form that shows its own saving state and result message. */
function SettingsForm({
  submitLabel,
  onSave,
  children,
}: {
  submitLabel: string;
  onSave: (form: FormData) => Promise<NoticeState>;
  children: ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<NoticeState>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setNotice(null);
    setBusy(true);
    const result = await onSave(new FormData(formElement));
    setBusy(false);
    setNotice(result);
  }

  return (
    <form className="max-w-md space-y-4" onSubmit={(event) => void onSubmit(event)}>
      {children}
      <Notice notice={notice} />
      <button type="submit" disabled={busy} className={btn("primary", "md")}>
        {busy && <Loader2 className="size-4 animate-spin" />}
        {busy ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}

const label = "block text-sm font-medium text-foreground";

function SettingsPage() {
  const { user, fullName } = useAccount();
  const { theme, setTheme } = useTheme();
  const queryClient = useQueryClient();
  const signOut = useSignOut();

  return (
    <div className="space-y-6">
      <PageIntro title="Settings" text="Manage your personal details, password and preferences." />

      <Panel>
        <SectionTitle>Personal information</SectionTitle>
        <SettingsForm
          key={fullName}
          submitLabel="Save name"
          onSave={async (form) => {
            const name = String(form.get("name") ?? "").trim();
            if (!name) return { ok: false, text: "Please enter your name." };
            const { error } = await supabase.from("profiles").upsert({ id: user.id, full_name: name });
            if (error) return { ok: false, text: "Your name couldn't be saved. Please try again." };
            await queryClient.invalidateQueries({ queryKey: ["profile", user.id] });
            return { ok: true, text: "Your name has been updated." };
          }}
        >
          <label className={label}>
            Full name
            <input name="name" defaultValue={fullName} autoComplete="name" required maxLength={100} className={`${field} mt-1.5`} />
          </label>
        </SettingsForm>
      </Panel>

      <Panel>
        <SectionTitle>Email address</SectionTitle>
        <SettingsForm
          submitLabel="Change email"
          onSave={async (form) => {
            const email = String(form.get("email") ?? "").trim();
            if (email === user.email) return { ok: false, text: "That's already your email address." };
            const { error } = await supabase.auth.updateUser({ email });
            if (error) return { ok: false, text: error.message };
            return { ok: true, text: `We've sent a confirmation link to ${email}. Your email changes once you open it.` };
          }}
        >
          <label className={label}>
            Email address
            <input name="email" type="email" defaultValue={user.email} autoComplete="email" required className={`${field} mt-1.5`} />
          </label>
        </SettingsForm>
      </Panel>

      <Panel>
        <SectionTitle>Password</SectionTitle>
        <SettingsForm
          submitLabel="Change password"
          onSave={async (form) => {
            const password = String(form.get("password") ?? "");
            if (password !== String(form.get("confirm") ?? "")) {
              return { ok: false, text: "The two new passwords don't match." };
            }
            const { error } = await supabase.auth.updateUser({
              password,
              current_password: String(form.get("current") ?? ""),
            });
            if (error) return { ok: false, text: error.message };
            return { ok: true, text: "Your password has been changed." };
          }}
        >
          <label className={label}>
            Current password
            <input name="current" type="password" autoComplete="current-password" required className={`${field} mt-1.5`} />
          </label>
          <label className={label}>
            New password
            <input name="password" type="password" autoComplete="new-password" required minLength={8} className={`${field} mt-1.5`} />
          </label>
          <label className={label}>
            Confirm new password
            <input name="confirm" type="password" autoComplete="new-password" required minLength={8} className={`${field} mt-1.5`} />
          </label>
        </SettingsForm>
      </Panel>

      <Panel>
        <SectionTitle>Theme preference</SectionTitle>
        <div className="grid max-w-md grid-cols-2 gap-3">
          {(
            [
              { value: "dark", label: "Dark", icon: Moon },
              { value: "light", label: "Light", icon: Sun },
            ] as const
          ).map(({ value, label: name, icon: Icon }) => (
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
              {name}
            </button>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle>Sign out</SectionTitle>
        <p className="mb-4 text-sm text-muted-foreground">Signed in as {user.email}.</p>
        <button type="button" onClick={() => void signOut()} className={btn("outline", "md")}>
          <LogOut className="size-4" />
          Sign Out
        </button>
      </Panel>
    </div>
  );
}
