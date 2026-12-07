import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { AuthShell } from "@/components/site/AuthShell";
import { Notice, type NoticeState } from "@/components/site/Notice";
import { supabase } from "@/integrations/supabase/client";
import { seo } from "@/lib/seo";
import { btn, field } from "@/lib/ui-kit";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      ...seo("Choose a New Password — EspritAccess", "Set a new password for your EspritAccess account.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  // "checking" until we know whether the emailed link opened a valid reset session.
  const [state, setState] = useState<"checking" | "ready" | "invalid">("checking");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<NoticeState>(null);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setState(data.session ? "ready" : "invalid"));
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    if (password !== String(form.get("confirm") ?? "")) {
      return setNotice({ ok: false, text: "The two passwords don't match." });
    }
    setNotice(null);
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setNotice({ ok: false, text: error.message });
    void navigate({ to: "/dashboard", replace: true });
  }

  return (
    <AuthShell title="Choose a new password" text="Pick a password you haven't used before.">
      {state === "checking" && (
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground" role="status">
          <Loader2 className="size-4 animate-spin" />
          Checking your reset link…
        </p>
      )}
      {state === "invalid" && (
        <div className="mt-6 space-y-4">
          <Notice notice={{ ok: false, text: "This reset link is invalid or has expired." }} />
          <Link to="/auth" search={{ mode: "forgot" }} className={btn("primary", "md", "w-full")}>
            Request a new link
          </Link>
        </div>
      )}
      {state === "ready" && (
        <form className="mt-6 space-y-4" onSubmit={(event) => void onSubmit(event)}>
          <label className="block text-sm font-medium text-foreground">
            New password
            <input name="password" type="password" autoComplete="new-password" required minLength={8} className={`${field} mt-1.5`} />
          </label>
          <label className="block text-sm font-medium text-foreground">
            Confirm new password
            <input name="confirm" type="password" autoComplete="new-password" required minLength={8} className={`${field} mt-1.5`} />
          </label>
          <Notice notice={notice} />
          <button type="submit" disabled={busy} className={btn("primary", "md", "w-full")}>
            {busy && <Loader2 className="size-4 animate-spin" />}
            {busy ? "Saving…" : "Save new password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
