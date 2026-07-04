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
      <h1 className="text-2xl font-bold text-slate-800">Upload Documents</h1>
      <p className="mt-1 text-sm text-slate-500">
        Upload course slides, notes, or interview prep material.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Course Tag (optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Operating Systems, DBMS"
            value={courseTag}
            onChange={(e) => setCourseTag(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Company Tag (optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Google, Amazon"
            value={companyTag}
            onChange={(e) => setCompanyTag(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="mt-6">
        <UploadDropzone onUpload={handleUpload} uploading={uploading} />
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <h2 className="mb-4 mt-10 text-lg font-semibold text-slate-800">
        Your Documents
      </h2>

      {documents.length === 0 ? (
        <p className="text-sm text-slate-500">No documents uploaded yet.</p>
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
