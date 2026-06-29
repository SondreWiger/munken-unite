import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  if (!supabaseUrl || !supabaseKey || supabaseUrl === "your-supabase-url-here") {
    // Return a mock client for when Supabase isn't configured
    return {
      auth: {
        exchangeCodeForSession: async () => ({ error: { message: "Supabase not configured" } }),
      },
      from: () => ({
        select: () => ({
          data: [],
          count: 0,
          error: null,
          single: () => ({ data: null, error: null }),
        }),
        insert: () => ({ data: null, error: null }),
        delete: () => ({ eq: () => ({ data: null, error: null }) }),
        order: () => ({ data: [], error: null }),
      }),
    } as any;
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Server Component - ignore
        }
      },
    },
  });
}
