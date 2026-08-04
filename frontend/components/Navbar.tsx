'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { api } from '../services/api';
import { User } from '../types';
import { ThemeToggle } from './ThemeToggle';
import { NotificationBell } from './NotificationBell';
import {
  Code2,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  CheckSquare,
  History,
  UserCheck,
  Menu,
  X,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    api
      .getMe()
      .then((res) => setUser(res.user))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = () => {
    api.setToken(null);
    setUser(null);
    router.push('/login');
  };

  return (
    <header className="bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white sticky top-0 z-40 backdrop-blur-md transition-colors duration-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/dashboard" className="flex items-center space-x-3 group">
            <div className="bg-sky-500 p-2 rounded-xl text-slate-900 font-bold group-hover:bg-sky-400 transition shadow-md shadow-sky-500/20">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-900 dark:text-white tracking-wide">
                Graded<span className="text-sky-500 dark:text-sky-400">AI</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-300 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                LMS Portal
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          {user && (
            <nav className="hidden md:flex space-x-1">
              <Link
                href="/dashboard"
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname === '/dashboard'
                    ? 'bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>

              <Link
                href="/problems"
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname.startsWith('/problems')
                    ? 'bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>Problems</span>
              </Link>

              <Link
                href="/submissions"
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname.startsWith('/submissions')
                    ? 'bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <History className="w-4 h-4" />
                <span>Submissions</span>
              </Link>

              <Link
                href="/doubts"
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  pathname.startsWith('/doubts')
                    ? 'bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Doubt Board</span>
              </Link>

              {user.role === 'TEACHER' && (
                <Link
                  href="/teacher"
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-bold transition border ${
                    pathname.startsWith('/teacher')
                      ? 'bg-amber-50 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/50'
                      : 'text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-500/30 hover:bg-amber-100/50 dark:hover:bg-amber-950/50'
                  }`}
                >
                  <CheckSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Teacher Dashboard</span>
                </Link>
              )}
            </nav>
          )}

          {/* Controls: Theme Toggle + Notification Bell + User Profile */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />

            {user && <NotificationBell user={user} />}

            {user ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-sky-600 dark:text-sky-400 font-mono font-semibold flex items-center justify-end gap-1 uppercase">
                    <UserCheck className="w-3 h-3" />
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition border border-slate-200 dark:border-slate-700/60"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-sm transition shadow-md"
              >
                Login
              </Link>
            )}

            {/* Mobile Hamburger Toggle */}
            {user && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {user && mobileMenuOpen && (
          <nav className="md:hidden py-3 px-2 border-t border-slate-200 dark:border-slate-800 space-y-1 bg-white dark:bg-slate-900 font-sans">
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <LayoutDashboard className="w-4 h-4 text-sky-500 dark:text-sky-400" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/problems"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Code2 className="w-4 h-4 text-sky-500 dark:text-sky-400" />
              <span>Problems</span>
            </Link>
            <Link
              href="/submissions"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <History className="w-4 h-4 text-sky-500 dark:text-sky-400" />
              <span>Submissions</span>
            </Link>
            <Link
              href="/doubts"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <HelpCircle className="w-4 h-4 text-sky-500 dark:text-sky-400" />
              <span>Doubt Board</span>
            </Link>
            {user.role === 'TEACHER' && (
              <Link
                href="/teacher"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-slate-800 font-semibold"
              >
                <CheckSquare className="w-4 h-4 text-amber-500" />
                <span>Teacher Dashboard</span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};
