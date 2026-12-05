import { Info, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("rounded-2xl border border-border bg-card p-5 sm:p-6", className)}>{children}</section>;
}

export function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">{title}</h2>
      <p className="mt-1.5 max-w-2xl text-muted-foreground">{text}</p>
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 text-lg font-bold text-foreground">{children}</h3>;
}

/** Shown wherever real customer data does not exist yet. */
export function EmptyState({
  icon: Icon,
  title,
  text,
  action,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-10 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-elevated text-subtle">
        <Icon className="size-5" />
      </span>
      <p className="mt-4 font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Marks placeholder catalogue content so nobody mistakes it for the live store. */
export function SampleNotice() {
  return (
    <p className="mb-6 flex items-start gap-2.5 rounded-xl border border-ember/30 bg-ember/8 px-4 py-3 text-sm text-foreground">
      <Info className="mt-0.5 size-4 shrink-0 text-ember" />
      Sample catalogue shown for layout. Your real products and prices appear here once the store is connected.
    </p>
  );
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-9 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
        active
          ? "border-primary/50 bg-primary/12 text-brand"
          : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function StatusPill({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        ok ? "bg-primary/12 text-brand" : "bg-elevated text-subtle",
      )}
    >
      <span className={cn("size-1.5 rounded-full", ok ? "bg-primary" : "bg-subtle")} />
      {children}
    </span>
  );
}

/**
 * Single entry point for purchases. Payments are not connected yet, so this
 * only tells the customer nothing was charged; wire the real checkout here.
 */
export function usePurchase() {
  return (productName: string) => {
    toast.info("Payments aren't connected yet", {
      description: `${productName} was not purchased and nothing was charged.`,
    });
  };
}
