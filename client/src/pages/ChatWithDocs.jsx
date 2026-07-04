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
      await ask(`Roman Urdu explanation:\n${data.explanation}`, selectedIds.length ? selectedIds : undefined);
    } catch (err) {
      console.error(err);
    } finally {
      setExplaining(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row">
      <aside className="lg:w-80">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">
          Select Documents (optional)
        </h2>
        <p className="mb-4 text-xs text-slate-400">
          Leave empty to search all ready documents.
        </p>

        {documents.length === 0 ? (
          <p className="text-sm text-slate-500">No ready documents. Upload first.</p>
        ) : (
          <div className="max-h-[60vh] space-y-3 overflow-y-auto">
            {documents.map((doc) => (
              <DocumentCard
                key={doc._id}
                document={doc}
                selectable
                selected={selectedIds.includes(doc._id)}
                onSelect={toggleSelect}
              />
            ))}
          </div>
        )}
      </aside>

      <div className="flex flex-1 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <h1 className="font-semibold text-slate-800">Chat with Documents</h1>
          <div className="flex gap-2">
            {messages.some((m) => m.role === "assistant") && (
              <button
                onClick={handleExplainLast}
                disabled={explaining}
                className="rounded-lg bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 hover:bg-purple-200 disabled:opacity-50"
              >
                {explaining ? "..." : "Explain in Roman Urdu"}
              </button>
            )}
            {messages.length > 0 && (
              <button
                onClick={clear}
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4" style={{ minHeight: "400px" }}>
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              Ask a question about your uploaded material...
            </div>
          )}
          {messages.map((msg, i) => (
            <ChatBubble key={i} role={msg.role} content={msg.content} sources={msg.sources} />
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:0.1s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:0.2s]" />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && (
          <div className="mx-4 mb-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="border-t border-slate-100 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about your study material..."
              disabled={loading}
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Ask
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatWithDocs;
