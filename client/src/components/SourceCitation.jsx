import { useState } from "react";

const SourceCitation = ({ source }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      onClick={() => setExpanded(!expanded)}
      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs hover:bg-slate-100"
    >
      <span className="font-medium text-indigo-600">{source.fileName}</span>
      {source.pageNumber && (
        <span className="ml-1 text-slate-400">Page {source.pageNumber}</span>
      )}
      {expanded && source.snippet && (
        <p className="mt-2 text-slate-600">{source.snippet}</p>
      )}
    </button>
  );
};

export default SourceCitation;
