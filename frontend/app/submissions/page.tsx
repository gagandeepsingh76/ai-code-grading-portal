'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../services/api';
import { SubmissionHistoryItem } from '../../types';
import { History, Cpu, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<SubmissionHistoryItem[]>([]);
  const [selectedSub, setSelectedSub] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSubmissions()
      .then((res) => setSubmissions(res.submissions))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectSubmission = async (id: string) => {
    try {
      const res = await api.getSubmissionDetail(id);
      setSelectedSub(res.submission);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Submission History</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Review your automated test execution history and qualitative AI feedback reports.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-500 dark:text-slate-400">
          <div className="animate-spin text-sky-500 dark:text-sky-400 inline-block mb-3">
            <Cpu className="w-8 h-8" />
          </div>
          <p className="font-semibold text-sm">Loading Submission Records...</p>
        </div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs">
          <History className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-slate-700 dark:text-slate-300 font-medium">No code submissions recorded yet.</p>
          <Link
            href="/problems"
            className="inline-block mt-4 px-4 py-2 bg-sky-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-sky-400 transition"
          >
            Go to Coding Problems
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Submission List (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                onClick={() => handleSelectSubmission(sub.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between gap-3 shadow-xs ${
                  selectedSub?.id === sub.id
                    ? 'bg-slate-100 dark:bg-slate-800/90 border-sky-500 dark:border-sky-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    {sub.score === 100 ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    )}
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{sub.problem.title}</h4>
                  </div>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    <span>Score: <strong className="text-slate-900 dark:text-white">{sub.score}%</strong></span>
                    <span>Passed: <strong>{sub.passedTests}/{sub.totalTests}</strong></span>
                    <span className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-sky-700 dark:text-sky-300 rounded text-[10px] uppercase font-semibold border border-slate-200 dark:border-slate-700">
                      {sub.language}
                    </span>
                  </div>
                  <span className="block text-[10px] text-slate-400 dark:text-slate-500">
                    {new Date(sub.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="text-right shrink-0">
                  <span
                    className={`px-2 py-1 rounded text-[10px] font-bold ${
                      sub.score === 100 ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400' : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400'
                    }`}
                  >
                    {sub.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Submission Detail View (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 font-sans shadow-md">
            {selectedSub ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedSub.problem.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Submitted on {new Date(selectedSub.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 font-mono text-xs">
                    <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-sky-700 dark:text-sky-300 rounded border border-slate-200 dark:border-slate-700 uppercase font-semibold">
                      {selectedSub.language}
                    </span>
                    <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded border border-emerald-300 dark:border-emerald-500/30 font-bold">
                      {selectedSub.score}% Grade
                    </span>
                  </div>
                </div>

                {/* Submitted Source Code View */}
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-2">Submitted Source Code</h4>
                  <pre className="p-4 bg-slate-900 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
                    {selectedSub.code}
                  </pre>
                </div>

                {/* Qualitative AI Feedback Report */}
                {selectedSub.aiFeedback && (
                  <div className="p-4 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/30 rounded-xl space-y-3">
                    <div className="flex items-center space-x-2 text-purple-800 dark:text-purple-300 font-bold text-xs">
                      <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <span>Qualitative AI Code Review</span>
                    </div>
                    <p className="text-xs text-purple-900 dark:text-purple-200 leading-relaxed">
                      {selectedSub.aiFeedback.summary}
                    </p>
                    <div className="flex items-center space-x-4 text-xs font-mono pt-1 text-purple-700 dark:text-purple-300">
                      <span>Time: <strong>{selectedSub.aiFeedback.timeComplexity}</strong></span>
                      <span>Space: <strong>{selectedSub.aiFeedback.spaceComplexity}</strong></span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-20 text-center text-slate-400 dark:text-slate-500 text-xs">
                Select a submission from the left list to inspect detailed source code and AI review.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
