import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/site/SiteLayout";
import { SUPPORT_EMAIL } from "@/data/services";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms of Service — EspritAccess", "The terms that apply when you use EspritAccess."),
  component: Page,
});

function Page() {
  return (
    <TextPage title="Terms of Service">
      <p>This page is being finalised and will be published here shortly.</p>
      <p>
        For any question in the meantime, write to{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="break-all font-semibold text-brand hover:underline">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </TextPage>
  );
}
