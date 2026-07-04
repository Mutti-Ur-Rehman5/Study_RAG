const statusStyles = {
  processing: "bg-yellow-100 text-yellow-700",
  ready: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
};

const DocumentCard = ({ document, onDelete, selectable, selected, onSelect }) => {
  return (
    <div
      className={`rounded-xl border bg-white p-4 shadow-sm transition ${
        selectable && selected
          ? "border-indigo-500 ring-2 ring-indigo-200"
          : "border-slate-200"
      } ${selectable ? "cursor-pointer hover:border-indigo-300" : ""}`}
      onClick={() => selectable && onSelect?.(document._id)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium text-slate-800">
            {document.fileName}
          </h3>
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">
            <span className="uppercase">{document.fileType}</span>
            {document.courseTag && (
              <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-indigo-600">
                {document.courseTag}
              </span>
            )}
            {document.companyTag && (
              <span className="rounded bg-purple-50 px-1.5 py-0.5 text-purple-600">
                {document.companyTag}
              </span>
            )}
          </div>
          {document.totalChunks > 0 && (
            <p className="mt-1 text-xs text-slate-400">
              {document.totalChunks} chunks indexed
            </p>
          )}
          {document.errorMessage && (
            <p className="mt-1 text-xs text-red-500">{document.errorMessage}</p>
          )}
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            statusStyles[document.status] || statusStyles.processing
          }`}
        >
          {document.status}
        </span>
      </div>

      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(document._id);
          }}
          className="mt-3 text-xs font-medium text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default DocumentCard;
