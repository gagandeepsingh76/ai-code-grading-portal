'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { ReviewerAccessModal } from '../../components/ReviewerAccessModal';
import {
  Code2,
  LogIn,
  ShieldAlert,
  UserCheck,
  GraduationCap,
  KeyRound,
  CheckCircle2,
  Cpu,
  X,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showReviewerModal, setShowReviewerModal] = useState(false);

  // Forgot Password Modal State
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetResult, setResetResult] = useState<{ exists: boolean; message: string; user?: any } | null>(
    null
  );
  const [resetError, setResetError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await api.login(email, password);
      if (res.user.role === 'TEACHER') {
        router.push('/teacher');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'STUDENT' | 'TEACHER') => {
    setError('');
    setIsLoading(true);
    const demoEmail = role === 'STUDENT' ? 'student@example.com' : 'teacher@example.com';
    const demoPassword = role === 'STUDENT' ? 'student123' : 'teacher123';

    try {
      const res = await api.login(demoEmail, demoPassword);
      if (res.user.role === 'TEACHER') {
        router.push('/teacher');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(`Demo login failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    setResetResult(null);
    setResetLoading(true);

    try {
      const res = await api.forgotPassword(resetEmail);
      setResetResult(res);
    } catch (err: any) {
      setResetError(err.message || 'Failed to process password recovery.');
    } finally {
      setResetLoading(false);
    }
  };

  const openForgotModal = () => {
    setResetEmail(email || 'student@example.com');
    setResetResult(null);
    setResetError('');
    setShowForgotModal(true);
  };

  return (
    <div className="max-w-md mx-auto my-8 sm:my-12 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl font-sans backdrop-blur-md relative overflow-hidden">
      {/* Decorative ambient gradient */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center mb-6">
        <div className="inline-flex bg-sky-500/10 p-3 rounded-2xl border border-sky-500/20 text-sky-500 dark:text-sky-400 mb-3 shadow-md">
          <Code2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Academic Portal Login</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Access your AI code grading environment and doubt resolution board
        </p>
      </div>

      {/* Prominent Reviewer Access Card Button */}
      <div className="mb-6 bg-gradient-to-r from-sky-500/10 via-slate-50 to-indigo-500/10 dark:from-sky-950/60 dark:via-slate-950 dark:to-indigo-950/60 p-4 rounded-xl border border-sky-300 dark:border-sky-500/30 space-y-3 shadow-md relative group">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center space-x-1 text-xs font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
            <span>Reviewer & Evaluator Access</span>
          </span>
          <button
            type="button"
            onClick={() => setShowReviewerModal(true)}
            className="text-[11px] text-sky-600 dark:text-sky-300 hover:underline font-bold flex items-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>View Demo Credentials</span>
          </button>
        </div>

        <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
          Quickly switch between Student (<strong className="text-sky-600 dark:text-sky-300">Gagandeep Singh</strong>) and Teacher (<strong className="text-amber-600 dark:text-amber-300">Dr. Priya Sharma</strong>) roles.
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleDemoLogin('STUDENT')}
            disabled={isLoading}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-sky-100 hover:bg-sky-200 dark:bg-sky-500/20 dark:hover:bg-sky-500/30 text-sky-800 dark:text-sky-300 rounded-xl text-xs font-bold border border-sky-300 dark:border-sky-500/40 transition disabled:opacity-50"
          >
            <GraduationCap className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Gagandeep (Student)</span>
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin('TEACHER')}
            disabled={isLoading}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-amber-100 hover:bg-amber-200 dark:bg-amber-500/20 dark:hover:bg-amber-500/30 text-amber-900 dark:text-amber-300 rounded-xl text-xs font-bold border border-amber-300 dark:border-amber-500/40 transition disabled:opacity-50"
          >
            <UserCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Dr. Priya (Teacher)</span>
          </button>
        </div>
      </div>

      <div className="relative flex py-2 items-center mb-6">
        <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
        <span className="flex-shrink mx-4 text-[11px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
          or login with credentials
        </span>
        <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/40 text-rose-700 dark:text-rose-200 rounded-xl text-xs flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500 dark:text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition"
            placeholder="student@example.com"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
            <button
              type="button"
              onClick={openForgotModal}
              className="text-xs text-sky-600 dark:text-sky-400 hover:underline transition font-semibold"
            >
              Forgot Password?
            </button>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl text-sm transition flex items-center justify-center space-x-2 disabled:opacity-50 shadow-lg shadow-sky-500/20"
        >
          <LogIn className="w-4 h-4" />
          <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
        </button>
      </form>

      {/* Reviewer Credentials Modal */}
      <ReviewerAccessModal
        isOpen={showReviewerModal}
        onClose={() => setShowReviewerModal(false)}
      />

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-sky-500 dark:text-sky-400" />
                <span>Password Recovery</span>
              </h3>
              <button
                onClick={() => setShowForgotModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Enter your registered academic email address to check account recovery options in this evaluation demo.
            </p>

            {resetError && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-500/40 text-rose-700 dark:text-rose-200 text-xs rounded-xl flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500 dark:text-rose-400" />
                <span>{resetError}</span>
              </div>
            )}

            {resetResult && (
              <div
                className={`p-4 rounded-xl border text-xs space-y-2 ${
                  resetResult.exists
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-500/40 text-sky-800 dark:text-sky-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="flex items-center space-x-2 font-semibold text-sm">
                  {resetResult.exists ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                      <span>Account Found</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      <span>Account Not Found</span>
                    </>
                  )}
                </div>
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">{resetResult.message}</p>
                {resetResult.user && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 font-mono text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <div>
                      User: <strong className="text-slate-900 dark:text-white">{resetResult.user.name}</strong>
                    </div>
                    <div>
                      Role: <strong className="text-sky-600 dark:text-sky-300">{resetResult.user.role}</strong>
                    </div>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Registered Email Address
                </label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  placeholder="student@example.com or teacher@example.com"
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs hover:bg-slate-300 dark:hover:bg-slate-700 transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={resetLoading}
                  className="px-5 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl text-xs transition disabled:opacity-50 flex items-center space-x-1.5 shadow-md"
                >
                  {resetLoading ? (
                    <>
                      <Cpu className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Checking...</span>
                    </>
                  ) : (
                    <span>Check Account</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
