import { useEffect, useState } from "react";
import { getChatHistory, deleteChat } from "../services/chatService";
import SourceCitation from "../components/SourceCitation";

const ChatHistory = () => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getChatHistory()
      .then(({ data }) => setChats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this chat?")) return;
    await deleteChat(id);
    setChats((prev) => prev.filter((c) => c._id !== id));
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-7 w-7 animate-spin rounded-full border-3 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Chat History</h1>
        <p className="mt-1 text-sm text-slate-500">Review your past questions and explanations.</p>
      </div>

      {chats.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-semibold text-slate-400">No chat history records yet.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {chats.map((chat) => (
            <div
              key={chat._id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {new Date(chat.createdAt).toLocaleString()}
                </span>
                <button
                  onClick={() => handleDelete(chat._id)}
                  className="flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 active:scale-95 transition-all"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>

              <div className="mt-4">
                <div className="flex items-start gap-2">
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-700">Q</span>
                  <p className="text-sm font-bold text-slate-800 leading-snug">{chat.question}</p>
                </div>
                
                <div className="mt-3 flex items-start gap-2 border-l-2 border-emerald-500/30 pl-3">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600 font-medium">
                    {chat.answer}
                  </p>
                </div>
              </div>

              {chat.sources?.length > 0 && (
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Sources Referenced</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {chat.sources.map((src, i) => (
                      <SourceCitation key={i} source={src} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatHistory;
