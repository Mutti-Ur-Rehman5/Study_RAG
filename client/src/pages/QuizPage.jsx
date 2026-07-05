import { useEffect, useState } from "react";
import { getDocuments } from "../services/documentService";
import { generateQuiz, generateSummary } from "../services/generationService";

const QuizPage = () => {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [numQuestions, setNumQuestions] = useState(5);
  const [quiz, setQuiz] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    getDocuments().then(({ data }) => {
      setDocuments(data.filter((d) => d.status === "ready"));
    });
  }, []);

  const handleGenerate = async () => {
    if (!selectedDoc) return;
    setLoading(true);
    setQuiz(null);
    setAnswers({});
    setShowResults(false);

    try {
      const { data } = await generateQuiz(selectedDoc, numQuestions);
      setQuiz(data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleSummary = async () => {
    if (!selectedDoc) return;
    setLoading(true);
    setSummary("");

    try {
      const { data } = await generateSummary(selectedDoc);
      setSummary(data.summary);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  const score =
    quiz?.questions?.filter((q, i) => answers[i] === q.correctAnswer).length || 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Quiz & Summary Generator</h1>
        <p className="mt-1 text-sm text-slate-500">
          Extract study summaries or generate mock MCQs from your uploaded document.
        </p>
      </div>

      {/* Generator controls card */}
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
              Questions count (3 - 15)
            </label>
            <input
              type="number"
              min={3}
              max={15}
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={handleGenerate}
            disabled={loading || !selectedDoc}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
          >
            {loading ? "Generating..." : "Generate Quiz"}
          </button>
          <button
            onClick={handleSummary}
            disabled={loading || !selectedDoc}
            className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-900 shadow-xs hover:bg-amber-400 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
          >
            {loading ? "Generating..." : "Generate Summary"}
          </button>
        </div>
      </div>

      {/* Summary reading sheet card */}
      {summary && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xs">
          <div className="border-b border-slate-100 bg-emerald-50/50 px-5 py-3.5">
            <h2 className="text-sm font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Document Summary
            </h2>
          </div>
          <div className="p-6">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 font-medium font-serif italic">
              {summary}
            </p>
          </div>
        </div>
      )}

      {/* Quiz questions block */}
      {quiz?.questions && (
        <div className="mt-8 space-y-6">
          {quiz.questions.map((q, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-5.5 shadow-xs transition-all duration-300 hover:shadow-md"
            >
              <div className="flex gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700">
                  {i + 1}
                </span>
                <p className="font-bold text-slate-800 text-sm md:text-base leading-snug">
                  {q.question}
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                {q.options.map((opt, j) => {
                  const selected = answers[i] === opt;
                  const isCorrect = showResults && opt === q.correctAnswer;
                  const isWrong = showResults && selected && opt !== q.correctAnswer;

                  return (
                    <label
                      key={j}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-all duration-200 ${
                        isCorrect
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold"
                          : isWrong
                            ? "border-rose-300 bg-rose-50 text-rose-800 font-semibold"
                            : selected
                              ? "border-emerald-600 bg-emerald-50/50 text-emerald-700 font-semibold ring-2 ring-emerald-100"
                              : "border-slate-200 hover:bg-slate-50/80 text-slate-600"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`q-${i}`}
                          checked={selected}
                          className="h-4 w-4 border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                          onChange={() => setAnswers({ ...answers, [i]: opt })}
                          disabled={showResults}
                        />
                        <span>{opt}</span>
                      </div>

                      {/* Result icon indicators */}
                      {showResults && isCorrect && (
                        <svg className="h-4.5 w-4.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {showResults && isWrong && (
                        <svg className="h-4.5 w-4.5 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Results submit bar */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <button
              onClick={() => setShowResults(true)}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
            >
              Check Answers
            </button>
            {showResults && (
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-extrabold text-emerald-700">
                  Quiz Score
                </span>
                <p className="text-sm font-extrabold text-slate-700">
                  {score} / {quiz.questions.length} ({Math.round((score / quiz.questions.length) * 100)}%)
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
