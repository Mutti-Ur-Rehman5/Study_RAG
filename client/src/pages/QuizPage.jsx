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
      <h1 className="text-2xl font-bold text-slate-800">Quiz Generator</h1>
      <p className="mt-1 text-sm text-slate-500">
        Generate MCQs from your uploaded study material.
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
              Number of Questions
            </label>
            <input
              type="number"
              min={3}
              max={15}
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            onClick={handleGenerate}
            disabled={loading || !selectedDoc}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Quiz"}
          </button>
          <button
            onClick={handleSummary}
            disabled={loading || !selectedDoc}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            Generate Summary
          </button>
        </div>
      </div>

      {summary && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-800">Summary</h2>
          <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{summary}</p>
        </div>
      )}

      {quiz?.questions && (
        <div className="mt-6 space-y-6">
          {quiz.questions.map((q, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="font-medium text-slate-800">
                {i + 1}. {q.question}
              </p>
              <div className="mt-3 space-y-2">
                {q.options.map((opt, j) => {
                  const selected = answers[i] === opt;
                  const isCorrect = showResults && opt === q.correctAnswer;
                  const isWrong = showResults && selected && opt !== q.correctAnswer;

                  return (
                    <label
                      key={j}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                        isCorrect
                          ? "border-green-300 bg-green-50"
                          : isWrong
                            ? "border-red-300 bg-red-50"
                            : selected
                              ? "border-indigo-300 bg-indigo-50"
                              : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${i}`}
                        checked={selected}
                        onChange={() => setAnswers({ ...answers, [i]: opt })}
                        disabled={showResults}
                      />
                      {opt}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowResults(true)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Check Answers
            </button>
            {showResults && (
              <p className="text-sm font-medium text-slate-700">
                Score: {score} / {quiz.questions.length}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
