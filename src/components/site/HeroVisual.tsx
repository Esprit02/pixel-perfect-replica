import { BookOpen, ShieldCheck, Smartphone, Sparkles, type LucideIcon } from "lucide-react";

const chips: { icon: LucideIcon; label: string; className: string; delay: string }[] = [
  { icon: ShieldCheck, label: "VPN", className: "left-[2%] top-[16%]", delay: "0s" },
  { icon: Smartphone, label: "Virtual SMS", className: "right-[0%] top-[26%]", delay: "-1.5s" },
  { icon: BookOpen, label: "Library", className: "left-[6%] bottom-[18%]", delay: "-3s" },
  { icon: Sparkles, label: "Tools", className: "right-[6%] bottom-[12%]", delay: "-4.5s" },
];

const nodes = [
  [84, 150],
  [436, 190],
  [110, 398],
  [410, 420],
  [260, 46],
] as const;

/** Abstract "digital gateway": a glowing arch at the centre of a network of services. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <div className="ambient-emerald absolute inset-[6%]" />
      <div className="ambient-ember absolute right-0 bottom-0 size-[55%]" />
      <svg viewBox="0 0 520 520" className="relative size-full">
        <defs>
          <linearGradient id="gate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity=".5" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="animate-orbit">
          <circle cx="260" cy="260" r="232" fill="none" stroke="var(--border)" strokeDasharray="2 10" />
          <circle cx="260" cy="28" r="4" fill="var(--ember)" />
        </g>
        <circle cx="260" cy="260" r="176" fill="none" stroke="var(--border)" />
        <circle cx="260" cy="260" r="118" fill="none" stroke="var(--primary)" strokeOpacity=".22" />
        {nodes.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <line x1="260" y1="270" x2={x} y2={y} stroke="var(--primary)" strokeOpacity=".2" />
            <circle cx={x} cy={y} r="3.5" fill="var(--primary)" className="animate-pulse-soft" />
          </g>
        ))}
        <path d="M196 356V248a64 64 0 0 1 128 0v108z" fill="url(#gate)" />
        <path
          d="M196 356V248a64 64 0 0 1 128 0v108"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M220 356V250a40 40 0 0 1 80 0v106"
          fill="none"
          stroke="var(--primary)"
          strokeOpacity=".45"
          strokeWidth="1.5"
        />
        <path d="M156 356h208" stroke="var(--primary)" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
        <path d="M186 372h148" stroke="var(--ember)" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {chips.map(({ icon: Icon, label, className, delay }) => (
        <div
          key={label}
          className={`absolute ${className} animate-float flex items-center gap-2 rounded-xl border border-border bg-card/90 px-3 py-2 shadow-card backdrop-blur-sm`}
          style={{ animationDelay: delay }}
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/12 text-brand">
            <Icon className="size-4" />
          </span>
          <span className="pr-1 text-xs font-semibold text-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
