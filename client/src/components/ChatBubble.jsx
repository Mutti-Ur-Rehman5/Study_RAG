const ChatBubble = ({ role, content, sources }) => {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-xs transition-all ${
          isUser
            ? "bg-emerald-600 text-white rounded-br-none"
            : "border border-slate-100 bg-white text-slate-800 rounded-bl-none ring-1 ring-slate-100/50"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm leading-relaxed font-medium">{content}</p>

        {!isUser && sources?.length > 0 && (
          <div className="mt-3 border-t border-slate-100 pt-3">
            <div className="flex items-center gap-1.5 mb-2">
              <svg className="h-3.5 w-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                Sources Cited
              </p>
            </div>
            <div className="space-y-2">
              {sources.map((src, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-700 truncate max-w-[80%]">
                      {src.fileName}
                    </span>
                    {src.pageNumber && (
                      <span className="shrink-0 rounded bg-slate-100 px-1 py-0.5 text-[9px] font-bold text-slate-500">
                        Page {src.pageNumber}
                      </span>
                    )}
                  </div>
                  {src.snippet && (
                    <p className="mt-1.5 text-[11px] text-slate-500 leading-normal line-clamp-3 italic">
                      "{src.snippet.trim()}"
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
