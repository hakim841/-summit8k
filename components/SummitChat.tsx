"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function IceAxesIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 4L15.8 19.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M4.2 3.2L7.8 2.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M4.2 3.2L3 6.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M19 4L8.2 19.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M19.8 3.2L16.2 2.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M19.8 3.2L21 6.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SummitChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const text = input.trim();

    if (!text || loading) return;

    setInput("");

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: text,
      },
    ]);

    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      });

      const rawText = await response.text();

      let data: {
        reply?: string;
        error?: string;
      } = {};

      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        throw new Error(
          `Server returned ${response.status} without valid JSON.`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.error || `Server error (${response.status}).`
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            data.reply || "Summit didn't return an answer.",
        },
      ]);
    } catch (error) {
      console.error("Summit error:", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unknown error.";

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: `Summit error: ${errorMessage}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Summit"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-4 py-3 text-xs text-white/70 shadow-2xl backdrop-blur-xl transition hover:border-white/25 hover:text-white"
        >
          <IceAxesIcon />
          <span>Summit</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-[100] flex h-[min(620px,calc(100vh-3rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl">
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10">
                <IceAxesIcon />
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  Summit
                </p>

                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                  Summit8K
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Summit"
              className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-white/40 hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col justify-center">
                <p className="text-lg font-medium text-white">
                  Explore the world above 8000m.
                </p>

                <p className="mt-2 text-sm leading-6 text-white/40">
                  Ask Summit anything about the fourteen
                  eight-thousanders.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setInput("Tell me about K2")}
                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/50 hover:bg-white/5 hover:text-white"
                  >
                    Tell me about K2
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setInput("Which is the highest 8000er?")
                    }
                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/50 hover:bg-white/5 hover:text-white"
                  >
                    Highest peak?
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setInput("Compare Everest and K2.")
                    }
                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/50 hover:bg-white/5 hover:text-white"
                  >
                    Everest vs K2
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={
                      message.role === "user"
                        ? "flex justify-end"
                        : "flex justify-start"
                    }
                  >
                    <div
                      className={
                        message.role === "user"
                          ? "max-w-[85%] rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-black"
                          : "max-w-[90%] rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-white/75"
                      }
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="text-sm text-white/40">
                    Summit is thinking…
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-white/10 p-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Summit..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/25 disabled:opacity-50"
              />

              <button
                type="button"
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-105 disabled:opacity-30"
              >
                ↑
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}