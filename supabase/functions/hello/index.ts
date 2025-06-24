import { handleCORS, supabase } from "../_shared/index.ts";

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

Deno.serve(handleCORS(async (req) => {
  const apiKey = req.headers.get("apikey");

  if (!apiKey) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { data, error } = await supabase.auth.admin.getUserById(apiKey);

  if (error || !data) {
    return new Response("Unauthorized", { status: 401 });
  }

  const user = data.user;
  const isSubscriptionActive = user?.user_metadata?.is_subscription_active;
  const subscriptionPlan = user?.user_metadata?.subscription_plan;

  if (!isSubscriptionActive) {
    return new Response("Unauthorized", { status: 401 });
  }

  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  // Fetch recordings for the current month
  const { data: recordings, error: recordingsError } = await supabase
    .from("recordings")
    .select("*")
    .eq("user_id", apiKey)
    .gte("created_at", `${currentYear}-${currentMonth}-01`)
    .lt("created_at", `${currentYear}-${currentMonth + 1}-01`);

  if (recordingsError) {
    console.error(recordingsError);
    return new Response("Error fetching recordings", { status: 500 });
  }

  // Check subscription plan constraints
  if (subscriptionPlan === "free_forever" && recordings.length >= 3) {
    return new Response("Free plan limit reached", { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(/\s*,\s*/)[0] || "";

  const ipInfoToken = Deno.env.get("IPINFO_TOKEN");

  const response = await fetch(`https://ipinfo.io/${ip}?token=${ipInfoToken}`);
  const ipInfo = await response.json();

  return new Response(
    JSON.stringify(ipInfo),
    { headers: { "Content-Type": "application/json" } },
  );
}));
