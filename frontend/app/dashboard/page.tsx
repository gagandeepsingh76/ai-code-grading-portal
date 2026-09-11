'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { DoubtItem, Problem, SubmissionHistoryItem, User } from '../../types';
import { ResolvedDoubtNotification } from '../../components/ResolvedDoubtNotification';
import {
  Code2,
  HelpCircle,
  History,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Award,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Target,
} from 'lucide-react';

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
      <div className="py-24 text-center text-slate-500 dark:text-slate-400 font-sans">
        <div className="animate-spin text-sky-500 dark:text-sky-400 inline-block mb-3">
          <Cpu className="w-10 h-10" />
        </div>
        <p className="font-bold text-sm text-slate-800 dark:text-slate-200">Loading Student Dashboard...</p>
        <p className="text-xs text-slate-500 mt-1">Retrieving academic metrics and submissions</p>
      </div>
    );
  }

  const totalSubmissions = submissions.length;
  const attemptedProblemsCount = new Set(submissions.map((s) => s.problem.id)).size;
  const successfulSubmissionsCount = submissions.filter((s) => s.score === 100).length;
  const resolvedDoubtsCount = doubts.filter(
    (d) => d.status === 'APPROVED' || d.doubtStatus === 'RESOLVED'
  ).length;

  const avgScore =
    totalSubmissions > 0
      ? Math.round(submissions.reduce((acc, curr) => acc + curr.score, 0) / totalSubmissions)
      : 0;

  return (
    <div className="space-y-8 font-sans">
      {/* Real Backend Student Resolved Doubt Notification Banner */}
      {user && <ResolvedDoubtNotification user={user} />}

      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-sky-500/10 via-slate-50 to-indigo-500/10 dark:from-slate-900/90 dark:via-slate-900/95 dark:to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center space-x-2 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-sky-500 dark:text-sky-400" />
            <span>AI-Powered Academic Code Assessment Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Welcome back, {user?.name || 'Gagandeep Singh'}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl leading-relaxed">
            Practice multi-language coding algorithms (Python, Java, C++, C, JavaScript), receive automated deterministic test case grading with Gemini AI qualitative feedback, and resolve programming doubts with teacher moderation.
          </p>
        </div>

        {user?.role === 'TEACHER' && (
          <Link
            href="/teacher"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition flex items-center space-x-2 shrink-0 shadow-lg"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Open Teacher Review Queue</span>
          </Link>
        )}
      </div>

      {/* Dynamic Real Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 shadow-md backdrop-blur-sm hover:border-sky-500/40 transition">
          <div className="p-3 bg-sky-500/10 rounded-xl text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">{problems.length}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Available Problems</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 shadow-md backdrop-blur-sm hover:border-indigo-500/40 transition">
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">{attemptedProblemsCount}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Problems Attempted</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 shadow-md backdrop-blur-sm hover:border-emerald-500/40 transition">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">{successfulSubmissionsCount}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">100% Passed Runs</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 shadow-md backdrop-blur-sm hover:border-purple-500/40 transition">
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">{avgScore}%</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Average Grade</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 shadow-md backdrop-blur-sm hover:border-amber-500/40 transition">
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">
              {resolvedDoubtsCount}/{doubts.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Resolved Doubts</span>
          </div>
        </div>
      </div>

      {/* Infrastructure Connection Bar */}
      {health && (
        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-600 dark:text-slate-400 font-sans shadow-xs">
          <div className="flex items-center space-x-2">
            {health.database === 'connected' || health.database === 'healthy' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            )}
            <span>
              Supabase PostgreSQL Database: <strong className={health.database === 'connected' || health.database === 'healthy' ? 'text-slate-900 dark:text-white' : 'text-amber-600 dark:text-amber-400'}>{health.database}</strong>
            </span>
          </div>
          <div className="flex items-center space-x-4 font-mono text-[11px]">
            <span>
              Piston Remote Sandbox: <strong className="text-sky-600 dark:text-sky-300">{health.sandboxProvider}</strong>
            </span>
            <span>
              Gemini AI Engine: <strong className="text-purple-600 dark:text-purple-300">{health.aiProvider}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Quick Action Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/problems"
          className="group bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition flex flex-col justify-between shadow-md backdrop-blur-sm"
        >
          <div>
            <div className="p-3.5 bg-sky-500/10 rounded-xl text-sky-600 dark:text-sky-400 w-fit mb-4 group-hover:bg-sky-500/20 transition">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
              Multi-Language Coding Problems
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              Solve 12 algorithm challenges in JavaScript, Python 3, Java, C++, or C. Run sample tests and submit for automated grading.
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-bold text-sky-600 dark:text-sky-400 group-hover:translate-x-1 transition">
            <span>Solve 12 Problems</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>

        <Link
          href="/submissions"
          className="group bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-purple-500/40 transition flex flex-col justify-between shadow-md backdrop-blur-sm"
        >
          <div>
            <div className="p-3.5 bg-purple-500/10 rounded-xl text-purple-600 dark:text-purple-400 w-fit mb-4 group-hover:bg-purple-500/20 transition">
              <History className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
              Submission History & AI Review
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              Inspect past code submissions, view execution times, check test case pass rates, language used, and Gemini qualitative AI feedback.
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-bold text-purple-600 dark:text-purple-400 group-hover:translate-x-1 transition">
            <span>View Submissions ({totalSubmissions})</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>

        <Link
          href="/doubts"
          className="group bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition flex flex-col justify-between shadow-md backdrop-blur-sm"
        >
          <div>
            <div className="p-3.5 bg-amber-500/10 rounded-xl text-amber-600 dark:text-amber-400 w-fit mb-4 group-hover:bg-amber-500/20 transition">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
              Interactive Doubt Board
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              Ask programming questions. Track doubt state timeline (Submitted ➔ Seen ➔ Under Review ➔ Resolved by Teacher).
            </p>
          </div>
          <div className="mt-6 flex items-center text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition">
            <span>Ask & Browse Doubts</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </Link>
      </div>
    </div>
  );
}
