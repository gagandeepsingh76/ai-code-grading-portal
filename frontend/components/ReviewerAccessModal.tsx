'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../services/api';
import { X, Copy, Check, ShieldCheck, LogIn, Sparkles, GraduationCap, Award } from 'lucide-react';

interface ReviewerAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewerAccessModal: React.FC<ReviewerAccessModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [copiedRole, setCopiedRole] = useState<string | null>(null);
  const [loadingRole, setLoadingRole] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = (text: string, role: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRole(role);
    setTimeout(() => setCopiedRole(null), 2000);
  };

  const handleQuickLogin = async (email: string, pass: string, roleName: string, targetPath: string) => {
    setLoadingRole(roleName);
    setErrorMsg('');
    try {
      await api.login(email, pass);
      onClose();
      router.push(targetPath);
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please try again.');
    } finally {
      setLoadingRole(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 font-sans"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-sky-500/10 border border-sky-500/20 rounded-xl text-sky-600 dark:text-sky-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                Reviewer Access & Demo Credentials
                <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/30 rounded-full">
                  1-Click Auth
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Evaluators can inspect both Student and Teacher interactive workflows without guessing passwords.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-4 p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/40 text-rose-700 dark:text-rose-200 text-xs rounded-xl flex items-center justify-between">
            <span>{errorMsg}</span>
            <button onClick={() => setErrorMsg('')} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">✕</button>
          </div>
        )}

        {/* Demo Credential Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {/* STUDENT DEMO CARD */}
          <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 rounded-xl p-5 flex flex-col justify-between space-y-4 transition group shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-sky-100 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-500/30 text-sky-700 dark:text-sky-400 text-[11px] font-bold rounded-lg uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Student Portal</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">ROLE: STUDENT</span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 transition">
                  Gagandeep Singh
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">student@example.com</p>
                <div className="flex items-center justify-between mt-2 text-xs bg-white dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 font-mono">
                  <span className="text-slate-500 dark:text-slate-400">Password:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">student123</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
              <button
                onClick={() =>
                  handleQuickLogin('student@example.com', 'student123', 'STUDENT', '/dashboard')
                }
                disabled={loadingRole === 'STUDENT'}
                className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl transition shadow-md disabled:opacity-50"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{loadingRole === 'STUDENT' ? 'Logging in...' : 'Login as Student'}</span>
              </button>

              <button
                onClick={() =>
                  handleCopy('Email: student@example.com\nPassword: student123', 'STUDENT')
                }
                title="Copy Student Credentials"
                className="p-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl border border-slate-300 dark:border-slate-700 transition"
              >
                {copiedRole === 'STUDENT' ? (
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* TEACHER DEMO CARD */}
          <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 rounded-xl p-5 flex flex-col justify-between space-y-4 transition group shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-500/30 text-amber-800 dark:text-amber-400 text-[11px] font-bold rounded-lg uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  <span>Teacher Portal</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">ROLE: TEACHER</span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition">
                  Dr. Priya Sharma
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">teacher@example.com</p>
                <div className="flex items-center justify-between mt-2 text-xs bg-white dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 font-mono">
                  <span className="text-slate-500 dark:text-slate-400">Password:</span>
                  <span className="text-amber-600 dark:text-amber-400 font-bold">teacher123</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
              <button
                onClick={() =>
                  handleQuickLogin('teacher@example.com', 'teacher123', 'TEACHER', '/teacher')
                }
                disabled={loadingRole === 'TEACHER'}
                className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition shadow-md disabled:opacity-50"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{loadingRole === 'TEACHER' ? 'Logging in...' : 'Login as Teacher'}</span>
              </button>

              <button
                onClick={() =>
                  handleCopy('Email: teacher@example.com\nPassword: teacher123', 'TEACHER')
                }
                title="Copy Teacher Credentials"
                className="p-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl border border-slate-300 dark:border-slate-700 transition"
              >
                {copiedRole === 'TEACHER' ? (
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer Note */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
            Demo environment passwords only — No live secrets exposed.
          </span>
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white underline underline-offset-2"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
