import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/** Who is signed in, for display only (header buttons). Pages are protected by the _authenticated route. */
export const sessionQuery = queryOptions({
  queryKey: ["session"],
  queryFn: async () => {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    return user ? { id: user.id, email: user.email ?? "" } : null;
  },
  staleTime: 60_000,
});

export function useSession() {
  return useQuery(sessionQuery);
}
