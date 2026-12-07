import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const gate = getRouteApi("/_authenticated");

export const profileQuery = (userId: string) =>
  queryOptions({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("full_name").eq("id", userId).maybeSingle();
      if (error) throw error;
      return data?.full_name ?? "";
    },
  });

/** The signed-in customer, for dashboard pages. */
export function useAccount() {
  const { user } = gate.useRouteContext();
  const profile = useQuery(profileQuery(user.id));
  const fullName = (profile.data || user.name).trim();
  return { user, fullName, firstName: fullName.split(/\s+/)[0] ?? "" };
}

export function useSignOut() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  };
}
