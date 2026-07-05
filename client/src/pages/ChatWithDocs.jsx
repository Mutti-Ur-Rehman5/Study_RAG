import { useEffect, useRef, useState } from "react";
import { getDocuments } from "../services/documentService";
import { explainInUrdu } from "../services/generationService";
import { useChat } from "../hooks/useChat";
import DocumentCard from "../components/DocumentCard";
import ChatBubble from "../components/ChatBubble";

const ChatWithDocs = () => {
  const { messages, loading, error, ask, clear } = useChat();
  const [documents, setDocuments] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [question, setQuestion] = useState("");
  const [explaining, setExplaining] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    getDocuments().then(({ data }) => {
      const ready = data.filter((d) => d.status === "ready");
      setDocuments(ready);
    });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || loading) return;

    const q = question.trim();
    setQuestion("");
    await ask(q, selectedIds.length ? selectedIds : undefined);
  };

  const handleExplainLast = async () => {
    const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
    if (!lastAssistant) return;

    setExplaining(true);
    try {
      const { data } = await explainInUrdu(lastAssistant.content);
      setQuestion("");
      await ask(`Roman Urdu Explanation:\n${data.explanation}`, selectedIds.length ? selectedIds : undefined);
    } catch (err) {
      console.error(err);
    } finally {
      setExplaining(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row">
      {/* Sidebar: Documents Selector */}
      <aside className="shrink-0 lg:w-80">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Document Selection
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Select specific documents to chat with, or leave empty to query your entire library.
          </p>

          <div className="mt-4 max-h-[50vh] space-y-3 overflow-y-auto pr-1">
            {documents.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs font-medium text-slate-400">
                No ready documents. Upload files to get started.
              </div>
            ) : (
              documents.map((doc) => (
                <DocumentCard
                  key={doc._id}
                  document={doc}
                  selectable
                  selected={selectedIds.includes(doc._id)}
                  onSelect={toggleSelect}
                />
              ))
            )}
          </div>
        </div>
      </aside>

      {/* Main Chat Interface */}
      <div className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {/* Chat Pane Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h1 className="font-bold text-slate-800 text-sm md:text-base">Chat with Documents</h1>
          </div>
          
          <div className="flex gap-2">
            {messages.some((m) => m.role === "assistant") && (
              <button
                onClick={handleExplainLast}
                disabled={explaining}
                className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:from-amber-600 hover:to-amber-700 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 11.37 7.37 16.5 3 19" />
                </svg>
                {explaining ? "Translating..." : "Explain in Roman Urdu"}
              </button>
            )}
            {messages.length > 0 && (
              <button
                onClick={clear}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 shadow-xs hover:bg-slate-50 hover:text-rose-600 active:scale-95 transition-all cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Chat Bubbles Stream */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5" style={{ minHeight: "420px", maxHeight: "60vh" }}>
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center py-20">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-xs">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-800 text-sm md:text-base">Ask Your Library</h3>
              <p className="mt-1 text-xs text-slate-400 max-w-xs leading-normal">
                Query course slides, concepts, exam questions. Your assistant will search citations and answer instantly.
              </p>
            </div>
          )}
          
          {messages.map((msg, i) => (
            <ChatBubble key={i} role={msg.role} content={msg.content} sources={msg.sources} />
          ))}
          
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3.5 shadow-xs ring-1 ring-slate-100/50">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:0.3s]" />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && (
          <div className="mx-5 mb-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-600">
            {error}
          </div>
        )}

        {/* Query Input Form */}
        <form onSubmit={handleSubmit} className="border-t border-slate-100 bg-slate-50/20 p-5">
          <div className="flex gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={loading ? "Generating response..." : "Ask about your study material..."}
              disabled={loading}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-xs focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200 disabled:bg-slate-100 disabled:text-slate-400"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="flex items-center justify-center rounded-xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shrink-0"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatWithDocs;
