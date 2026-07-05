import { useCallback, useState } from "react";

const UploadDropzone = ({ onUpload, uploading }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = useCallback(
    (files) => {
      if (files?.length && onUpload) {
        onUpload(files[0]);
      }
    },
    [onUpload]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ${
        dragOver
          ? "border-emerald-500 bg-emerald-50/50 shadow-inner scale-[1.01]"
          : "border-slate-300 bg-white hover:border-emerald-400/80 hover:shadow-md"
      }`}
    >
      <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 ${
        dragOver ? "bg-emerald-100 text-emerald-600 scale-110" : "bg-emerald-50 text-emerald-600"
      }`}>
        <svg 
          className={`h-7 w-7 transition-transform duration-500 ${uploading ? "animate-bounce" : ""}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
      </div>

      <p className="text-base font-semibold text-slate-700">
        {uploading ? "Analyzing & Indexing..." : "Drag & drop your study file here"}
      </p>
      <p className="mt-1 text-sm text-slate-400">
        Supports PDF, DOCX, or PPTX up to 20MB
      </p>

      <div className="mt-5">
        <label className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 active:scale-95 transition-all duration-200 ${
          uploading ? "opacity-50 pointer-events-none" : ""
        }`}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Browse Files
          <input
            type="file"
            className="hidden"
            accept=".pdf,.docx,.pptx"
            disabled={uploading}
            onChange={(e) => handleFiles(e.target.files)}
          />
        </label>
      </div>

      {uploading && (
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-slate-100">
          <div className="h-full bg-emerald-500 animate-[shimmer_1.5s_infinite] w-full" style={{
            backgroundImage: "linear-gradient(90deg, #10b981 0%, #34d399 50%, #10b981 100%)",
            backgroundSize: "200% 100%"
          }} />
        </div>
      )}
    </div>
  );
};

export default UploadDropzone;
