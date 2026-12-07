import { createFileRoute } from "@tanstack/react-router";
import { Chip, PageIntro, SampleNotice, StatusPill, usePurchase } from "@/components/dashboard/parts";
import { categoriesOf, tools } from "@/data/catalog";
import { btn, formatNaira } from "@/lib/ui-kit";

type SearchParams = { category?: string };

export const Route = createFileRoute("/_authenticated/dashboard/tools")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    ...(typeof search["category"] === "string" && search["category"] ? { category: search["category"] } : {}),
  }),
  component: ToolsPage,
});

const categories = categoriesOf(tools);

function ToolsPage() {
  const { category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const purchase = usePurchase();
  const select = (name: string) =>
    void navigate({ to: ".", replace: true, search: name ? { category: name } : {} });

  const shown = tools.filter((tool) => !category || tool.category === category);

  return (
    <div>
      <PageIntro title="Digital Tools" text="Explore useful AI tools, software and digital subscriptions." />
      <SampleNotice />
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        <Chip active={!category} onClick={() => select("")}>
          All
        </Chip>
        {categories.map((name) => (
          <Chip key={name} active={category === name} onClick={() => select(name)}>
            {name}
          </Chip>
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((tool) => (
          <li key={tool.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold tracking-[0.16em] text-ember uppercase">{tool.category}</span>
              <StatusPill ok={tool.available}>{tool.available ? "Available" : "Unavailable"}</StatusPill>
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground">{tool.name}</h3>
            <p className="mt-1 mb-5 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
            <div className="mt-auto flex items-end justify-between gap-3">
              <p>
                <span className="font-display text-xl font-bold text-foreground">{formatNaira(tool.price)}</span>
                <span className="text-sm text-muted-foreground"> / {tool.period}</span>
              </p>
              <button
                type="button"
                disabled={!tool.available}
                onClick={() => purchase(tool.name)}
                className={btn("outline", "sm")}
              >
                Purchase
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
