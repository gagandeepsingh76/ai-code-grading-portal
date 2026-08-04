'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CodeEditor } from './CodeEditor';
import { OutputPanel } from './OutputPanel';
import { Problem, RunResponse, SubmissionResult } from '../types';
import { getStarterCode } from '../utils/starterTemplates';
import {
  Play,
  Send,
  HelpCircle,
  ArrowLeft,
  Maximize2,
  Minimize2,
  ShieldCheck,
  Code2,
  GripVertical,
  GripHorizontal,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ResizableWorkspaceProps {
  problem: Problem;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
  code: string;
  setCode: (code: string) => void;
  executing: boolean;
  runResult: RunResponse | null;
  submitResult: SubmissionResult | null;
  activeOutputTab: 'grading' | 'ai';
  setActiveOutputTab: (tab: 'grading' | 'ai') => void;
  onRun: () => void;
  onSubmit: () => void;
  supportedLanguages: { id: string; label: string }[];
}

export const ResizableWorkspace: React.FC<ResizableWorkspaceProps> = ({
  problem,
  selectedLanguage,
  onLanguageChange,
  code,
  setCode,
  executing,
  runResult,
  submitResult,
  activeOutputTab,
  setActiveOutputTab,
  onRun,
  onSubmit,
  supportedLanguages,
}) => {
  const router = useRouter();
  const [leftWidthPercent, setLeftWidthPercent] = useState<number>(38); // 38% for problem description
  const [outputHeightPx, setOutputHeightPx] = useState<number>(240); // 240px for output panel
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);

  const isDraggingHorizontal = useRef<boolean>(false);
  const isDraggingVertical = useRef<boolean>(false);

  // Horizontal resizing (Left Problem Description vs Right Code Editor)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingHorizontal.current && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const newPercent = (offsetX / rect.width) * 100;
        // Sensible limits: 20% to 60%
        if (newPercent >= 20 && newPercent <= 60) {
          setLeftWidthPercent(newPercent);
        }
      }

      if (isDraggingVertical.current && rightColumnRef.current) {
        const rect = rightColumnRef.current.getBoundingClientRect();
        const offsetY = rect.bottom - e.clientY;
        // Sensible limits: 120px to 500px
        if (offsetY >= 120 && offsetY <= rect.height - 150) {
          setOutputHeightPx(offsetY);
        }
      }
    };

    const handleMouseUp = () => {
      isDraggingHorizontal.current = false;
      isDraggingVertical.current = false;
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const startHorizontalDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingHorizontal.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const startVerticalDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingVertical.current = true;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
  };

  return (
    <div
      className={`flex flex-col font-sans transition-all duration-200 ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-slate-900 dark:bg-slate-950 p-4 space-y-4 overflow-hidden'
          : 'h-[calc(100vh-6.5rem)] space-y-4'
      }`}
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-3 rounded-xl shrink-0 shadow-md backdrop-blur-md">
        <div className="flex items-center space-x-3">
          {!isFullscreen && (
            <button
              onClick={() => router.push('/problems')}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition border border-slate-300 dark:border-slate-700/60"
              title="Back to Problems"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <h1 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            {problem.title}
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                problem.difficulty === 'EASY'
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30'
                  : problem.difficulty === 'MEDIUM'
                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-500/30'
                  : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-400 border border-rose-300 dark:border-rose-500/30'
              }`}
            >
              {problem.difficulty}
            </span>
          </h1>
        </div>

        {/* Multi-Language Selector & Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language Selector */}
          <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-800 shadow-inner">
            <Code2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageChange(e.target.value)}
              disabled={executing}
              className="bg-transparent text-xs font-bold text-sky-700 dark:text-sky-300 focus:outline-none cursor-pointer uppercase tracking-wider"
            >
              {supportedLanguages.map((lang) => (
                <option key={lang.id} value={lang.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {!isFullscreen && (
            <button
              onClick={() => router.push(`/doubts?problemId=${problem.id}`)}
              className="flex items-center space-x-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg transition border border-slate-300 dark:border-slate-700"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">Ask Doubt</span>
            </button>
          )}

          <button
            onClick={onRun}
            disabled={executing}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-600 dark:text-sky-400 text-xs font-bold rounded-lg transition border border-sky-300 dark:border-sky-500/30 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Run Sample Tests</span>
          </button>

          <button
            onClick={onSubmit}
            disabled={executing}
            className="flex items-center space-x-1.5 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold rounded-lg transition shadow-md disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Solution</span>
          </button>

          {/* Fullscreen / Minimize Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Exit Fullscreen Mode' : 'Fullscreen / Expand Workspace'}
            className={`p-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 border ${
              isFullscreen
                ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/40 hover:bg-amber-200 dark:hover:bg-amber-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4 text-amber-500" />
                <span className="hidden md:inline">Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4 text-sky-500 dark:text-sky-400" />
                <span className="hidden md:inline">Expand Workspace</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Workspace Container */}
      <div
        ref={containerRef}
        className={`flex-1 flex flex-col lg:flex-row overflow-hidden relative border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-950 shadow-xl ${
          isFullscreen ? 'h-full' : ''
        }`}
      >
        {/* Left Column: Problem Description (Hidden in Fullscreen Mode for max workspace) */}
        {!isFullscreen && (
          <div
            style={{ width: `${leftWidthPercent}%` }}
            className="hidden lg:flex flex-col bg-slate-50/60 dark:bg-slate-900/60 p-5 overflow-y-auto shrink-0 border-r border-slate-200 dark:border-slate-800/80 space-y-5"
          >
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Problem Description
              </h2>
              <div className="prose prose-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap font-sans text-xs">
                {problem.description}
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800/80 pt-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Public Sample Test Cases
              </h3>
              {problem.testCases?.map((tc, idx) => (
                <div
                  key={tc.id}
                  className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3 font-mono text-xs space-y-1.5 shadow-xs"
                >
                  <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 block uppercase">
                    Sample #{idx + 1}
                  </span>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block">INPUT</span>
                    <pre className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap">{tc.input}</pre>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block">EXPECTED OUTPUT</span>
                    <pre className="text-emerald-600 dark:text-emerald-400 whitespace-pre-wrap">{tc.expectedOutput}</pre>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto bg-slate-100 dark:bg-slate-950/80 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-2 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Hidden test cases are evaluated during final automated grading.</span>
            </div>
          </div>
        )}

        {/* Draggable Horizontal Handle (Only visible when not fullscreen on large screens) */}
        {!isFullscreen && (
          <div
            onMouseDown={startHorizontalDrag}
            className="hidden lg:flex w-2 bg-slate-100 dark:bg-slate-900 hover:bg-sky-500/50 cursor-col-resize items-center justify-center transition group border-x border-slate-200 dark:border-slate-800 shrink-0"
            title="Drag to resize Problem vs Editor workspace"
          >
            <GripVertical className="w-3 h-3 text-slate-400 dark:text-slate-600 group-hover:text-sky-600 dark:group-hover:text-sky-300" />
          </div>
        )}

        {/* Right Column: Code Editor & Output Panel */}
        <div
          ref={rightColumnRef}
          className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-slate-950 relative"
        >
          {/* Code Editor Area */}
          <div className="flex-1 min-h-[220px] overflow-hidden relative">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={selectedLanguage}
              starterCode={getStarterCode(problem.slug, selectedLanguage)}
              disabled={executing}
            />
          </div>

          {/* Draggable Vertical Handle */}
          <div
            onMouseDown={startVerticalDrag}
            className="h-2 bg-slate-100 dark:bg-slate-900 hover:bg-sky-500/50 cursor-row-resize flex items-center justify-center transition group border-y border-slate-200 dark:border-slate-800 shrink-0"
            title="Drag to resize Code Editor vs Output panel"
          >
            <GripHorizontal className="w-3 h-3 text-slate-400 dark:text-slate-600 group-hover:text-sky-600 dark:group-hover:text-sky-300" />
          </div>

          {/* Output Panel Area */}
          <div style={{ height: `${outputHeightPx}px` }} className="shrink-0 overflow-hidden">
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
};
