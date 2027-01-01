"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Send, X } from "lucide-react";
import { sendChatMessage } from "@/lib/api";

interface ChatWidgetProps {
  onBookDemo: () => void;
}

interface ChatItem {
  id: string;
  role: "assistant" | "user";
  text: string;
  suggestDemo?: boolean;
}

const INITIAL_MESSAGES: ChatItem[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "Hi — I’m the Leadvertize assistant. Ask how we reactivate dormant real estate leads, handle AI guardrails, or join the Dubai pilot.",
  },
];

const DEFAULT_QUICK_REPLIES = [
  "How does lead reactivation work?",
  "Is the Dubai pilot open?",
  "How does AI human takeover work?",
  "Book a live demo",
];

export function ChatWidget({ onBookDemo }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>(INITIAL_MESSAGES);
  const [quickReplies, setQuickReplies] = useState<string[]>(DEFAULT_QUICK_REPLIES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleSend = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    if (text.toLowerCase() === "book a live demo") {
      setOpen(false);
      onBookDemo();
      return;
    }

    const userMsg: ChatItem = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const res = await sendChatMessage(text);
    setLoading(false);

    if (res.ok) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: res.data.reply,
          suggestDemo: res.data.suggestDemo,
        },
      ]);
      if (res.data.quickReplies?.length) {
        setQuickReplies(res.data.quickReplies);
      }
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: res.error.message,
          suggestDemo: true,
        },
      ]);
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void handleSend(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Chat Popover Panel */}
      {open && (
        <section
          aria-label="Leadvertize Assistant Chat"
          className="shadow-window flex h-[480px] max-h-[calc(100vh-7rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-line bg-card"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-petrol-fixed px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/12">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="9"
                    y="4"
                    width="15"
                    height="12"
                    rx="5"
                    fill="#9AAEB5"
                    fillOpacity="0.65"
                  />
                  <path
                    d="M4 13.5C4 10.7386 6.23858 8.5 9 8.5H17C19.7614 8.5 22 10.7386 22 13.5V15.5C22 18.2614 19.7614 20.5 17 20.5H10.8L6.6 23.6C6.1 23.95 5.4 23.6 5.4 22.98V19.9C4.55 19.05 4 17.85 4 16.5V13.5Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="9.5" cy="14.5" r="1.25" fill="#0B2027" />
                  <circle cx="13" cy="14.5" r="1.25" fill="#0B2027" />
                  <circle cx="16.5" cy="14.5" r="1.25" fill="#0B2027" />
                </svg>
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-petrol-fixed bg-lime" />
              </span>
              <div className="leading-tight">
                <strong className="font-heading block text-sm font-bold text-white">
                  Leadvertize Assistant
                </strong>
                <span className="text-[0.68rem] text-white/65">
                  Approved facts · Instant answers
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-card p-4"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[0.83rem] leading-relaxed ${
                      isUser
                        ? "rounded-br-sm bg-petrol-fixed text-white dark:bg-lime dark:text-petrol-fixed"
                        : "rounded-bl-sm border border-line bg-inner text-petrol"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.suggestDemo && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onBookDemo();
                      }}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-lime-soft px-3 py-1.5 text-xs font-semibold text-petrol transition-colors hover:bg-lime dark:text-lime dark:hover:text-petrol-fixed"
                    >
                      Book a Demo
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-line bg-inner px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-petrol-muted [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-petrol-muted [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-petrol-muted" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex flex-wrap gap-1.5 border-t border-line bg-card px-3.5 py-2.5">
            {quickReplies.slice(0, 3).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void handleSend(q)}
                className="cursor-pointer rounded-full border border-line bg-inner px-2.5 py-1 text-[0.7rem] font-medium text-petrol transition-colors hover:border-petrol/40"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-line bg-inner p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Leadvertize..."
              aria-label="Ask Leadvertize assistant"
              className="min-h-[38px] min-w-0 flex-1 rounded-lg border border-line bg-card px-3 text-xs text-petrol placeholder:text-petrol-subtle focus:border-petrol focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-petrol-fixed text-white transition-colors hover:bg-petrol-fixed-soft disabled:cursor-not-allowed disabled:opacity-45 dark:bg-lime dark:text-petrol-fixed"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Circular Chat Button (matching uploaded screenshot) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close Leadvertize chat" : "Open Leadvertize chat"}
        className="group relative inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-petrol-fixed text-white shadow-[0_14px_32px_-8px_rgba(11,32,39,0.55)] ring-1 ring-white/10 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:bg-[#131C22] dark:ring-white/15"
      >
        {open ? (
          <X className="h-6 w-6 text-white" aria-hidden="true" />
        ) : (
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:scale-105"
          >
            {/* Back overlapping speech bubble */}
            <rect
              x="10"
              y="4.5"
              width="14.5"
              height="12.5"
              rx="5.5"
              fill="#8B949E"
              fillOpacity="0.65"
            />
            {/* Front white speech bubble with tail */}
            <path
              d="M3.5 14C3.5 10.9624 5.96243 8.5 9 8.5H16.5C19.5376 8.5 22 10.9624 22 14V15.5C22 18.5376 19.5376 21 16.5 21H10.6L6.6 24.1C6.02 24.55 5.2 24.14 5.2 23.4V20.2C4.15 19.2 3.5 17.8 3.5 16.2V14Z"
              fill="#FFFFFF"
            />
            {/* Three dots */}
            <circle cx="9.2" cy="14.8" r="1.4" fill="#8B949E" />
            <circle cx="12.8" cy="14.8" r="1.4" fill="#8B949E" />
            <circle cx="16.4" cy="14.8" r="1.4" fill="#8B949E" />
          </svg>
        )}
      </button>
    </div>
  );
}
