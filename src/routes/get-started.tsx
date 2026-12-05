import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/site/AuthForm";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/get-started")({
  head: () => seo("Get Started — EspritAccess", "Create your EspritAccess account and reach every service from one place."),
  component: () => <AuthForm mode="sign-up" />,
});
