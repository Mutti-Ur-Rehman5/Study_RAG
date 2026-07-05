import { useState } from "react";

const SourceCitation = ({ source }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50/50 shadow-2xs hover:bg-slate-50 transition-colors">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-semibold text-slate-700"
      >
        <span className="font-bold text-emerald-700 hover:underline truncate max-w-[80%]">
          {source.fileName}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          {source.pageNumber && (
            <span className="rounded bg-slate-200/60 px-1.5 py-0.5 text-[9px] font-bold text-slate-500">
              Page {source.pageNumber}
            </span>
          )}
          <svg
            className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      {expanded && source.snippet && (
        <div className="border-t border-slate-100 bg-white p-3 text-xs text-slate-600 leading-relaxed italic">
          "{source.snippet.trim()}"
        </div>
      )}
    </div>
  );
};

export default SourceCitation;
