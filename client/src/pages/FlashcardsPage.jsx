import { useEffect, useState } from "react";
import { getDocuments } from "../services/documentService";
import { generateFlashcards } from "../services/generationService";

const FlashcardsPage = () => {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [numCards, setNumCards] = useState(10);
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDocuments().then(({ data }) => {
      setDocuments(data.filter((d) => d.status === "ready"));
    });
  }, []);

  const handleGenerate = async () => {
    if (!selectedDoc) return;
    setLoading(true);
    setCards([]);
    setCurrentIndex(0);
    setFlipped(false);

    try {
      const { data } = await generateFlashcards(selectedDoc, numCards);
      setCards(data.cards || []);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to generate flashcards");
    } finally {
      setLoading(false);
    }
  };

  const current = cards[currentIndex];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      {/* Title block */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Flashcards revision</h1>
        <p className="mt-1 text-sm text-slate-500">
          AI-generated flashcards designed to optimize active recall and exam prep.
        </p>
      </div>

      {/* Generator settings card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">Settings</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Document Source</label>
            <select
              value={selectedDoc}
              onChange={(e) => setSelectedDoc(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
            >
              <option value="">Select a document</option>
              {documents.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.fileName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Cards count (5 - 30)
            </label>
            <input
              type="number"
              min={5}
              max={30}
              value={numCards}
              onChange={(e) => setNumCards(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
            />
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !selectedDoc}
          className="mt-5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
        >
          {loading ? "Generating..." : "Generate Flashcards"}
        </button>
      </div>

      {/* 3D card deck representation */}
      {cards.length > 0 && current && (
        <div className="mt-8">
          {/* Deck progress meter */}
          <div className="mb-4">
            <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">
              <span>Recall Deck Progress</span>
              <span>{currentIndex + 1} / {cards.length}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Interactive 3D Flip Container */}
          <div 
            onClick={() => setFlipped(!flipped)}
            className="perspective-1000 w-full h-[280px] cursor-pointer"
          >
            <div className={`relative w-full h-full preserve-3d transition-transform duration-500 ${
              flipped ? "rotate-y-180" : ""
            }`}>
              {/* Front Panel (Question) */}
              <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-emerald-100 bg-white p-8 text-center shadow-xs hover:shadow-md backface-hidden transition-shadow">
                <span className="inline-block self-center rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-700">
                  Question Card
                </span>
                <div className="my-auto">
                  <p className="text-base font-bold text-slate-800 leading-relaxed md:text-lg">
                    {current.front}
                  </p>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-center gap-1">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.2" />
                  </svg>
                  Tap card to reveal answer
                </span>
              </div>

              {/* Back Panel (Answer) */}
              <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-amber-200 bg-amber-50/10 p-8 text-center shadow-xs hover:shadow-md backface-hidden rotate-y-180 transition-shadow">
                <span className="inline-block self-center rounded-full bg-amber-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-700">
                  Concept Answer
                </span>
                <div className="my-auto">
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed md:text-base">
                    {current.back}
                  </p>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-center gap-1">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.2" />
                  </svg>
                  Tap card to view question
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => {
                setCurrentIndex(Math.max(0, currentIndex - 1));
                setFlipped(false);
              }}
              disabled={currentIndex === 0}
              className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4.5 py-2.5 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50 active:scale-95 disabled:opacity-40 transition-all cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            <button
              onClick={() => {
                setCurrentIndex(Math.min(cards.length - 1, currentIndex + 1));
                setFlipped(false);
              }}
              disabled={currentIndex === cards.length - 1}
              className="flex items-center gap-1 rounded-xl bg-emerald-600 px-4.5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 disabled:opacity-40 transition-all cursor-pointer"
            >
              Next
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashcardsPage;
