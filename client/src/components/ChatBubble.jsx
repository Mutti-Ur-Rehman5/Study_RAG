const ChatBubble = ({ role, content, sources }) => {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-indigo-600 text-white"
            : "border border-slate-200 bg-white text-slate-800 shadow-sm"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{content}</p>

        {!isUser && sources?.length > 0 && (
          <div className="mt-3 border-t border-slate-100 pt-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Sources
            </p>
            <div className="space-y-2">
              {sources.map((src, i) => (
                <div
                  key={i}
                  className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600"
                >
                  <span className="font-medium text-indigo-600">
                    {src.fileName}
                  </span>
                  {src.pageNumber && (
                    <span className="ml-1 text-slate-400">
                      (p. {src.pageNumber})
                    </span>
                  )}
                  {src.snippet && (
                    <p className="mt-1 line-clamp-2 text-slate-500">
                      {src.snippet}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
