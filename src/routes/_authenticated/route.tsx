import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { LogoLoader } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";

// Everything under this folder is for signed-in customers only.
// ssr: false because the session lives in the browser, which the server cannot read.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (!user) throw redirect({ to: "/auth" });
    const meta = user.user_metadata as Record<string, unknown>;
    const name = meta["full_name"] ?? meta["name"];
    return {
      user: {
        id: user.id,
        email: user.email ?? "",
        confirmed: Boolean(user.email_confirmed_at),
        name: typeof name === "string" ? name : "",
      },
    };
  },
  pendingComponent: LogoLoader,
  component: () => <Outlet />,
});
