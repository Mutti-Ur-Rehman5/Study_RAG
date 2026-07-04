import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getDocuments } from "../services/documentService";
import DocumentCard from "../components/DocumentCard";

const Dashboard = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocuments()
      .then(({ data }) => setDocuments(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const readyCount = documents.filter((d) => d.status === "ready").length;

  const quickLinks = [
    { to: "/upload", title: "Upload Documents", desc: "Add PDFs, DOCX, PPTX", color: "indigo" },
    { to: "/chat", title: "Chat with Docs", desc: "Ask questions with citations", color: "emerald" },
    { to: "/quiz", title: "Generate Quiz", desc: "MCQs from your material", color: "amber" },
    { to: "/flashcards", title: "Flashcards", desc: "Quick revision cards", color: "purple" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Hello, {user?.name}!
        </h1>
        <p className="mt-1 text-slate-500">
          Your AI-powered study assistant for courses and placement prep.
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Documents</p>
          <p className="mt-1 text-3xl font-bold text-indigo-600">{documents.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Ready for Chat</p>
          <p className="mt-1 text-3xl font-bold text-green-600">{readyCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2">
          <p className="text-sm text-slate-500">Platform</p>
          <p className="mt-1 text-lg font-semibold text-slate-800">
            MERN + RAG with source citations
          </p>
        </div>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-slate-800">Quick Actions</h2>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
          >
            <h3 className="font-semibold text-slate-800">{link.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{link.desc}</p>
          </Link>
        ))}
      </div>

      <h2 className="mb-4 text-lg font-semibold text-slate-800">Recent Documents</h2>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        </div>
      ) : documents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-slate-500">No documents yet.</p>
          <Link
            to="/upload"
            className="mt-3 inline-block text-sm font-medium text-indigo-600 hover:underline"
          >
            Upload your first document
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {documents.slice(0, 6).map((doc) => (
            <DocumentCard key={doc._id} document={doc} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
