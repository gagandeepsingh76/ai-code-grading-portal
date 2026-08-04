'use client';

import React from 'react';
import { RunResponse, SubmissionResult } from '../types';
import { CheckCircle2, XCircle, Sparkles, CheckSquare, Clock, Cpu, Award, AlertTriangle, ShieldCheck } from 'lucide-react';

interface OutputPanelProps {
  runResult?: RunResponse | null;
  submitResult?: SubmissionResult | null;
  isLoading: boolean;
  activeTab: 'grading' | 'ai';
  onTabChange: (tab: 'grading' | 'ai') => void;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({
  runResult,
  submitResult,
  isLoading,
  activeTab,
  onTabChange,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 dark:text-slate-400 font-sans shadow-sm">
        <div className="animate-spin text-sky-500 dark:text-sky-400 mb-3">
          <Cpu className="w-8 h-8" />
        </div>
        <p className="font-semibold text-slate-900 dark:text-slate-200">Executing & Evaluating Solution...</p>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Running tests inside secure execution sandbox provider</p>
      </div>
    );
  }

  if (!runResult && !submitResult) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 dark:text-slate-400 font-sans text-center shadow-sm">
        <Award className="w-10 h-10 text-slate-400 dark:text-slate-600 mb-2" />
        <p className="font-medium text-slate-800 dark:text-slate-300">No Execution Results Yet</p>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 max-w-sm">
          Click <strong>Run Code</strong> to test sample cases, or <strong>Submit Code</strong> for full automated grading and AI qualitative code review.
        </p>
      </div>
    );
  }

  const isSubmit = !!submitResult;
  const passedCount = submitResult ? submitResult.passedTests : runResult?.passedTests || 0;
  const totalCount = submitResult ? submitResult.totalTests : runResult?.totalTests || 0;
  const score = submitResult ? submitResult.score : Math.round((passedCount / totalCount) * 100);
  const sampleResults = submitResult ? submitResult.sampleResults : runResult?.results || [];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden font-sans shadow-sm">
      {/* Tab Navigation Bar */}
      <div className="flex items-center justify-between px-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="flex space-x-2">
          <button
            onClick={() => onTabChange('grading')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition ${
              activeTab === 'grading'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400 bg-white dark:bg-slate-900/50'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Automated Grading Result</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${score === 100 ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
              {score}%
            </span>
          </button>

          {isSubmit && (
            <button
              onClick={() => onTabChange('ai')}
              className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition ${
                activeTab === 'ai'
                  ? 'border-purple-500 text-purple-600 dark:text-purple-400 bg-white dark:bg-slate-900/50'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-500 dark:text-purple-400" />
              <span>AI Qualitative Review</span>
              <span className="bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 px-2 py-0.5 rounded-full text-[10px] border border-purple-300 dark:border-purple-500/40">
                LLM Analysis
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 overflow-y-auto flex-1">
        {activeTab === 'grading' ? (
          <div className="space-y-4">
            {/* Score Summary Card */}
            <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              score === 100
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-200'
            }`}>
              <div className="flex items-center space-x-3">
                {score === 100 ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-8 h-8 text-amber-600 dark:text-amber-400 shrink-0" />
                )}
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    {score === 100 ? 'All Tests Passed!' : 'Partial Tests Passed'}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Deterministic score computed strictly via test cases (AI does not control grade).
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700/60 pt-2 sm:pt-0 sm:pl-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Passed</span>
                  <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                    {passedCount} / {totalCount}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Score</span>
                  <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">{score}%</span>
                </div>
                {submitResult?.executionTime && (
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Time</span>
                    <span className="font-mono font-bold text-sm text-slate-700 dark:text-slate-300">{submitResult.executionTime}ms</span>
                  </div>
                )}
              </div>
            </div>

            {/* Test Cases Detail List */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider">Test Case Results</h4>
              {sampleResults.map((tc, idx) => (
                <div
                  key={tc.testCaseId || idx}
                  className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-mono text-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {tc.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      )}
                      <span className="font-bold text-slate-800 dark:text-slate-200">Test Case #{idx + 1}</span>
                      {tc.isHidden && (
                        <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400 text-[10px] px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700">
                          Hidden Grading Case
                        </span>
                      )}
                    </div>
                    <span className="text-slate-500 text-[11px] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {tc.executionTimeMs}ms
                    </span>
                  </div>

                  {!tc.isHidden ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300 pt-1 text-[11px]">
                      <div className="bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                        <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase">Input</span>
                        <pre className="mt-0.5 text-slate-900 dark:text-slate-200 font-mono whitespace-pre-wrap">{tc.input}</pre>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                        <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase">Expected</span>
                        <pre className="mt-0.5 text-emerald-600 dark:text-emerald-400 font-mono whitespace-pre-wrap">{tc.expectedOutput}</pre>
                      </div>
                      <div className="md:col-span-2 bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                        <span className="block text-[10px] text-slate-400 dark:text-slate-500 uppercase">Actual Output</span>
                        <pre className={`mt-0.5 font-mono whitespace-pre-wrap ${tc.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {tc.actualOutput || '(No Output)'}
                        </pre>
                        {tc.error && (
                          <div className="mt-1 text-rose-600 dark:text-rose-400 text-[11px] border-t border-rose-200 dark:border-rose-900/50 pt-1">
                            Error: {tc.error}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-100 dark:bg-slate-900/80 p-2 rounded text-slate-500 dark:text-slate-400 text-[11px] italic">
                      {tc.actualOutput} (Hidden test input & expected values are masked for academic integrity)
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* AI Qualitative Code Review Tab */
          <div className="space-y-4 font-sans">
            <div className="p-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/30 rounded-xl text-xs text-purple-900 dark:text-purple-200 flex items-start space-x-2">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
              <div>
                <strong>Qualitative Code Analysis (Gemini AI)</strong>
                <p className="text-purple-700 dark:text-purple-300/80 mt-0.5">
                  AI feedback evaluates code readability, asymptotic complexity, and maintainability.
                  <em> (AI never modifies grade scores).</em>
                </p>
              </div>
            </div>

            {submitResult?.aiFeedback ? (
              <div className="space-y-4 text-sm">
                {/* Summary */}
                <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-200 dark:border-slate-800 rounded-xl">
                  <h4 className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">Review Summary</h4>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{submitResult.aiFeedback.summary}</p>
                </div>

                {/* Complexity Badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Time Complexity</span>
                    <span className="font-mono font-bold text-sky-600 dark:text-sky-400 text-sm">
                      {submitResult.aiFeedback.complexity.time}
                    </span>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-400">Space Complexity</span>
                    <span className="font-mono font-bold text-purple-600 dark:text-purple-400 text-sm">
                      {submitResult.aiFeedback.complexity.space}
                    </span>
                  </div>
                </div>

                {/* Strengths & Improvements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <h4 className="text-xs font-semibold uppercase text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1">
                      <CheckSquare className="w-3.5 h-3.5" /> Strengths
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {submitResult.aiFeedback.strengths.map((st: string, i: number) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <h4 className="text-xs font-semibold uppercase text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Key Improvements
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {submitResult.aiFeedback.improvements.map((imp: string, i: number) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-amber-500 font-bold">•</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs">
                AI feedback is temporarily unavailable or unconfigured. Automated test grading results remain 100% valid above.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
