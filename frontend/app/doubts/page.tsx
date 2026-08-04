'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '../../services/api';
import { DoubtItem, Problem } from '../../types';
import { HelpCircle, Plus, CheckCircle2, Clock, ShieldCheck, Sparkles, Cpu, Eye, UserCheck, Check } from 'lucide-react';

function DoubtTimeline({ item }: { item: DoubtItem }) {
  const isSeen = item.seenAt || item.doubtStatus === 'SEEN_BY_TEACHER' || item.doubtStatus === 'UNDER_REVIEW' || item.doubtStatus === 'RESOLVED';
  const isReviewed = item.doubtStatus === 'UNDER_REVIEW' || item.doubtStatus === 'RESOLVED';
  const isResolved = item.doubtStatus === 'RESOLVED' || item.status === 'APPROVED';

  const steps = [
    { label: 'Submitted', done: true, active: true },
    { label: 'Seen by Teacher', done: isSeen, active: isSeen },
    { label: 'Under Review', done: isReviewed, active: isReviewed },
    { label: 'Teacher Replied', done: isResolved, active: isResolved },
  ];

  return (
    <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800/80">
      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
        <span>Resolution Activity Timeline</span>
        {item.seenAt && (
          <span className="text-slate-500 font-normal">Teacher Viewed: {new Date(item.seenAt).toLocaleTimeString()}</span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`flex items-center space-x-1.5 p-2 rounded border text-xs font-semibold ${
              step.done
                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                : 'bg-slate-900/60 text-slate-500 border-slate-800'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                step.done ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'
              }`}
            >
              {step.done ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
            </div>
            <span className="truncate">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoubtBoardContent() {
  const searchParams = useSearchParams();
  const initialProblemId = searchParams.get('problemId') || '';

  const [doubts, setDoubts] = useState<DoubtItem[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [problemId, setProblemId] = useState(initialProblemId);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [dRes, pRes] = await Promise.all([
          api.getDoubts(),
          api.getProblems().catch(() => ({ problems: [] })),
        ]);
        setDoubts(dRes.doubts);
        setProblems(pRes.problems);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCreateDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      await api.createDoubt({ title, content, problemId: problemId || undefined });
      setSuccessMsg('Your doubt has been submitted! AI generated a suggested answer which is currently awaiting teacher verification.');
      setTitle('');
      setContent('');
      setShowModal(false);

      const res = await api.getDoubts();
      setDoubts(res.doubts);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit doubt');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Interactive Doubt Board</span>
            <span className="text-xs bg-amber-950 text-amber-300 px-2.5 py-0.5 rounded border border-amber-500/30">
              Teacher Moderated
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Ask programming questions. Track doubt state live from submission to teacher verification and publication.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs transition flex items-center justify-center space-x-1.5 shrink-0 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Ask a Programming Doubt</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 rounded-xl text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="animate-spin text-amber-400 inline-block mb-3">
            <Cpu className="w-8 h-8" />
          </div>
          <p className="font-semibold text-sm">Loading Doubt Board...</p>
        </div>
      ) : doubts.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-xl">
          <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-300 font-medium">No public doubts posted yet.</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-amber-400 transition"
          >
            Be the first to ask a doubt
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {doubts.map((d) => (
            <div key={d.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
                <div>
                  <h3 className="text-base font-bold text-white">{d.title}</h3>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-400 mt-1">
                    <span>Asked by: <strong className="text-slate-200">{d.student.name}</strong></span>
                    {d.problem && (
                      <>
                        <span>•</span>
                        <span className="text-sky-400 font-medium">Problem: {d.problem.title}</span>
                      </>
                    )}
                    <span>•</span>
                    <span>{new Date(d.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="shrink-0">
                  {d.status === 'APPROVED' ? (
                    <span className="bg-emerald-950 text-emerald-300 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-500/40 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" /> Answered & Resolved
                    </span>
                  ) : (
                    <span className="bg-amber-950 text-amber-300 text-[10px] font-bold px-3 py-1 rounded-full border border-amber-500/40 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 animate-pulse" /> Awaiting Teacher Review
                    </span>
                  )}
                </div>
              </div>

              {/* Doubt Timeline Track */}
              <DoubtTimeline item={d} />

              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">{d.content}</p>

              {d.status === 'APPROVED' && d.answer ? (
                <div className="mt-4 p-4 bg-slate-950 border border-emerald-500/30 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-emerald-400" />
                      <span>Verified Solution by {d.teacherName || 'Dr. Priya Sharma'}</span>
                    </span>
                    {d.reviewedAt && (
                      <span className="text-[10px] text-slate-500">
                        Verified {new Date(d.reviewedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap pt-1 font-sans">
                    {d.answer}
                  </div>
                </div>
              ) : (
                <div className="mt-2 p-3 bg-amber-950/20 border border-amber-500/20 rounded-lg text-xs text-amber-300/80 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    Gemini AI generated an answer draft which is queued for <strong>Dr. Priya Sharma</strong> to review & edit before publication.
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-400" /> Ask a Programming Doubt
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs rounded-lg">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleCreateDoubt} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Associated Problem (Optional)</label>
                <select
                  value={problemId}
                  onChange={(e) => setProblemId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="">General Computer Science Question</option>
                  {problems.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Doubt Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="e.g. Why does my recursive solution exceed memory limit?"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Detailed Explanation / Question Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={5}
                  placeholder="Describe your confusion, logic, or error message in detail..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs hover:bg-slate-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs transition disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Post Doubt'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DoubtBoardPage() {
  return (
    <Suspense fallback={
      <div className="py-20 text-center text-slate-400">
        <div className="animate-spin text-amber-400 inline-block mb-3">
          <Cpu className="w-8 h-8" />
        </div>
        <p className="font-semibold text-sm">Loading Doubt Board...</p>
      </div>
    }>
      <DoubtBoardContent />
    </Suspense>
  );
}
