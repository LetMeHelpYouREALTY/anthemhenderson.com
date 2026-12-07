"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, MessageCircle, Phone, Send, X } from "lucide-react";
import {
  LUXURY_CHAT_QUICK_PROMPTS,
  LUXURY_CHAT_STARTER,
} from "@/lib/chat/luxury-system-prompt";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type AIChatWidgetProps = {
  /** Open the panel when this event name is dispatched on window */
  openEventName?: string;
  /**
   * Incremented by the always-mounted loader when a page button asks to open
   * chat. Covers clicks that happen before this chunk finishes loading.
   */
  openToken?: number;
};

export default function AIChatWidget({
  openEventName = "anthem:open-chat",
  openToken = 0,
}: AIChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: LUXURY_CHAT_STARTER },
  ]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (openToken > 0) setIsOpen(true);
  }, [openToken]);

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener(openEventName, onOpen);
    return () => window.removeEventListener(openEventName, onOpen);
  }, [openEventName]);

  const sendPrompt = async (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const conversation = [...messages, userMessage].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          conversation: conversation.slice(0, -1),
          path: window.location.pathname,
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");
      const data = (await response.json()) as { reply?: string };
      const reply =
        data.reply?.trim() ||
        "I can connect you with Dr. Jan at (702) 500-0453 for a private consult.";

      startTransition(() => {
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup — call or text Dr. Jan Duffy at (702) 500-0453 and she will help directly.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div data-luxury-chat="true">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/95 px-4 py-3 text-sm font-semibold text-foreground shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-primary hover:bg-card"
          aria-label="Ask Dr. Jan"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          Ask Dr. Jan
        </button>
      )}

      {isOpen && (
        <div
          className="fixed bottom-5 right-5 z-50 flex h-[min(640px,calc(100dvh-2.5rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-[#14100d]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          role="dialog"
          aria-label="Anthem Henderson luxury chat"
        >
          <div className="flex items-start justify-between gap-3 border-b border-border bg-gradient-to-r from-[#1c1713] to-[#241c16] px-4 py-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                Private Concierge
              </p>
              <h3 className="mt-1 text-sm font-semibold text-foreground">
                Anthem Henderson | Homes By Dr. Jan Duffy
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Luxury · 55+ · Country Club · Foothills
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1.5 text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto border-b border-border px-3 py-2">
            {LUXURY_CHAT_QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isLoading || isPending}
                onClick={() => void sendPrompt(prompt)}
                className="shrink-0 rounded-full border border-border bg-secondary/60 px-3 py-1 text-[11px] text-foreground transition hover:border-primary/50"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-md bg-primary text-primary-foreground"
                      : "rounded-bl-md border border-border bg-card text-foreground"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-border bg-card px-3 py-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-border bg-[#120e0b] p-3">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void sendPrompt(input);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Anthem homes…"
                disabled={isLoading}
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Chat message"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
            <a
              href="tel:+17025000453"
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition hover:text-primary"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              Prefer a person? Call (702) 500-0453
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
