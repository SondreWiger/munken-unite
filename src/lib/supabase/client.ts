import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  if (!supabaseUrl || !supabaseKey || supabaseUrl === "your-supabase-url-here") {
    // Return a mock client that won't crash the app
    return new Proxy({} as ReturnType<typeof createBrowserClient>, {
      get(_, prop) {
        if (prop === "from") {
          return () => ({
            select: () => ({ data: [], count: 0, error: null, single: () => ({ data: null, error: null }) }),
            insert: () => ({ data: null, error: null }),
            delete: () => ({ eq: () => ({ data: null, error: null }) }),
            order: () => ({ data: [], error: null }),
          });
        }
        if (prop === "auth") {
          return {
            getUser: async () => ({ data: { user: null }, error: null }),
            signUp: async () => ({ data: null, error: { message: "Supabase not configured" } }),
            signInWithPassword: async () => ({ data: null, error: { message: "Supabase not configured" } }),
            signOut: async () => ({ error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
          };
        }
        return () => ({});
      },
    }) as ReturnType<typeof createBrowserClient>;
  }

  return createBrowserClient(supabaseUrl, supabaseKey);
}
