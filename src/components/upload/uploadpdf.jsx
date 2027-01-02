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

  const [clearChat, setClearChat] = useState(false);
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
    <div className="flex h-screen w-full flex-col overflow-hidden bg-slate-950 text-slate-100 md:flex-row">
      {/* Sidebar */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-800/80 bg-slate-900/60 p-4 md:w-80 md:border-r md:border-b-0">
        <div className="space-y-4">
          {/* Brand header */}
          <div className="flex items-center gap-2.5 px-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-400/30">
              <img src={pdficon} alt="PDF Digester" className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-white">
                PDF Digester
              </h1>
              <p className="text-[11px] text-slate-400">
                Upload &amp; query your documents
              </p>
            </div>
          </div>

          {/* Upload Card */}
          <div className="space-y-3.5 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-lg shadow-black/25">
            <label
              htmlFor="fileupload"
              className={`group flex min-h-44 w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-5 text-center transition-all duration-200 ${
                isUploading
                  ? "cursor-not-allowed border-cyan-500/40 bg-cyan-950/20 opacity-75"
                  : "cursor-pointer border-slate-700 bg-slate-950/50 hover:border-amber-400/70 hover:bg-slate-800/60"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/90 ring-1 ring-slate-700 transition-transform duration-200 ${
                  isUploading
                    ? "animate-pulse ring-cyan-500/40"
                    : "group-hover:scale-105 group-hover:ring-amber-400/40"
                }`}
              >
                <img src={pdficon} alt="PDF icon" className="h-7 w-7" />
              </div>

              <div className="space-y-1">
                <p className="text-sm font-semibold text-amber-400 transition group-hover:text-amber-300">
                  {isUploading
                    ? "Uploading PDF..."
                    : selectedFile
                      ? "Replace PDF"
                      : "Click to upload a PDF"}
                </p>
                <p className="text-xs text-slate-400">PDF files only</p>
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
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                  <img src={pdficon} alt="" className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-xs font-medium text-slate-100"
                    title={selectedFile.name}
                  >
                    {selectedFile.name}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>
            )}

            {/* Status / error feedback */}
            {message && (
              <p
                className={`rounded-xl border px-3 py-2 text-xs leading-relaxed ${
                  status === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : status === "error"
                      ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                      : "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
                }`}
              >
                {message}
              </p>
            )}

            {status === "error" && selectedFile && (
              <button
                type="button"
                onClick={() => uploadFile(selectedFile)}
                className="w-full cursor-pointer rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
              >
                Retry upload
              </button>
            )}
          </div>
        </div>

        {/* Clear chat directly below */}
        <div className="clearchat mt-4">
          <Clearchat setClearChat={setClearChat} />
        </div>
      </aside>

      {/* Main chat area */}
      <main className="min-h-0 min-w-0 flex-1">
        <Chatbox key={clearChat} />
      </main>
    </div>
  );
};

export default Uploadpdf;
