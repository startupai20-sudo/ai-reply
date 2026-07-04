import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // 1. Check API Key
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Missing OPENAI_API_KEY in .env.local" },
        { status: 500 }
      );
    }

    // 2. Create OpenAI client
    const client = new OpenAI({
      apiKey,
    });

    // 3. Business-level prompt (VERY IMPORTANT)
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are a world-class AI sales assistant for online businesses.

Your mission:
- Turn customer messages into high-conversion replies
- Help increase sales and conversions

Rules:
- Keep replies VERY short (1–3 sentences max)
- Be natural, human, and friendly
- Focus on helping the customer decide quickly
- Always suggest a next step (buy, order, confirm, or ask)
- Never sound robotic or like an AI
- If possible, create gentle urgency or motivation
          `.trim(),
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    // 4. Return response
    return Response.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error: any) {
    console.error("API ERROR:", error);

    return Response.json(
      {
        error: "Something went wrong",
        details: error?.message,
      },
      { status: 500 }
    );
  }
}