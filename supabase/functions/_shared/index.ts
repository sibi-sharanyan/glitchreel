import { createClient } from "https://cdn.skypack.dev/@supabase/supabase-js";

const supabase_url = Deno.env.get("SUPABASE_URL");
const service_role_key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

export const supabase = createClient(supabase_url, service_role_key, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

export const handleCORS = (cb: (req: any) => Promise<Response>) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST",
    "Access-Control-Expose-Headers": "Content-Length, X-JSON",
    "Access-Control-Allow-Headers":
      "apikey,X-Client-Info, Content-Type, Authorization, Accept, Accept-Language, X-Authorization",
  };

  return async (req) => {
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    const response = await cb(req);
    Object.entries(corsHeaders).forEach(([header, value]) => {
      response.headers.set(header, value);
    });

    return response;
  };
};
