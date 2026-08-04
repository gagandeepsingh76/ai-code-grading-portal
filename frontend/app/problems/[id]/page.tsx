'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '../../../services/api';
import { Problem, RunResponse, SubmissionResult } from '../../../types';
import { getStarterCode } from '../../../utils/starterTemplates';
import { ResizableWorkspace } from '../../../components/ResizableWorkspace';
import { Cpu } from 'lucide-react';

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

    api
      .getProblem(problemId)
      .then((res) => {
        setProblem(res.problem);
        const initialLang = res.problem.language || 'javascript';
        setSelectedLanguage(initialLang);
        const initialCode =
          getStarterCode(res.problem.slug, initialLang) || res.problem.starterCode;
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
      <div className="py-24 text-center text-slate-500 dark:text-slate-400 font-sans">
        <div className="animate-spin text-sky-500 dark:text-sky-400 inline-block mb-3">
          <Cpu className="w-10 h-10" />
        </div>
        <p className="font-bold text-sm text-slate-800 dark:text-slate-200">Loading IDE Workspace...</p>
        <p className="text-xs text-slate-500 mt-1">Configuring Multi-Language Sandbox Environment</p>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="py-16 text-center text-slate-700 dark:text-slate-300 font-sans">
        <p className="text-xl font-bold">Problem Not Found</p>
        <button
          onClick={() => router.push('/problems')}
          className="mt-4 px-5 py-2.5 bg-sky-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-sky-400 transition shadow-md"
        >
          Return to Problems
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 font-sans">
      {errorMsg && (
        <div className="bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200 text-xs p-3 rounded-xl flex items-center justify-between shadow-md">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg('')} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white">
            ✕
          </button>
        </div>
      )}

      <ResizableWorkspace
        problem={problem}
        selectedLanguage={selectedLanguage}
        onLanguageChange={handleLanguageChange}
        code={code}
        setCode={setCode}
        executing={executing}
        runResult={runResult}
        submitResult={submitResult}
        activeOutputTab={activeOutputTab}
        setActiveOutputTab={setActiveOutputTab}
        onRun={handleRun}
        onSubmit={handleSubmit}
        supportedLanguages={SUPPORTED_LANGUAGES}
      />
    </div>
  );
}
