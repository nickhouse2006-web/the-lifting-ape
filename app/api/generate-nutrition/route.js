import { createClient } from "@supabase/supabase-js";

export async function POST(req) {
  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.replace("Bearer ", "");
  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Verify this is a real, currently-signed-in coach before spending any API tokens.
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { goal, experience, daysAvailable, injuries, notes } = await req.json();

  const prompt = `You are a nutrition coach. Build a one-day sample meal plan (4 meals) for this client based on their profile. Respond ONLY with valid JSON, no markdown fences, no commentary, in exactly this shape:
{"title": "string", "meals": [{"name":"string","items":"string","calories":"string","protein":"string","carbs":"string","fat":"string"}], "planNotes":"string"}

Client profile:
Goal: ${goal}
Experience level: ${experience}
Training days per week: ${daysAvailable}
Injuries / limitations: ${injuries || "none reported"}
Additional notes: ${notes || "none"}`;

  try {
    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await anthropicRes.json();
    const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return Response.json(parsed);
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Generation failed" }, { status: 500 });
  }
}
