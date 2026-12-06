/**
 * In-memory chat signal ring buffer for the self-improvement loop.
 * Survives within a warm serverless instance; the loop also accepts POSTed batches.
 */

export type ChatIntent =
  | "buy"
  | "sell"
  | "relocate"
  | "55plus"
  | "luxury"
  | "valuation"
  | "tour"
  | "general";

export type ChatSignal = {
  id: string;
  at: string;
  path?: string;
  intent: ChatIntent;
  promptPreview: string;
  replyPreview?: string;
  latencyMs?: number;
  model?: string;
};

const MAX_SIGNALS = 200;
const signals: ChatSignal[] = [];

function detectIntent(text: string): ChatIntent {
  const t = text.toLowerCase();
  if (/\b(sell|listing|cma|valuation|worth)\b/.test(t)) {
    return /\b(worth|cma|valuation)\b/.test(t) ? "valuation" : "sell";
  }
  if (/\b(tour|showing|see homes|private)\b/.test(t)) return "tour";
  if (/\b(relocat(?:e|ed|es|ing|ion)?|california|move to)\b/.test(t)) {
    return "relocate";
  }
  // `+` is not a word char — do not require \b after 55+
  if (/(?:^|\W)55\+|\b(?:sun city|solera|active adult)\b/.test(t)) {
    return "55plus";
  }
  if (/\b(country club|luxury|estate|gated)\b/.test(t)) return "luxury";
  if (/\b(buy|purchase|looking for|homes? for sale)\b/.test(t)) return "buy";
  return "general";
}

const INTENT_SET = new Set<ChatIntent>([
  "buy",
  "sell",
  "relocate",
  "55plus",
  "luxury",
  "valuation",
  "tour",
  "general",
]);

/** Merge POSTed signal batches from other instances into this process buffer. */
export function ingestChatSignals(
  batch: Array<Partial<ChatSignal> & { promptPreview?: string }>,
): number {
  let added = 0;
  for (const item of batch.slice(0, 50)) {
    if (!item || typeof item.promptPreview !== "string") continue;
    const prompt = item.promptPreview.slice(0, 180);
    const intent =
      item.intent && INTENT_SET.has(item.intent as ChatIntent)
        ? (item.intent as ChatIntent)
        : detectIntent(prompt);
    signals.unshift({
      id:
        typeof item.id === "string"
          ? item.id
          : `sig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      at: typeof item.at === "string" ? item.at : new Date().toISOString(),
      path: typeof item.path === "string" ? item.path : undefined,
      intent,
      promptPreview: prompt,
      replyPreview:
        typeof item.replyPreview === "string"
          ? item.replyPreview.slice(0, 180)
          : undefined,
      latencyMs:
        typeof item.latencyMs === "number" ? item.latencyMs : undefined,
      model: typeof item.model === "string" ? item.model : undefined,
    });
    added += 1;
  }
  if (signals.length > MAX_SIGNALS) signals.length = MAX_SIGNALS;
  return added;
}

export function recordChatSignal(input: {
  prompt: string;
  reply?: string;
  path?: string;
  latencyMs?: number;
  model?: string;
}): ChatSignal {
  const signal: ChatSignal = {
    id: `sig_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    at: new Date().toISOString(),
    path: input.path,
    intent: detectIntent(input.prompt),
    promptPreview: input.prompt.slice(0, 180),
    replyPreview: input.reply?.slice(0, 180),
    latencyMs: input.latencyMs,
    model: input.model,
  };
  signals.unshift(signal);
  if (signals.length > MAX_SIGNALS) signals.length = MAX_SIGNALS;
  return signal;
}

export function listChatSignals(limit = 50): ChatSignal[] {
  return signals.slice(0, Math.max(1, Math.min(limit, MAX_SIGNALS)));
}

export function summarizeChatIntents(limit = 50): Record<ChatIntent, number> {
  const counts: Record<ChatIntent, number> = {
    buy: 0,
    sell: 0,
    relocate: 0,
    "55plus": 0,
    luxury: 0,
    valuation: 0,
    tour: 0,
    general: 0,
  };
  for (const signal of listChatSignals(limit)) {
    counts[signal.intent] += 1;
  }
  return counts;
}
