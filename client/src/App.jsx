
import React, { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const currentYear = new Date().getFullYear();

  const analyzeCode = async () => {
    setReview("");
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/review/analyze",
        { code }
      );

      setReview(response.data.review);
    } catch (error) {
      console.error(error);
      setReview("Unable to analyze code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl shadow-sky-500/10 backdrop-blur-xl overflow-hidden">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="p-8 lg:p-12 flex-1">
              <p className="text-xs uppercase tracking-[0.4em] text-sky-400/80 font-semibold">AI Powered Code Review</p>
         
              <p className="mt-6 max-w-2xl text-slate-300 sm:text-lg leading-relaxed">
                Paste your code, run the analysis, and get clear recommendations with formatting, logic, and best practice insights.
              </p>
            </div>
            <div className="relative flex-1 m-3 min-h-[200px] lg:min-h-[100px] overflow-hidden">
              <img 
                src="/images/Ai_Banner_300.png" 
                alt="AI Code Review Banner" 
                className="w-full h-full object-cover rounded-3xl max-h-[200px] opacity-90" 
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </header>

        <main className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <section className="w-full max-w-full space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-white">Paste your code</h1>
                <p className="mt-2 text-sm text-slate-400">Supports any language. The reviewer returns an AI-powered summary and suggestions.</p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-3">
              <textarea
                rows="16"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here..."
                className="w-full min-h-[360px] bg-transparent p-4 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-400">
                {code.length} characters
              </div>
              <button
                onClick={analyzeCode}
                disabled={loading || !code.trim()}
                className="inline-flex items-center justify-center rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700"
              >
                {loading ? "Reviewing..." : "Analyze Code"}
              </button>
            </div>
          </section>

          <aside className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-lg">
            <div>
              <h2 className="text-2xl font-semibold text-white">Review output</h2>
              <p className="mt-2 text-sm text-slate-400">The AI will summarize issues, highlight improvements, and provide best-practice tips.</p>
            </div>

            <div className="min-h-[296px] rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-200 shadow-inner shadow-slate-950/20 overflow-hidden">
              {review ? (
                <div className="h-full w-full max-w-full overflow-x-auto overflow-y-auto break-words whitespace-pre-wrap">
                  <ReactMarkdown className="prose prose-invert max-w-full prose-p:text-slate-300 prose-li:text-slate-300 prose-pre:bg-slate-900 prose-code:rounded-lg prose-code:bg-slate-800 prose-code:p-1.5 prose-code:text-sky-200 break-words whitespace-pre-wrap">
                    {review}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
                  <p className="text-base font-medium">Your review will appear here.</p>
                  <p className="mt-2 text-sm">Click Analyze Code to see suggestions.</p>
                </div>
              )}
            </div>
          </aside>
        </main>
        <footer className="mt-8 text-center text-sm text-slate-500">
          © {currentYear} Vivek. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;
