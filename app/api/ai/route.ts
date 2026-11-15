import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, mode, context } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "A message string is required." }, { status: 400 });
    }

    // Check if an external LLM API key is configured (e.g. GEMINI_API_KEY or OPENAI_API_KEY)
    const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

    if (apiKey && process.env.GEMINI_API_KEY) {
      // If live Gemini API key is provided, we can call it securely from server-side
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are BioAI, an intelligent life sciences and healthcare product management tutor.
Mode: ${mode || "science"}.
Rules:
- If Science mode: explain molecular, biochemical, physiological pathways accurately.
- If Simple mode: explain with analogies, everyday metaphors, and beginner-friendly language.
- If Business mode: explain commercial market size, healthcare product strategy, CPT reimbursement codes, hospital economics, and GTM.
- Never give direct personal medical treatment advice. Always maintain an educational scope.

Question: ${message}`,
                    },
                  ],
                },
              ],
            }),
          }
        );

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const reply = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return NextResponse.json({
              reply,
              mode,
              citations: ["Google Gemini Medical & Life Sciences Engine"],
              followUps: [
                "Could you break down the clinical evidence for this?",
                "What are the commercial and product management implications?",
                "How does this relate to upcoming diagnostic technologies?"
              ],
            });
          }
        }
      } catch (err) {
        console.error("Gemini live call error:", err);
      }
    }

    // Fallback response for demo / unconfigured API keys
    return NextResponse.json({
      fallback: true,
      mode: mode || "science",
      note: "Running in local curated life sciences reasoning engine. Configure GEMINI_API_KEY for dynamic generative synthesis."
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process AI query." }, { status: 500 });
  }
}
