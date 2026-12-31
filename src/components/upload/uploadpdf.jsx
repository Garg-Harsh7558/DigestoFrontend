import { useState } from "react";
import axios from "axios";
import pdficon from "../../assets/pdficon.svg";
import Chatbox from "./Chatbox.jsx";
import Clearchat from "./clearChat";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const Uploadpdf = () => {

  const [clearChat, setClearChat] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState("idle"); // "idle" | "uploading" | "success" | "error"
  const [message, setMessage] = useState("");

  const uploadFile = async (file) => {
    if (!file || status === "uploading") return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setSelectedFile(null);
      setStatus("error");
      setMessage("Please select a valid PDF file.");
      return;
    }

    if (!BACKEND_URI) {
      setSelectedFile(file);
      setStatus("error");
      setMessage("Missing VITE_BACKEND_URI in your .env file.");
      return;
    }

    setSelectedFile(file);
    setStatus("uploading");
    setMessage("Uploading and processing PDF...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(`${BACKEND_URI}/upload-pdf`, formData);
      setStatus("success");
      setMessage("PDF uploaded. Ready for questions.");
    } catch (error) {
      console.error("PDF upload failed:", error);
      const serverDetail = error.response?.data?.detail;
      setStatus("error");
      setMessage(
        typeof serverDetail === "string"
          ? serverDetail
          : "Upload failed. Check your backend and try again.",
      );
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = "";
  };

  const isUploading = status === "uploading";

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-950">
      {/* Sidebar */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-gray-800 p-4">
        <div className="space-y-4 rounded-2xl border border-blue-600 bg-cyan-950 p-5 shadow-xl shadow-amber-400/30">
          <label
            htmlFor="fileupload"
            className={`group flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-all duration-200 ${
              isUploading
                ? "cursor-not-allowed border-cyan-600 bg-cyan-900/20 opacity-75"
                : "cursor-pointer border-cyan-700 bg-cyan-900/30 hover:border-amber-400 hover:bg-cyan-900/60"
            }`}
          >
            <img
              src={pdficon}
              alt="PDF icon"
              className={`h-12 w-12 transition-transform duration-200 ${
                isUploading ? "animate-pulse" : "group-hover:scale-110"
              }`}
            />

            <div className="space-y-1">
              <p className="text-base font-semibold text-amber-400 group-hover:text-amber-300">
                {isUploading
                  ? "Uploading PDF..."
                  : selectedFile
                    ? "Replace PDF"
                    : "Click to upload a PDF"}
              </p>
              <p className="text-xs text-cyan-200/70">PDF files only</p>
            </div>

            <input
              id="fileupload"
              className="hidden"
              type="file"
              accept="application/pdf"
              disabled={isUploading}
              onChange={handleFileChange}
            />
          </label>

          {/* Selected file info */}
          {selectedFile && (
            <div className="min-w-0 rounded-lg border border-cyan-800 bg-cyan-900/40 px-3 py-2">
              <p
                className="truncate text-sm font-medium text-amber-50"
                title={selectedFile.name}
              >
                {selectedFile.name}
              </p>
              <p className="text-xs text-cyan-300/80">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
          )}

          {/* Status / error feedback */}
          {message && (
            <p
              className={`rounded-lg border px-3 py-2 text-xs ${
                status === "success"
                  ? "border-emerald-700/60 bg-emerald-950/60 text-emerald-300"
                  : status === "error"
                    ? "border-rose-700/60 bg-rose-950/60 text-rose-300"
                    : "border-cyan-700/60 bg-cyan-900/40 text-cyan-200"
              }`}
            >
              {message}
            </p>
          )}

          {status === "error" && selectedFile && (
            <button
              type="button"
              onClick={() => uploadFile(selectedFile)}
              className="w-full rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-amber-400"
            >
              Retry upload
            </button>
          )}
        </div>
        {/* Clear chat directly below the card */}
       
          <div className="clearchat"><Clearchat setClearChat={setClearChat} /></div>
      </aside>

      {/* Main chat area */}
      <main className="min-w-0 flex-1">
        <Chatbox clearChat={clearChat} setClearChat={setClearChat} />
      </main>
    </div>
  );
};

export default Uploadpdf;
