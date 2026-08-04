'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../services/api';
import { Problem } from '../../types';
import { Code2, Search, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProblems()
      .then((res) => setProblems(res.problems))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredProblems = problems.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Coding Problems</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Select a problem to write code, test against sample cases, and receive automated grading.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 shadow-xs"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-500 dark:text-slate-400">
          <div className="animate-spin text-sky-500 dark:text-sky-400 inline-block mb-3">
            <Cpu className="w-8 h-8" />
          </div>
          <p className="font-semibold text-sm">Loading Problem Catalog...</p>
        </div>
      ) : filteredProblems.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs">
          <Code2 className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-slate-700 dark:text-slate-300 font-medium">No problems found matching your query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredProblems.map((prob) => (
            <div
              key={prob.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-sky-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition">
                    <Link href={`/problems/${prob.id}`}>{prob.title}</Link>
                  </h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      prob.difficulty === 'EASY'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30'
                        : prob.difficulty === 'MEDIUM'
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-500/30'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-400 border border-rose-300 dark:border-rose-500/30'
                    }`}
                  >
                    {prob.difficulty}
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-800/80 text-sky-700 dark:text-sky-400 text-[10px] px-2 py-0.5 rounded-lg border border-slate-300 dark:border-slate-700/60 font-mono font-bold uppercase">
                    JS • Python • C++ • Java • C
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {prob.description}
                </p>
                <div className="flex items-center space-x-4 text-[11px] text-slate-500 dark:text-slate-500 font-mono">
                  <span>{prob._count?.testCases || 4} Test Cases</span>
                  <span>•</span>
                  <span>{prob._count?.submissions || 0} Submissions</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-3 h-3" /> Sandbox Isolated
                  </span>
                </div>
              </div>

              <Link
                href={`/problems/${prob.id}`}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center justify-center space-x-1.5 shrink-0 shadow-md"
              >
                <span>Solve Challenge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
