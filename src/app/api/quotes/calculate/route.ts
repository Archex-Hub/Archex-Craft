import { calculateQuote, sanitizeQuoteAnswers } from "@/lib/quote-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const answers = sanitizeQuoteAnswers(body?.answers);
    if (!answers?.projectType) {
      return Response.json({ error: "Choose a project type to continue." }, { status: 400 });
    }

    const estimate = calculateQuote(answers);
    return Response.json({ estimate });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not calculate the estimate." },
      { status: 400 }
    );
  }
}
