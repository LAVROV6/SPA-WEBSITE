'use client';

import { useEffect, useRef, useState } from 'react';
import { faqs } from '@/lib/data';

type Message = { role: 'user' | 'assistant'; content: string };

const suggestions = faqs.filter((_, i) => [1, 3, 4].includes(i)).map((f) => f.q);

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello. Ask me about treatments, prices, hours, or how booking works.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next: Message[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: data.reply || 'I could not find an answer. Please call us and we will help.' },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: 'I could not connect just now. Please try again, or call us.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Aria"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false);
          }}
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[360px] h-[min(520px,70vh)] bg-limewash border border-bark/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="bg-olive text-paper px-5 py-4 flex items-center justify-between">
            <div>
              <p className="font-display text-lg leading-none">Ask Aria</p>
              <p className="text-xs text-paper/65 mt-1">Answers about treatments and visits</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1 text-paper/80 hover:text-paper focus-ring"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-live="polite">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-sm leading-relaxed max-w-[88%] px-3.5 py-2.5 rounded-2xl ${
                  m.role === 'user'
                    ? 'bg-umber text-paper ml-auto rounded-br-md'
                    : 'bg-paper text-bark rounded-bl-md'
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="bg-paper w-fit px-4 py-3 rounded-2xl rounded-bl-md flex gap-1" aria-label="Aria is typing">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="w-1.5 h-1.5 rounded-full bg-bark animate-[blink_1.2s_infinite]"
                    style={{ animationDelay: `${d * 0.2}s` }}
                  />
                ))}
              </div>
            )}
            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="text-xs border border-moss/50 text-olive rounded-full px-3 py-1.5 hover:bg-sage-light focus-ring"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-bark/10 flex gap-2"
          >
            <label htmlFor="chat-input" className="sr-only">Your question</label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question"
              className="flex-1 bg-paper rounded-full px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-moss/40"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-olive text-paper rounded-full px-5 py-2.5 text-sm font-medium disabled:opacity-40 focus-ring"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="bg-umber text-paper w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-umber-dark transition-colors focus-ring"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M5 6.5C5 5.7 5.7 5 6.5 5h11c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5H11l-4 3.5V16h-.5C5.7 16 5 15.3 5 14.5z" />
          )}
        </svg>
      </button>
    </div>
  );
}
