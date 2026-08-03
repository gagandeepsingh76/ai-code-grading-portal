import React from 'react';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { ColdStartBanner } from '../components/ColdStartBanner';

export const metadata = {
  title: 'GradedAI - Code Grading & Doubt Resolution Portal',
  description: 'AI-enabled LMS module for automated deterministic code grading, qualitative AI feedback, and teacher-moderated doubt resolution.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans">
        <ColdStartBanner />
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
        <footer className="border-t border-slate-850 py-4 text-center text-xs text-slate-500 bg-slate-950">
          GradedAI LMS &copy; {new Date().getFullYear()} — Free-Tier Production Architecture (Vercel + Render + Supabase + Gemini)
        </footer>
      </body>
    </html>
  );
}
