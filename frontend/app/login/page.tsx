'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { Code2, LogIn, ShieldAlert, UserCheck, GraduationCap, KeyRound, CheckCircle2, Cpu, X } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Forgot Password Modal State
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetResult, setResetResult] = useState<{ exists: boolean; message: string; user?: any } | null>(null);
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
    <div className="max-w-md mx-auto my-12 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 shadow-2xl font-sans">
      <div className="text-center mb-8">
        <div className="inline-flex bg-sky-500/10 p-3 rounded-full border border-sky-500/20 text-sky-400 mb-3">
          <Code2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Academic Portal Login</h1>
        <p className="text-xs text-slate-400 mt-1">
          Access your AI code grading environment and doubt resolution board
        </p>
      </div>

      {/* 1-Click Evaluation Login Section */}
      <div className="mb-6 bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
        <span className="block text-xs font-semibold text-sky-400 uppercase tracking-wider text-center">
          ⚡ 1-Click Evaluation Quick Login
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleDemoLogin('STUDENT')}
            disabled={isLoading}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-sky-300 rounded-lg text-xs font-semibold border border-slate-700 transition disabled:opacity-50"
          >
            <GraduationCap className="w-4 h-4 text-sky-400" />
            <span>Aarav (Student)</span>
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin('TEACHER')}
            disabled={isLoading}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 rounded-lg text-xs font-semibold border border-amber-500/30 transition disabled:opacity-50"
          >
            <UserCheck className="w-4 h-4 text-amber-400" />
            <span>Dr. Priya (Teacher)</span>
          </button>
        </div>
      </div>

      <div className="relative flex py-2 items-center mb-6">
        <div className="flex-grow border-t border-slate-800"></div>
        <span className="flex-shrink mx-4 text-[11px] text-slate-500 uppercase tracking-wider">or login with credentials</span>
        <div className="flex-grow border-t border-slate-800"></div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-950/50 border border-rose-500/40 text-rose-200 rounded-lg text-xs flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-sky-500"
            placeholder="student@example.com"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-medium text-slate-300">Password</label>
            <button
              type="button"
              onClick={openForgotModal}
              className="text-xs text-sky-400 hover:text-sky-300 transition font-medium"
            >
              Forgot Password?
            </button>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-sky-500"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-lg text-sm transition flex items-center justify-center space-x-2 disabled:opacity-50 shadow-md"
        >
          <LogIn className="w-4 h-4" />
          <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
        </button>
      </form>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-sky-400" />
                <span>Password Recovery</span>
              </h3>
              <button
                onClick={() => setShowForgotModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Enter your registered academic email address to check account recovery options in this demo environment.
            </p>

            {resetError && (
              <div className="p-3 bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs rounded-lg flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{resetError}</span>
              </div>
            )}

            {resetResult && (
              <div className={`p-4 rounded-xl border text-xs space-y-2 ${
                resetResult.exists ? 'bg-sky-950/40 border-sky-500/40 text-sky-200' : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
              }`}>
                <div className="flex items-center space-x-2 font-semibold text-sm">
                  {resetResult.exists ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Account Found</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Account Not Found</span>
                    </>
                  )}
                </div>
                <p className="leading-relaxed text-slate-300">{resetResult.message}</p>
                {resetResult.user && (
                  <div className="pt-2 border-t border-slate-800/80 font-mono text-[11px] text-slate-400 space-y-1">
                    <div>User: <strong className="text-white">{resetResult.user.name}</strong></div>
                    <div>Role: <strong className="text-sky-300">{resetResult.user.role}</strong></div>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Registered Email Address</label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  placeholder="student@example.com or teacher@example.com"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs hover:bg-slate-700 transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={resetLoading}
                  className="px-5 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-lg text-xs transition disabled:opacity-50 flex items-center space-x-1.5"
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
