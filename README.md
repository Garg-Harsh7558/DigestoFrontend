# PDF Digester — Frontend

React + Vite frontend for **PDF Digester**, providing a split-pane PDF upload sidebar and a Markdown-rendered Q&A chat interface connected to the FastAPI RAG backend.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **HTTP Client:** Axios
- **Routing:** `react-router-dom`
- **Markdown Rendering:** `react-markdown` + `remark-gfm`

## Project Structure

```text
frontend/
├── index.html
├── vite.config.js
└── src/
    ├── App.jsx                              # Router setup (/)
    ├── main.jsx                             # React entry point
    ├── App.css
    ├── assets/pdficon.svg
    └── components/upload/
        ├── uploadpdf.jsx                    # Sidebar PDF uploader & main layout
        ├── Chatbox.jsx                      # RAG Q&A chat thread & prompt form
        └── clearChat.jsx                    # Clear chat & Pinecone vector reset button
```

## Environment Variables

Create a `.env` file in `frontend/`:

```env
VITE_BACKEND_URI=http://127.0.0.1:8000
```

## Scripts

```bash
cd frontend
npm install
npm run dev      # Start Vite dev server
npm run lint     # Run ESLint
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build
```
