"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  type FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import {
  type Intent,
  matchIntent,
  suggestedQuestions,
} from "@/lib/ask-knowledge";

type Message =
  | { id: string; role: "user"; text: string }
  | {
      id: string;
      role: "bot";
      text: string;
      followUps?: readonly string[];
      pending?: boolean;
    };

const greeting: Message = {
  id: "greet",
  role: "bot",
  text: "こんにちは。hayaweb についての質問にお答えします。下のサジェストから選ぶか、自由に入力してください。\n\n* 実際の返答はあらかじめ用意したテンプレートからの選択です（外部AIは使っていません）。判断に迷う質問は Contact から直接ご相談ください。",
  followUps: suggestedQuestions,
};

export function AskChat() {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const inputId = useId();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: q,
    };
    const pendingMsg: Message = {
      id: `p-${Date.now()}`,
      role: "bot",
      text: "",
      pending: true,
    };
    setMessages((m) => [...m, userMsg, pendingMsg]);

    const result = matchIntent(q);
    setTimeout(
      () => {
        const reply = buildReply(result.intent);
        setMessages((m) => {
          const copy = m.slice(0, -1);
          return [...copy, reply];
        });
      },
      500 + Math.random() * 400,
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    ask(input);
    setInput("");
  };

  return (
    <div className="grid gap-px overflow-hidden rounded-sm border border-subtle bg-subtle md:min-h-[600px] lg:grid-cols-12">
      <div className="bg-background lg:col-span-8 flex flex-col">
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6"
        >
          {messages.map((m) => (
            <Bubble key={m.id} message={m} onAsk={ask} />
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-t border-subtle bg-background p-4 md:p-5"
        >
          <label htmlFor={inputId} className="sr-only">
            質問を入力
          </label>
          <input
            id={inputId}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="例: 料金はいくら？"
            className="flex-1 bg-transparent text-base outline-none placeholder:text-faint"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[13px] font-medium text-inverse transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            送る
            <span aria-hidden="true">↵</span>
          </button>
        </form>
      </div>

      <aside className="bg-background p-6 md:p-8 lg:col-span-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
          / Try asking
        </p>
        <ul className="mt-6 space-y-2">
          {suggestedQuestions.map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => ask(q)}
                className="w-full rounded-md border border-foreground/10 px-4 py-3 text-left text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-inverse"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-subtle pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
            / How it works
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            入力されたキーワードを8つのインテントに分類し、最もスコアが高いものに対応する応答テンプレートを返します。一致しない場合は Contact 誘導にフォールバック。
          </p>
        </div>
      </aside>
    </div>
  );
}

function Bubble({ message, onAsk }: { message: Message; onAsk: (q: string) => void }) {
  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-foreground px-5 py-3 text-[15px] leading-snug text-inverse">
          {message.text}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-start gap-3"
    >
      <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-subtle bg-subtle/40 px-5 py-3.5 text-[15px] leading-[1.7]">
        {message.pending ? (
          <TypingDots />
        ) : (
          <span className="whitespace-pre-wrap">{renderBotText(message.text)}</span>
        )}
      </div>
      <AnimatePresence>
        {message.followUps && message.followUps.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap gap-2"
          >
            {message.followUps.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => onAsk(f)}
                className="rounded-full border border-foreground/10 px-3.5 py-1.5 text-xs text-muted transition-colors hover:border-foreground hover:bg-foreground hover:text-inverse"
              >
                {f}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1.5 text-faint">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
    </span>
  );
}

function renderBotText(text: string): React.ReactNode {
  // Simple **bold** rendering
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-medium">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function buildReply(intent: Intent | null): Message {
  if (!intent) {
    return {
      id: `b-${Date.now()}`,
      role: "bot",
      text: "うまく理解できませんでした。下のサジェストから選ぶか、直接メールでご相談ください。",
      followUps: ["どう問い合わせる？", ...suggestedQuestions.slice(0, 3)],
    };
  }
  const response =
    intent.responses[Math.floor(Math.random() * intent.responses.length)];
  return {
    id: `b-${Date.now()}`,
    role: "bot",
    text: response,
    followUps: intent.followUps,
  };
}
