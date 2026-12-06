import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { LUXURY_CHAT_SYSTEM_PROMPT } from "@/lib/chat/luxury-system-prompt";
import { recordChatSignal } from "@/lib/chat/signals";
import { claudeRateLimiter } from "@/middleware/claude-rate-limit";

const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

const MAX_PROMPT_CHARS = 2_000;
const MAX_HISTORY_MESSAGES = 8;
const MAX_HISTORY_CHARS = 6_000;

export async function POST(request: NextRequest) {
  const started = Date.now();
  try {
    const clientId =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "chat-anon";

    const limit = await claudeRateLimiter.check(clientId, {
      endpoint: "chat",
      limit: 20,
      window: 60,
    });
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: "Too many chat requests. Please wait a moment.",
          retryAfter: limit.retryAfter,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(limit.retryAfter ?? 60),
          },
        },
      );
    }

    const body = await request.json();
    const promptRaw = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const conversation: ChatMessage[] = Array.isArray(body.conversation)
      ? body.conversation
      : [];
    const path = typeof body.path === "string" ? body.path : undefined;

    if (!promptRaw) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    if (promptRaw.length > MAX_PROMPT_CHARS) {
      return NextResponse.json(
        { error: `Prompt must be under ${MAX_PROMPT_CHARS} characters` },
        { status: 400 },
      );
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OpenRouter API key not configured" },
        { status: 500 },
      );
    }

    let historyBudget = MAX_HISTORY_CHARS;
    const history = conversation
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0,
      )
      .slice(-MAX_HISTORY_MESSAGES)
      .map((m) => {
        const content = m.content.slice(0, Math.min(1_200, historyBudget));
        historyBudget = Math.max(0, historyBudget - content.length);
        return { role: m.role, content };
      })
      .filter((m) => m.content.length > 0);

    const model = "anthropic/claude-3.5-haiku";
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: LUXURY_CHAT_SYSTEM_PROMPT },
      ...history,
      { role: "user", content: promptRaw },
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
      prompt: promptRaw,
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
