const statusStyles = {
  processing: "bg-amber-50 text-amber-700 border-amber-200",
  ready: "bg-emerald-50 text-emerald-700 border-emerald-200",
  failed: "bg-rose-50 text-rose-700 border-rose-200",
};

const FileIcon = ({ type }) => {
  const isPdf = type?.toLowerCase() === "pdf";
  const isPptx = type?.toLowerCase() === "pptx";
  return (
    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
      isPdf 
        ? "border-rose-100 bg-rose-50 text-rose-600" 
        : isPptx 
          ? "border-amber-100 bg-amber-50 text-amber-600" 
          : "border-emerald-100 bg-emerald-50 text-emerald-600"
    }`}>
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    </div>
  );
};

const DocumentCard = ({ document, onDelete, selectable, selected, onSelect }) => {
  return (
    <div
      className={`relative rounded-xl border bg-white p-4.5 shadow-xs transition-all duration-300 ${
        selectable && selected
          ? "border-emerald-500 ring-2 ring-emerald-100/80 shadow-md scale-[1.01]"
          : "border-slate-200 hover:border-slate-300 hover:shadow-md"
      } ${selectable ? "cursor-pointer" : ""}`}
      onClick={() => selectable && onSelect?.(document._id)}
    >
      <div className="flex items-start gap-3">
        <FileIcon type={document.fileType} />

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-slate-800 text-sm md:text-base" title={document.fileName}>
            {document.fileName}
          </h3>
          
          <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs">
            <span className="rounded bg-slate-100 px-2 py-0.5 font-bold uppercase tracking-wider text-slate-600 text-[10px]">
              {document.fileType}
            </span>
            {document.courseTag && (
              <span className="rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
                {document.courseTag}
              </span>
            )}
            {document.companyTag && (
              <span className="rounded bg-amber-50 px-2 py-0.5 font-medium text-amber-700">
                {document.companyTag}
              </span>
            )}
          </div>

          {document.totalChunks > 0 && (
            <p className="mt-2 text-[11px] font-medium text-slate-400">
              {document.totalChunks} chunks indexed
            </p>
          )}

          {document.errorMessage && (
            <p className="mt-2 text-xs font-semibold text-rose-600">
              {document.errorMessage}
            </p>
          )}
        </div>

        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
            statusStyles[document.status] || statusStyles.processing
          }`}
        >
          {document.status}
        </span>
      </div>

      {onDelete && (
        <div className="mt-3 flex justify-end border-t border-slate-100 pt-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(document._id);
            }}
            className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 active:scale-95 transition-all"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default DocumentCard;
