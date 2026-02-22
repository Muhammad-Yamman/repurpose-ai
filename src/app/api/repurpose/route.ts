import { CohereClient } from "cohere-ai";
import { NextRequest, NextResponse } from "next/server";

const cohere = new CohereClient({ token: process.env.COHERE_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { content, platform } = await req.json();

    const prompts: Record<string, string> = {
      twitter: `Convert this content into an engaging Twitter/X thread with 5-7 tweets. Number each tweet. Keep each under 280 chars:\n\n${content}`,
      linkedin: `Convert this content into a professional LinkedIn post with hooks, value, and a call to action:\n\n${content}`,
      instagram: `Convert this content into an engaging Instagram caption with emojis and relevant hashtags:\n\n${content}`,
      newsletter: `Convert this content into a short newsletter summary with a subject line, intro, key points, and closing:\n\n${content}`,
    };

    const response = await cohere.chat({
      model: "command-a-03-2025",
      message: prompts[platform],
    });

    const text = response.text;

    return NextResponse.json({ result: text });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}