import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

const Chatbox = ({clearChat, setClearChat}) => {
 const [messages, setMessages] = useState([["system", "Hidden system instruction — this should not render."],
  ["human", "Summarize the main sections of this PDF."],
  [
    "ai",
    "## PDF Summary\n\nHere are the key takeaways:\n\n- **Goal:** Build a PDF Q&A chat app.\n- **Stack:** React, Tailwind CSS, and FastAPI.\n- **Formatting:** Headings, bullets, and tables should look styled.\n\n| Phase | Duration | Status |\n| --- | --- | --- |\n| Setup | 1 week | Done |\n| Chat UI | 1 week | In Progress |",
  ],
  ["human", "Show me an example request payload."],
  [
    "assistant",
    "Send a JSON body with `question`:\n\n```json\n{\n  \"question\": \"What is the deadline?\"\n}\n```",
  ],
  [
    "human",
    "This is a longer user message to verify text wrapping, max-w-3xl sizing, and right-side alignment without pushing against the bottom input bar.",
  ],
  [
    "ai",
    "Checklist for your UI:\n\n1. **System tuple** is hidden.\n2. **Human bubbles** sit on the right.\n3. **Both `\"ai\"` and `\"assistant\"`** render Markdown cleanly.",
  ],]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  useEffect(() => {
    if (clearChat) {
      setMessages([["ai", "Hello there!\n\nUpload your PDF and start a session."]]);
      setClearChat(0);
    }
  }, [clearChat, setClearChat]);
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

      // Use console.log(response.data) to confirm the exact shape FastAPI returns
      setMessages(response.data.chat_history);
      console.log(response)
    } catch (error) {
      console.error("Failed to fetch response:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full flex-col border-2 border-black bg-gray-500 text-amber-50">
      {/* Chat history */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map(([role, data], index) => {
          if (role === "human") {
            return (
              <div
                key={index}
                className="ml-auto w-fit max-w-3xl rounded-2xl bg-cyan-800 p-4 text-base text-white"
              >
                {data}
              </div>
            );
          }

          if (role === "ai" || role === "assistant") {
            return (
              <div
                key={index}
                className="prose prose-invert max-w-3xl rounded-2xl bg-gray-800 p-4 text-base text-amber-50"
              >
                <Markdown remarkPlugins={[remarkGfm]}>{data}</Markdown>
              </div>
            );
          }

          return null;
        })}

        {loading && (
          <div className="w-fit rounded-2xl bg-gray-800 px-4 py-3 text-sm text-cyan-300">
            Thinking...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Bottom Bar Wrapper */}
      <form onSubmit={get_response} className="flex items-center gap-3 p-3">
        <input
          className="flex-1 rounded-2xl bg-gray-800 px-4 py-2 text-lg text-white outline-none"
          type="text"
          placeholder="Ask relative context"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="rounded-2xl bg-amber-500 px-6 py-2 text-lg font-semibold text-black hover:bg-amber-400 disabled:opacity-50"
        >
          Ask
        </button>
      </form>
    </div>
  );
};

export default Chatbox;