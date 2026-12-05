import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/site/AuthForm";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sign-in")({
  head: () => seo("Sign In — EspritAccess", "Sign in to your EspritAccess digital access workspace."),
  component: () => <AuthForm mode="sign-in" />,
});
