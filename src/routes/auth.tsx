import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { AuthShell, GoogleButton } from "@/components/site/AuthShell";
import { Notice, type NoticeState } from "@/components/site/Notice";
import { useSession } from "@/hooks/use-session";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { seo } from "@/lib/seo";
import { btn, field } from "@/lib/ui-kit";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { mode?: "signup" | "forgot" } => {
    const mode = search["mode"];
    return mode === "signup" || mode === "forgot" ? { mode } : {};
  },
  head: () =>
    seo("Sign In — EspritAccess", "Sign in or create your EspritAccess account to reach every service from one place."),
  component: AuthPage,
});

const copy = {
  signin: { title: "Welcome back", text: "Sign in to your digital access workspace.", action: "Sign In" },
  signup: { title: "Create your account", text: "One account for every EspritAccess service.", action: "Create Your Account" },
  forgot: { title: "Reset your password", text: "Enter your email and we'll send you a reset link.", action: "Send reset link" },
};

function friendly(message: string) {
  if (/invalid login credentials/i.test(message)) return "That email and password don't match. Please try again.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email first — check your inbox for the link.";
  if (/already registered/i.test(message)) return "An account with this email already exists. Sign in instead.";
  return message;
}

function AuthPage() {
  const { mode = "signin" } = Route.useSearch();
  const navigate = useNavigate();
  const session = useSession();
  const [busy, setBusy] = useState<"form" | "google" | null>(null);
  const [notice, setNotice] = useState<NoticeState>(null);
  const signedIn = Boolean(session.data);

  // Already signed in (or just returned from Google): go straight to the dashboard.
  useEffect(() => {
    if (signedIn) void navigate({ to: "/dashboard", replace: true });
  }, [signedIn, navigate]);

  useEffect(() => setNotice(null), [mode]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    setNotice(null);
    setBusy("form");
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return setNotice({ ok: false, text: friendly(error.message) });
        void navigate({ to: "/dashboard", replace: true });
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth`,
            data: { full_name: String(form.get("name") ?? "").trim() },
          },
        });
        if (error) return setNotice({ ok: false, text: friendly(error.message) });
        if (data.session) return void navigate({ to: "/dashboard", replace: true });
        if (data.user?.identities?.length === 0) {
          return setNotice({ ok: false, text: "An account with this email already exists. Sign in instead." });
        }
        setNotice({ ok: true, text: `Almost there — we've sent a confirmation link to ${email}. Open it to finish.` });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) return setNotice({ ok: false, text: friendly(error.message) });
        setNotice({ ok: true, text: `If an account exists for ${email}, a reset link is on its way.` });
      }
    } finally {
      setBusy(null);
    }
  }

  async function onGoogle() {
    setNotice(null);
    setBusy("google");
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) {
      setBusy(null);
      return setNotice({ ok: false, text: "Google sign-in didn't complete. Please try again." });
    }
    if (result.redirected) return;
    void navigate({ to: "/dashboard", replace: true });
  }

  const text = copy[mode];
  return (
    <AuthShell title={text.title} text={text.text}>
      {mode !== "forgot" && (
        <>
          <div className="mt-6">
            <GoogleButton busy={busy === "google"} onClick={() => void onGoogle()} />
          </div>
          <p className="my-5 flex items-center gap-3 text-xs text-subtle">
            <span className="h-px flex-1 bg-border" />
            or with email
            <span className="h-px flex-1 bg-border" />
          </p>
        </>
      )}
      <form className={mode === "forgot" ? "mt-6 space-y-4" : "space-y-4"} onSubmit={(event) => void onSubmit(event)}>
        {mode === "signup" && (
          <label className="block text-sm font-medium text-foreground">
            Full name
            <input name="name" autoComplete="name" required maxLength={100} className={`${field} mt-1.5`} />
          </label>
        )}
        <label className="block text-sm font-medium text-foreground">
          Email address
          <input name="email" type="email" autoComplete="email" required className={`${field} mt-1.5`} />
        </label>
        {mode !== "forgot" && (
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              {mode === "signin" && (
                <Link to="/auth" search={{ mode: "forgot" }} className="text-sm font-semibold text-brand hover:underline">
                  Forgot password?
                </Link>
              )}
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              required
              minLength={8}
              className={`${field} mt-1.5`}
            />
          </div>
        )}
        <Notice notice={notice} />
        <button type="submit" disabled={busy !== null} className={btn("primary", "md", "w-full")}>
          {busy === "form" ? <Loader2 className="size-4 animate-spin" /> : null}
          {busy === "form" ? "Please wait…" : text.action}
          {busy !== "form" && <ArrowRight className="size-4" />}
        </button>
      </form>
      <p className="mt-5 text-sm text-muted-foreground">
        {mode === "signin" ? "New to EspritAccess? " : mode === "signup" ? "Already have an account? " : "Remembered it? "}
        {mode === "signin" ? (
          <Link to="/auth" search={{ mode: "signup" }} className="font-semibold text-brand hover:underline">
            Get started
          </Link>
        ) : (
          <Link to="/auth" className="font-semibold text-brand hover:underline">
            Sign in
          </Link>
        )}
      </p>
    </AuthShell>
  );
}
