import { CircleAlert, CircleCheck } from "lucide-react";

export type NoticeState = { ok: boolean; text: string } | null;

/** Inline success or error message for forms. */
export function Notice({ notice }: { notice: NoticeState }) {
  if (!notice) return null;
  const Icon = notice.ok ? CircleCheck : CircleAlert;
  return (
    <p
      role={notice.ok ? "status" : "alert"}
      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm text-foreground ${
        notice.ok ? "border-primary/40 bg-primary/10" : "border-destructive/50 bg-destructive/10"
      }`}
    >
      <Icon className={`mt-0.5 size-4 shrink-0 ${notice.ok ? "text-brand" : "text-destructive"}`} />
      {notice.text}
    </p>
  );
}
