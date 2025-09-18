// supabase/functions/generate-daily-token/index.ts
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SERVICE_ROLE_KEY")!;
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

Deno.serve(async () => {
  try {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0); // normalize to start of the day
    const validFor = today.toISOString().split("T")[0]; // YYYY-MM-DD

    const newToken = crypto.randomUUID();

    // Upsert: ensures one row per day
    const { error } = await supabase
      .from("qr_tokens")
      .upsert(
        {
          token: newToken,
          valid_for: validFor,
          created_at: new Date().toISOString(),
        },
        { onConflict: "valid_for" } // requires a unique index on valid_for
      );

    if (error) throw error;

    return new Response(
      JSON.stringify({ success: true, token: newToken, valid_for: validFor }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: String(err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
