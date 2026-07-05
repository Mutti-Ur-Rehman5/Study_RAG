import { useCallback, useEffect, useState } from "react";
import {
  uploadDocument,
  getDocuments,
  deleteDocument,
} from "../services/documentService";
import UploadDropzone from "../components/UploadDropzone";
import DocumentCard from "../components/DocumentCard";

const DocumentUpload = () => {
  const [documents, setDocuments] = useState([]);
  const [courseTag, setCourseTag] = useState("");
  const [companyTag, setCompanyTag] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fetchDocs = useCallback(async () => {
    const { data } = await getDocuments();
    setDocuments(data);
  }, []);

  useEffect(() => {
    fetchDocs();
    const interval = setInterval(fetchDocs, 5000);
    return () => clearInterval(interval);
  }, [fetchDocs]);

  const handleUpload = async (file) => {
    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    if (courseTag) formData.append("courseTag", courseTag);
    if (companyTag) formData.append("companyTag", companyTag);

    try {
      await uploadDocument(formData);
      await fetchDocs();
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this document and all its indexed data?")) return;
    await deleteDocument(id);
    await fetchDocs();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Upload Documents</h1>
        <p className="mt-1 text-sm text-slate-500">
          Upload course slides, class notes, or mock placement interview prep materials.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">Document Classification tags</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Course Tag (optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Operating Systems, DBMS, Algos"
              value={courseTag}
              onChange={(e) => setCourseTag(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Company Tag (optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Google, Amazon, Microsoft"
              value={companyTag}
              onChange={(e) => setCompanyTag(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <UploadDropzone onUpload={handleUpload} uploading={uploading} />
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-600">
          {error}
        </div>
      )}

      <h2 className="mb-4 mt-10 text-base font-bold text-slate-700 uppercase tracking-wider">
        Your Indexed Library ({documents.length})
      </h2>

      {documents.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-semibold text-slate-400">Your document index is currently empty.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {documents.map((doc) => (
            <DocumentCard
              key={doc._id}
              document={doc}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;
