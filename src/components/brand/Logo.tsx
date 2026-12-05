import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9 shrink-0", className)} role="img" aria-label="EspritAccess">
      <rect width="40" height="40" rx="9" fill="var(--background)" />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="8"
        fill="none"
        stroke="var(--primary)"
        strokeOpacity=".45"
        strokeWidth="1.5"
      />
      <path d="M9 11h10v3h-7v4.5h5.5v3H12V26h7v3H9z" fill="var(--brand)" />
      <path
        d="M21.5 29 27 11l5.5 18"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M24 23.5h6" stroke="var(--ember)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, showName = true }: { className?: string; showName?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {showName && (
        <span className="font-display text-lg font-bold tracking-tight text-foreground">
          Esprit<span className="text-brand">Access</span>
        </span>
      )}
    </span>
  );
}

/** Loading state shown while a page is being prepared. */
export function LogoLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <div className="relative">
        <div className="ambient-emerald absolute -inset-10 animate-pulse-soft" />
        <LogoMark className="relative size-14 animate-pulse-soft" />
      </div>
    </div>
  );
}
