import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

const Chatbox = () => {
 const [messages, setMessages] = useState([["ai", "Hello there!\n\nUpload your PDF and start a session.\n\nIf uploaded, you can continue texting."]]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  
useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
}, [messages, loading]);

  const get_response = async (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setQuestion("");
    setLoading(true);

    try {
      const response = await axios.post(`${BACKEND_URI}/generate-llm`, {
        question: trimmed,
      });

      setMessages(response.data.chat_history);
    } catch (error) {
      console.error("Failed to fetch response:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <div className="flex h-13 shrink-0 items-center justify-between border-b border-slate-800/80 bg-slate-900/40 px-5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-sm font-medium text-slate-200">Document Q&amp;A</span>
        </div>
        <span className="text-xs text-slate-400">
          Ask questions grounded in your uploaded PDF
        </span>
      </div>

      {/* Chat history */}
      <div className="custom-scrollbar flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-5">
          {messages.map(([role, data], index) => {
            if (role === "human") {
              return (
                <div key={index} className="animate-msg flex justify-end">
                  <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-cyan-700 px-4 py-3 text-[15px] leading-relaxed text-white shadow-sm">
                    {data}
                  </div>
                </div>
              );
            }

            if (role === "ai" || role === "assistant") {
              return (
                <div key={index} className="animate-msg flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-xs font-bold text-amber-400 ring-1 ring-amber-400/30">
                    AI
                  </div>
                  <div className="markdown-body min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-slate-800 bg-slate-900/90 px-4 py-3.5 shadow-sm">
                    <Markdown remarkPlugins={[remarkGfm]}>{data}</Markdown>
                  </div>
                </div>
              );
            }

            return null;
          })}

          {loading && (
            <div className="animate-msg flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-xs font-bold text-amber-400 ring-1 ring-amber-400/30">
                AI
              </div>
              <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-tl-sm border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-cyan-300">
                <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />
                <span>Thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Bottom Bar Wrapper */}
      <div className="border-t border-slate-800/80 bg-slate-900/40 px-4 py-3 sm:px-6">
        <form
          onSubmit={get_response}
          className="mx-auto flex max-w-3xl items-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-900 p-2 shadow-inner focus-within:border-amber-400/60 focus-within:ring-1 focus-within:ring-amber-400/30"
        >
          <input
            className="flex-1 bg-transparent px-3 py-1.5 text-sm text-white placeholder:text-slate-500 outline-none sm:text-base"
            type="text"
            placeholder="Ask a question about your PDF..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Ask</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbox;