'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { Code2, LogIn, ShieldAlert, UserCheck, GraduationCap } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

  return (
    <div className="max-w-md mx-auto my-12 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 shadow-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex bg-sky-500/10 p-3 rounded-full border border-sky-500/20 text-sky-400 mb-3">
          <Code2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Portal Login</h1>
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
            <span>Demo Student</span>
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin('TEACHER')}
            disabled={isLoading}
            className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 rounded-lg text-xs font-semibold border border-amber-500/30 transition disabled:opacity-50"
          >
            <UserCheck className="w-4 h-4 text-amber-400" />
            <span>Demo Teacher</span>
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
          <ShieldAlert className="w-4 h-4 shrink-0" />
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
          <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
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
          className="w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-lg text-sm transition flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <LogIn className="w-4 h-4" />
          <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
        </button>
      </form>
    </div>
  );
}
