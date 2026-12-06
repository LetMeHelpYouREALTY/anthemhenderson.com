import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { LUXURY_CHAT_SYSTEM_PROMPT } from "@/lib/chat/luxury-system-prompt";
import { recordChatSignal } from "@/lib/chat/signals";

const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(request: NextRequest) {
  const started = Date.now();
  try {
    const body = await request.json();
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const conversation: ChatMessage[] = Array.isArray(body.conversation)
      ? body.conversation
      : [];
    const path = typeof body.path === "string" ? body.path : undefined;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OpenRouter API key not configured" },
        { status: 500 },
      );
    }

    const history = conversation
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0,
      )
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content }));

    const model = "anthropic/claude-3.5-haiku";
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: LUXURY_CHAT_SYSTEM_PROMPT },
      ...history,
      { role: "user", content: prompt },
    ];

    const response = await openrouter.chat.completions.create({
      model,
      messages,
      temperature: 0.6,
      max_tokens: 450,
    });

    const reply = response.choices[0]?.message?.content?.trim() || "";
    if (!reply) {
      return NextResponse.json(
        { error: "Empty model response" },
        { status: 502 },
      );
    }

    const signal = recordChatSignal({
      prompt,
      reply,
      path,
      latencyMs: Date.now() - started,
      model,
    });

    return NextResponse.json({
      reply,
      signalId: signal.id,
      intent: signal.intent,
    });
  } catch (error) {
    console.error("OpenRouter API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 },
    );
  }
}
