'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { Problem, SubmissionHistoryItem, User } from '../../types';
import { Code2, HelpCircle, History, ArrowRight, ShieldCheck, Cpu, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionHistoryItem[]>([]);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const meRes = await api.getMe();
        setUser(meRes.user);

        const [probRes, subRes, healthRes] = await Promise.all([
          api.getProblems(),
          api.getSubmissions().catch(() => ({ submissions: [] })),
          api.getHealth().catch(() => null),
        ]);

        setProblems(probRes.problems);
        setSubmissions(subRes.submissions);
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
      <div className="py-20 text-center text-slate-400">
        <div className="animate-spin text-sky-400 inline-block mb-3">
          <Cpu className="w-8 h-8" />
        </div>
        <p className="font-semibold text-sm">Loading Student Dashboard...</p>
      </div>
    );
  }

  const totalSubmissions = submissions.length;
  const avgScore = totalSubmissions > 0
    ? Math.round(submissions.reduce((acc, curr) => acc + curr.score, 0) / totalSubmissions)
    : 0;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
        <div>
          <div className="flex items-center space-x-2 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered LMS Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Practice coding challenges, view deterministic test grading, read qualitative AI feedback, and discuss doubts moderated by human teachers.
          </p>
        </div>

        {user?.role === 'TEACHER' && (
          <Link
            href="/teacher"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-3 rounded-lg text-sm transition flex items-center space-x-2 shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Open Teacher Review Queue</span>
          </Link>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
          <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 border border-purple-500/20">
            <History className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{totalSubmissions}</span>
            <span className="text-xs text-slate-400">Total Submissions</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">{avgScore}%</span>
            <span className="text-xs text-slate-400">Average Grade Score</span>
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-white">Active</span>
            <span className="text-xs text-slate-400">Doubt Board Status</span>
          </div>
        </div>
      </div>

      {/* System Infrastructure Banner */}
      {health && (
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-400">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Infrastructure Status: <strong>{health.database}</strong></span>
          </div>
          <div className="flex items-center space-x-4 font-mono text-[11px]">
            <span>Sandbox: <strong className="text-sky-300">{health.sandboxProvider}</strong></span>
            <span>AI Provider: <strong className="text-purple-300">{health.aiProvider}</strong></span>
          </div>
        </div>
      )}

      {/* Quick Action Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/problems"
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-xl border border-slate-800 transition flex flex-col justify-between"
        >
          <div>
            <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400 w-fit mb-4 group-hover:bg-sky-500/20 transition">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white group-hover:text-sky-400 transition">Coding Problems</h3>
            <p className="text-xs text-slate-400 mt-1">
              Browse algorithm challenges, write JavaScript code, run sample tests, and submit for automated grading.
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-semibold text-sky-400 group-hover:translate-x-1 transition">
            <span>Solve Problems</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>

        <Link
          href="/submissions"
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-xl border border-slate-800 transition flex flex-col justify-between"
        >
          <div>
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 w-fit mb-4 group-hover:bg-purple-500/20 transition">
              <History className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white group-hover:text-purple-400 transition">Submission History</h3>
            <p className="text-xs text-slate-400 mt-1">
              Review past code submissions, view execution times, check test case breakdowns, and read AI code reviews.
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition">
            <span>View Submissions</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>

        <Link
          href="/doubts"
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-xl border border-slate-800 transition flex flex-col justify-between"
        >
          <div>
            <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400 w-fit mb-4 group-hover:bg-amber-500/20 transition">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white group-hover:text-amber-400 transition">Doubt Board</h3>
            <p className="text-xs text-slate-400 mt-1">
              Ask programming questions. AI generates draft answers which are reviewed and approved by human teachers before publication.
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
