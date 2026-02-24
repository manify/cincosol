import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Loader2, MessageCircle, Send, X } from "lucide-react";

const STARTER_MESSAGE =
  "Hi, I can answer questions about this website and linked PDF documents.";

function normalizeWhitespace(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function collectPageContext() {
  const pageText = normalizeWhitespace(document.body?.innerText || "");

  const linkSet = new Set();
  const pdfSet = new Set();

  document.querySelectorAll("a[href]").forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (!href) return;

    try {
      const absolute = new URL(href, window.location.href).toString();
      if (!/^https?:\/\//i.test(absolute)) return;
      const withoutHash = absolute.split("#")[0];
      linkSet.add(withoutHash);
      if (/\.pdf($|[?#])/i.test(withoutHash)) {
        pdfSet.add(withoutHash);
      }
    } catch {
      return;
    }
  });

  return {
    pageText: pageText.slice(0, 25000),
    links: [...linkSet],
    pdfLinks: [...pdfSet],
  };
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", text: STARTER_MESSAGE }]);
  const messagesEndRef = useRef(null);

  const siteUrl = useMemo(
    () => process.env.REACT_APP_SITE_URL || window.location.origin,
    []
  );
  const chatApiUrl = useMemo(() => {
    const configuredBase = process.env.REACT_APP_CHAT_API_URL;
    if (!configuredBase) return "/api/chat";
    return `${configuredBase.replace(/\/+$/, "")}/api/chat`;
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  const sendMessage = async () => {
    const question = normalizeWhitespace(input);
    if (!question || isLoading) return;

    const userMessage = { role: "user", text: question };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    const { pageText, links, pdfLinks } = collectPageContext();

    try {
      const response = await fetch(chatApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          siteUrl,
          pageUrl: window.location.href,
          pageText,
          links,
          pdfLinks,
          history: nextMessages.slice(-8),
        }),
      });

      const rawBody = await response.text();
      let data;
      try {
        data = JSON.parse(rawBody);
      } catch {
        throw new Error(
          "Chat API did not return JSON. Configure REACT_APP_CHAT_API_URL to your backend."
        );
      }

      if (!response.ok) {
        throw new Error(data?.details || data?.error || "Request failed.");
      }

      const reply =
        normalizeWhitespace(data?.answer) ||
        "I couldn't generate an answer from the available website content.";

      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `I couldn't complete that request. ${error.message}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 rounded-full bg-brand-dark px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
          aria-label="Open chatbot"
        >
          <MessageCircle size={18} />
          Ask AI
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-4 z-[60] flex h-[75vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl sm:right-6 sm:h-[560px]">
          <div className="flex items-center justify-between border-b border-black/5 bg-brand-dark px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot size={18} />
              <span className="text-sm font-semibold">Cincosol Assistant</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Close chatbot"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-brand-light/70 px-3 py-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-auto bg-brand-green text-white"
                    : "mr-auto border border-black/10 bg-white text-brand-dark"
                }`}
              >
                {message.text}
              </div>
            ))}

            {isLoading && (
              <div className="mr-auto inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2 text-sm text-brand-dark">
                <Loader2 size={15} className="animate-spin" />
                Reading website...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            className="flex items-center gap-2 border-t border-black/10 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about this website..."
              className="flex-1 rounded-full border border-black/10 px-4 py-2 text-sm outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/25"
            />
            <button
              type="submit"
              disabled={isLoading || !normalizeWhitespace(input)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
