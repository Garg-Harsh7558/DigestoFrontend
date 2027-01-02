import { useState, useEffect } from "react";
import axios from "axios";
const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;
const Clearchat = ({ setClearChat }) => {
  let [data, setData] = useState("Clear Chat");
  useEffect(() => {
    if (data !== "Chat cleared") return;

    const timer = setTimeout(() => {
      setData("Clear Chat");
    }, 2000); // 2000 ms = 2 seconds

    return () => clearTimeout(timer);
  }, [data]);
  async function deleteHistory() {
    try {
      const response = await axios.post(`${BACKEND_URI}/clearchat`);
      setData("Chat cleared");
      setClearChat(prev=>!prev);
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <button
        type="button"
        className={`flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-all duration-200 ${
          data === "Chat cleared"
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
            : "border-rose-500/30 bg-rose-500/10 text-rose-300 hover:border-rose-500/60 hover:bg-rose-500/20"
        }`}
        onClick={deleteHistory}
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {data === "Chat cleared" ? (
            <polyline points="20 6 9 17 4 12" />
          ) : (
            <>
              <path d="M3 6h18" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </>
          )}
        </svg>
        {data}
      </button>
    </>
  );
};

export default Clearchat;
