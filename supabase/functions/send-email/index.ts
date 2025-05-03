// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

import { handleCORS, supabase } from "../_shared/index.ts";

// import { supabase } from "../hello/index.ts";

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

Deno.serve(handleCORS(async (req) => {
  const requestData = await req.json();

  console.log("requestData", requestData, RESEND_API_KEY);

  const { user_id, id, user_name } = requestData.record;

  const { data, error } = await supabase.auth.admin.getUserById(user_id);

  if (error || !data) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { email } = data.user;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "no-reply@updates.glitchreel.dev",
      to: email,
      subject: "You have a new GlitchReel recording!",
      html: `<body>
      <p>Hi,</p>
      <p>You just received a new recording from the user <strong>${
        user_name || "anonymous"
      }</strong>.</p>
      <p>Watch this GlitchReel on <a href="${`https://app.glitchreel.dev/recordings/${id}`}">this link</a>.</p>
      <p>Regards,</p>
      <p>The GlitchReel Team</p>
  </body>`,
    }),
  });

  return new Response(
    JSON.stringify({
      status: res.status,
      statusText: res.statusText,
    }),
    { headers: { "Content-Type": "application/json" } },
  );
}));

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/send-email' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
