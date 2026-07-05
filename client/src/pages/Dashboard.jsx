import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getDocuments } from "../services/documentService";
import DocumentCard from "../components/DocumentCard";
import studyHero from "../assets/study_hero.png";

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
    { 
      to: "/upload", 
      title: "Upload Documents", 
      desc: "Add PDFs, DOCX, PPTX slides", 
      color: "emerald",
      icon: (
        <svg className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      )
    },
    { 
      to: "/chat", 
      title: "Chat with Docs", 
      desc: "Ask questions with citations", 
      color: "emerald",
      icon: (
        <svg className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    { 
      to: "/quiz", 
      title: "Generate Quiz", 
      desc: "MCQs from your material", 
      color: "amber",
      icon: (
        <svg className="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 002-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    },
    { 
      to: "/flashcards", 
      title: "Revision Cards", 
      desc: "Quick conceptual memory decks", 
      color: "amber",
      icon: (
        <svg className="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Hero Banner Section */}
      <div className="relative mb-8 overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-900/90 to-emerald-800 p-6 text-white md:p-8">
        <div className="relative z-10 flex flex-col justify-between md:w-3/5">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              Personal Study Assistant
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Hello, {user?.name}!
            </h1>
            <p className="mt-2 text-sm text-emerald-100/90 leading-relaxed md:text-base">
              Welcome back to your personalized workspace. Upload materials, search course notes, and let AI build quizzes and flashcards for your exams.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/upload"
              className="rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-900 shadow-sm hover:bg-amber-400 active:scale-95 transition-all"
            >
              Upload Material
            </Link>
            <Link
              to="/chat"
              className="rounded-xl bg-white/10 border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 active:scale-95 transition-all"
            >
              Ask AI Assistant
            </Link>
          </div>
        </div>
        
        {/* Right side floating illustration */}
        <div className="absolute right-4 bottom-0 top-0 hidden w-1/3 items-center justify-center md:flex">
          <img
            src={studyHero}
            alt="Study Hero Illustration"
            className="max-h-48 object-contain drop-shadow-xl animate-[pulse_8s_infinite]"
          />
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Documents</p>
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-emerald-700">{documents.length}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Ready for Chat</p>
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-emerald-500">{readyCount}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:col-span-2 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">System Architecture</p>
            <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
          <p className="mt-2 text-base font-semibold text-slate-700">MERN RAG Platform</p>
          <p className="text-xs text-slate-400">Embedded vector storage & semantic search citations</p>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <h2 className="mb-4 text-base font-bold text-slate-700 uppercase tracking-wider">Quick Actions</h2>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition-all duration-300 ${
              link.color === "emerald"
                ? "border-slate-200 hover:border-emerald-500/50 hover:shadow-md hover:-translate-y-0.5"
                : "border-slate-200 hover:border-amber-500/50 hover:shadow-md hover:-translate-y-0.5"
            }`}
          >
            <div>
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
                link.color === "emerald" ? "bg-emerald-50" : "bg-amber-50"
              }`}>
                {link.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-sm md:text-base">{link.title}</h3>
              <p className="mt-1.5 text-xs text-slate-400 leading-normal">{link.desc}</p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-emerald-600">
              <span>Go</span>
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Documents Table/Grid */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-700 uppercase tracking-wider">Recent Documents</h2>
        <Link to="/upload" className="text-xs font-bold text-emerald-600 hover:underline">View All</Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-7 w-7 animate-spin rounded-full border-3 border-emerald-600 border-t-transparent" />
        </div>
      ) : documents.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-semibold text-slate-400">No study documents added yet.</p>
          <Link
            to="/upload"
            className="mt-3 inline-block rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
          >
            Upload your first notes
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
