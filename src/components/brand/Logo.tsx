import logo from "@/assets/espritaccess-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** The official EspritAccess logo. Never replace it with a drawn mark. */
export function LogoMark({ className, alt = "EspritAccess" }: { className?: string; alt?: string }) {
  return (
    <img
      src={logo.url}
      alt={alt}
      width={192}
      height={192}
      decoding="async"
      className={cn("size-9 shrink-0 rounded-[22%] object-contain", className)}
    />
  );
}

export function Logo({ className, showName = true }: { className?: string; showName?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark alt={showName ? "" : "EspritAccess"} />
      {showName && (
        <span className="font-display text-lg font-bold tracking-tight text-foreground">
          Esprit<span className="text-brand">Access</span>
        </span>
      )}
    </span>
  );
}

/** Loading state: the logo inside a ring of flowing emerald light. */
export function LogoLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center" role="status" aria-label="Loading">
      <div className="relative flex size-28 items-center justify-center">
        <div className="ambient-emerald absolute -inset-12 animate-pulse-soft" />
        <div className="loader-ring absolute inset-0" />
        <LogoMark alt="" className="relative size-16 animate-pulse-soft" />
      </div>
    </div>
  );
}

/** Slow, soft emerald and orange light behind the page. */
export function AmbientLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-light-a absolute -top-[25%] -left-[15%] size-[75vmax]" />
      <div className="ambient-light-b absolute -right-[20%] -bottom-[30%] size-[65vmax]" />
    </div>
  );
}
