'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '../../../services/api';
import { Problem, RunResponse, SubmissionResult } from '../../../types';
import { CodeEditor } from '../../../components/CodeEditor';
import { OutputPanel } from '../../../components/OutputPanel';
import { getStarterCode } from '../../../utils/starterTemplates';
import { Play, Send, HelpCircle, ArrowLeft, ShieldCheck, Cpu, Code2 } from 'lucide-react';

const SUPPORTED_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python 3' },
  { id: 'cpp', label: 'C++' },
  { id: 'c', label: 'C' },
  { id: 'java', label: 'Java' },
];

export default function ProblemWorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const problemId = params.id as string;

  const [problem, setProblem] = useState<Problem | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  const [code, setCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [executing, setExecuting] = useState<boolean>(false);
  const [runResult, setRunResult] = useState<RunResponse | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);
  const [activeOutputTab, setActiveOutputTab] = useState<'grading' | 'ai'>('grading');
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (!problemId) return;

    api.getProblem(problemId)
      .then((res) => {
        setProblem(res.problem);
        const initialLang = res.problem.language || 'javascript';
        setSelectedLanguage(initialLang);
        const initialCode = getStarterCode(res.problem.slug, initialLang) || res.problem.starterCode;
        setCode(initialCode);
      })
      .catch((err) => {
        setErrorMsg('Failed to load problem workspace');
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [problemId]);

  const handleLanguageChange = (newLang: string) => {
    if (!problem) return;
    setSelectedLanguage(newLang);
    const newStarter = getStarterCode(problem.slug, newLang);
    setCode(newStarter);
  };

  const handleRun = async () => {
    if (!problem) return;
    setExecuting(true);
    setSubmitResult(null);
    setActiveOutputTab('grading');

    try {
      const res = await api.runCode(problem.id, code, selectedLanguage);
      setRunResult(res);
    } catch (err: any) {
      setErrorMsg(err.message || 'Execution error');
    } finally {
      setExecuting(false);
    }
  };

  const handleSubmit = async () => {
    if (!problem) return;
    setExecuting(true);
    setRunResult(null);
    setActiveOutputTab('grading');

    try {
      const res = await api.submitCode(problem.id, code, selectedLanguage);
      setSubmitResult(res);
    } catch (err: any) {
      if (err.message.includes('Unauthorized')) {
        router.push('/login');
        return;
      }
      setErrorMsg(err.message || 'Submission error');
    } finally {
      setExecuting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 font-sans">
        <div className="animate-spin text-sky-400 inline-block mb-3">
          <Cpu className="w-8 h-8" />
        </div>
        <p className="font-semibold text-sm">Loading Multi-Language Workspace...</p>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="py-12 text-center text-slate-300 font-sans">
        <p className="text-lg font-bold">Problem Not Found</p>
        <button
          onClick={() => router.push('/problems')}
          className="mt-4 px-4 py-2 bg-sky-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition"
        >
          Return to Problems
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] space-y-4 font-sans">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-3 rounded-xl shrink-0">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => router.push('/problems')}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Back to Problems"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <h1 className="font-bold text-base text-white tracking-tight flex items-center gap-2">
            {problem.title}
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                problem.difficulty === 'EASY'
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                  : problem.difficulty === 'MEDIUM'
                  ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                  : 'bg-rose-950 text-rose-400 border border-rose-500/30'
              }`}
            >
              {problem.difficulty}
            </span>
          </h1>
        </div>

        {/* Multi-Language Selector & Control Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="flex items-center space-x-1.5 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800">
            <Code2 className="w-4 h-4 text-sky-400 shrink-0" />
            <select
              value={selectedLanguage}
              onChange={(e) => handleLanguageChange(e.target.value)}
              disabled={executing}
              className="bg-transparent text-xs font-semibold text-sky-300 focus:outline-none cursor-pointer uppercase tracking-wider"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id} className="bg-slate-900 text-slate-100">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => router.push(`/doubts?problemId=${problem.id}`)}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition border border-slate-700"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Ask Doubt</span>
          </button>

          <button
            onClick={handleRun}
            disabled={executing}
            className="flex items-center space-x-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold rounded-lg transition border border-sky-500/30 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Run Sample Tests</span>
          </button>

          <button
            onClick={handleSubmit}
            disabled={executing}
            className="flex items-center space-x-1.5 px-5 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold rounded-lg transition shadow-md disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Solution</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs p-3 rounded-lg flex items-center justify-between">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg('')} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 overflow-hidden">
        {/* Left Column: Problem Description & Sample Cases (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 overflow-y-auto flex flex-col space-y-5">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Problem Description</h2>
            <div className="prose prose-invert prose-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans text-xs">
              {problem.description}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Public Sample Test Cases</h3>
            {problem.testCases?.map((tc, idx) => (
              <div key={tc.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs space-y-1.5">
                <span className="text-[10px] font-bold text-sky-400 block uppercase">Sample #{idx + 1}</span>
                <div>
                  <span className="text-[10px] text-slate-500 block">INPUT</span>
                  <pre className="text-slate-200 whitespace-pre-wrap">{tc.input}</pre>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">EXPECTED OUTPUT</span>
                  <pre className="text-emerald-400 whitespace-pre-wrap">{tc.expectedOutput}</pre>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Hidden test cases are evaluated during final grading.</span>
          </div>
        </div>

        {/* Right Column: Code Editor & Output Panel (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-4 overflow-hidden">
          {/* Code Editor */}
          <div className="flex-1 min-h-[300px]">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={selectedLanguage}
              starterCode={getStarterCode(problem.slug, selectedLanguage)}
              disabled={executing}
            />
          </div>

          {/* Output & Test Results Panel */}
          <div className="h-64 shrink-0">
            <OutputPanel
              runResult={runResult}
              submitResult={submitResult}
              isLoading={executing}
              activeTab={activeOutputTab}
              onTabChange={setActiveOutputTab}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
