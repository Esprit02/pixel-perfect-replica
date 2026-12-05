import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { LogoMark } from "@/components/brand/Logo";
import { btn, field } from "@/lib/ui-kit";
import { SiteLayout } from "./SiteLayout";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const signUp = mode === "sign-up";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Accounts are not connected in this project yet: never pretend a sign-in succeeded.
    toast.info("Accounts aren't connected yet", {
      description: "Nothing was submitted. You can still look around the dashboard.",
    });
  }

  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="ambient-emerald absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2" />
        <div className="relative mx-auto max-w-md px-4 py-14 sm:py-20">
          <div className="animate-rise rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <LogoMark className="size-11" />
            <h1 className="mt-5 text-2xl font-extrabold text-foreground">
              {signUp ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {signUp ? "One account for every EspritAccess service." : "Sign in to your digital access workspace."}
            </p>
            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              {signUp && (
                <label className="block text-sm font-medium text-foreground">
                  Full name
                  <input name="name" autoComplete="name" required className={`${field} mt-1.5`} />
                </label>
              )}
              <label className="block text-sm font-medium text-foreground">
                Email address
                <input name="email" type="email" autoComplete="email" required className={`${field} mt-1.5`} />
              </label>
              <label className="block text-sm font-medium text-foreground">
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete={signUp ? "new-password" : "current-password"}
                  required
                  minLength={8}
                  className={`${field} mt-1.5`}
                />
              </label>
              <button type="submit" className={btn("primary", "md", "w-full")}>
                {signUp ? "Create Your Account" : "Sign In"}
                <ArrowRight className="size-4" />
              </button>
            </form>
            <p className="mt-5 text-sm text-muted-foreground">
              {signUp ? "Already have an account? " : "New to EspritAccess? "}
              <Link to={signUp ? "/sign-in" : "/get-started"} className="font-semibold text-brand hover:underline">
                {signUp ? "Sign in" : "Get started"}
              </Link>
            </p>
          </div>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            <Link to="/dashboard" className="font-semibold text-foreground hover:text-brand">
              Preview the dashboard →
            </Link>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
