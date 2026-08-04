'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { DoubtItem, Problem, SubmissionHistoryItem, User } from '../../types';
import { Code2, HelpCircle, History, ArrowRight, ShieldCheck, Cpu, Award, Sparkles, CheckCircle2, CheckSquare, Target, Activity } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionHistoryItem[]>([]);
  const [doubts, setDoubts] = useState<DoubtItem[]>([]);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const meRes = await api.getMe();
        setUser(meRes.user);

        const [probRes, subRes, doubtRes, healthRes] = await Promise.all([
          api.getProblems(),
          api.getSubmissions().catch(() => ({ submissions: [] })),
          api.getDoubts().catch(() => ({ doubts: [] })),
          api.getHealth().catch(() => null),
        ]);

        setProblems(probRes.problems);
        setSubmissions(subRes.submissions);
        setDoubts(doubtRes.doubts);
        setHealth(healthRes);
      } catch (err) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, [router]);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 font-sans">
        <div className="animate-spin text-sky-400 inline-block mb-3">
          <Cpu className="w-8 h-8" />
        </div>
        <p className="font-semibold text-sm">Loading Student Dashboard...</p>
      </div>
    );
  }

  const totalSubmissions = submissions.length;
  const attemptedProblemsCount = new Set(submissions.map((s) => s.problem.id)).size;
  const successfulSubmissionsCount = submissions.filter((s) => s.score === 100).length;
  const resolvedDoubtsCount = doubts.filter((d) => d.status === 'APPROVED' || d.doubtStatus === 'RESOLVED').length;
  const pendingDoubtsCount = doubts.length - resolvedDoubtsCount;

  const avgScore = totalSubmissions > 0
    ? Math.round(submissions.reduce((acc, curr) => acc + curr.score, 0) / totalSubmissions)
    : 0;

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Academic Code Assessment Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Welcome back, {user?.name || 'Aarav Sharma'}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Practice multi-language coding algorithms (Python, Java, C++, JS), receive automated deterministic test grading with Gemini AI feedback, and resolve doubt questions with teacher moderation.
          </p>
        </div>

        {user?.role === 'TEACHER' && (
          <Link
            href="/teacher"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-3 rounded-lg text-xs sm:text-sm transition flex items-center space-x-2 shrink-0 shadow-md"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Open Teacher Review Queue</span>
          </Link>
        )}
      </div>

      {/* Dynamic Real Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400 border border-sky-500/20">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{problems.length}</span>
            <span className="text-xs text-slate-400">Available Problems</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400 border border-indigo-500/20">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{attemptedProblemsCount}</span>
            <span className="text-xs text-slate-400">Problems Attempted</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{successfulSubmissionsCount}</span>
            <span className="text-xs text-slate-400">100% Passed Runs</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 border border-purple-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{avgScore}%</span>
            <span className="text-xs text-slate-400">Average Grade</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{resolvedDoubtsCount}/{doubts.length}</span>
            <span className="text-xs text-slate-400">Resolved Doubts</span>
          </div>
        </div>
      </div>

      {/* System Infrastructure Banner */}
      {health && (
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-400">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Infrastructure Connected: <strong className="text-white">{health.database}</strong></span>
          </div>
          <div className="flex items-center space-x-4 font-mono text-[11px]">
            <span>Piston Sandbox: <strong className="text-sky-300">{health.sandboxProvider}</strong></span>
            <span>Gemini AI: <strong className="text-purple-300">{health.aiProvider}</strong></span>
          </div>
        </div>
      )}

      {/* Quick Action Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/problems"
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-xl border border-slate-800 transition flex flex-col justify-between shadow-md"
        >
          <div>
            <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400 w-fit mb-4 group-hover:bg-sky-500/20 transition">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white group-hover:text-sky-400 transition">Multi-Language Problems</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Solve 12 curated algorithm challenges in Python, Java, C++, or JavaScript. Run sample tests and submit for automated grading.
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-semibold text-sky-400 group-hover:translate-x-1 transition">
            <span>Solve 12 Problems</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>

        <Link
          href="/submissions"
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-xl border border-slate-800 transition flex flex-col justify-between shadow-md"
        >
          <div>
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 w-fit mb-4 group-hover:bg-purple-500/20 transition">
              <History className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white group-hover:text-purple-400 transition">Submission History</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Inspect past code submissions, view execution times, check test case pass rates, language used, and Gemini qualitative AI feedback.
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition">
            <span>View Submissions ({totalSubmissions})</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>

        <Link
          href="/doubts"
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-xl border border-slate-800 transition flex flex-col justify-between shadow-md"
        >
          <div>
            <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400 w-fit mb-4 group-hover:bg-amber-500/20 transition">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white group-hover:text-amber-400 transition">Interactive Doubt Board</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Ask programming questions. Track doubt state timeline (Submitted ➔ Seen ➔ Under Review ➔ Resolved by Teacher).
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition">
            <span>Ask & Browse Doubts</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>
      </div>
    </div>
  );
}
