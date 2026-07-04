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
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800">Chat History</h1>
      <p className="mt-1 text-sm text-slate-500">Your past questions and answers.</p>

      {chats.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-slate-500">No chat history yet.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {chats.map((chat) => (
            <div
              key={chat._id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs text-slate-400">
                  {new Date(chat.createdAt).toLocaleString()}
                </p>
                <button
                  onClick={() => handleDelete(chat._id)}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>

              <div className="mt-3">
                <p className="text-sm font-medium text-indigo-600">Q: {chat.question}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
                  {chat.answer}
                </p>
              </div>

              {chat.sources?.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold uppercase text-slate-400">Sources</p>
                  {chat.sources.map((src, i) => (
                    <SourceCitation key={i} source={src} />
                  ))}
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
