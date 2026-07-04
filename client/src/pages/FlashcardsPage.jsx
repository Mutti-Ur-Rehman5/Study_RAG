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
      <h1 className="text-2xl font-bold text-slate-800">Flashcards</h1>
      <p className="mt-1 text-sm text-slate-500">
        AI-generated flashcards for quick revision.
      </p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Document</label>
            <select
              value={selectedDoc}
              onChange={(e) => setSelectedDoc(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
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
            <label className="block text-sm font-medium text-slate-700">
              Number of Cards
            </label>
            <input
              type="number"
              min={5}
              max={30}
              value={numCards}
              onChange={(e) => setNumCards(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !selectedDoc}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Flashcards"}
        </button>
      </div>

      {cards.length > 0 && current && (
        <div className="mt-8">
          <div
            onClick={() => setFlipped(!flipped)}
            className="flex min-h-[240px] cursor-pointer items-center justify-center rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8 text-center shadow-sm transition hover:shadow-md"
          >
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-400">
                {flipped ? "Answer" : "Question"} — {currentIndex + 1}/{cards.length}
              </p>
              <p className="text-lg font-medium text-slate-800">
                {flipped ? current.back : current.front}
              </p>
              <p className="mt-4 text-xs text-slate-400">Click to flip</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={() => {
                setCurrentIndex(Math.max(0, currentIndex - 1));
                setFlipped(false);
              }}
              disabled={currentIndex === 0}
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => {
                setCurrentIndex(Math.min(cards.length - 1, currentIndex + 1));
                setFlipped(false);
              }}
              disabled={currentIndex === cards.length - 1}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashcardsPage;
