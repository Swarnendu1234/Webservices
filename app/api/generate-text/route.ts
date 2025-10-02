import { generateText } from "ai"

export async function POST(req: Request) {
  const { prompt } = await req.json()

  const { text } = await generateText({
    // Uses the Vercel AI Gateway by default in Next.js
    model: "openai/gpt-5-mini",
    prompt: prompt || "Give 3 quick tips to grow a small business.",
    maxOutputTokens: 500,
    temperature: 0.7,
  })

  return Response.json({ text })
}
