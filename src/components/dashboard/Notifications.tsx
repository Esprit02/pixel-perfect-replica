import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, BellOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { btn } from "@/lib/ui-kit";

const notificationsQuery = (userId: string) =>
  queryOptions({
    queryKey: ["notifications", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("id, title, body, read_at, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data;
    },
  });

export function Notifications({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data, isPending, isError } = useQuery(notificationsQuery(userId));
  const unread = data?.filter((item) => !item.read_at).length ?? 0;

  const markRead = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("notifications")
        .update({ read_at: new Date().toISOString() })
        .eq("user_id", userId)
        .is("read_at", null);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications", userId] }),
  });

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        aria-expanded={open}
        className={btn("ghost", "sm", "relative size-10 px-0")}
        onClick={() => setOpen((value) => !value)}
      >
        <Bell className="size-5" />
        {unread > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-ember" />}
      </button>
      {open && (
        <div className="animate-fade absolute top-12 right-0 z-10 w-[min(20rem,calc(100vw-1.5rem))] rounded-xl border border-border bg-popover shadow-card">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-foreground">Notifications</p>
            {unread > 0 && (
              <button
                type="button"
                disabled={markRead.isPending}
                onClick={() => markRead.mutate()}
                className="text-xs font-semibold text-brand hover:underline disabled:opacity-50"
              >
                Mark all as read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {isPending && (
              <p className="flex items-center gap-2 px-4 py-5 text-sm text-muted-foreground" role="status">
                <Loader2 className="size-4 animate-spin" />
                Loading…
              </p>
            )}
            {isError && <p className="px-4 py-5 text-sm text-muted-foreground">Notifications couldn't be loaded.</p>}
            {data?.length === 0 && (
              <div className="flex flex-col items-center px-4 py-8 text-center">
                <BellOff className="size-5 text-subtle" />
                <p className="mt-3 text-sm text-muted-foreground">You have no notifications.</p>
              </div>
            )}
            <ul className="divide-y divide-border">
              {data?.map((item) => (
                <li key={item.id} className="flex gap-3 px-4 py-3">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${item.read_at ? "bg-transparent" : "bg-primary"}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    {item.body && <p className="mt-0.5 text-sm text-muted-foreground">{item.body}</p>}
                    <p className="mt-1 text-xs text-subtle">{new Date(item.created_at).toLocaleDateString("en-NG", { dateStyle: "medium" })}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
