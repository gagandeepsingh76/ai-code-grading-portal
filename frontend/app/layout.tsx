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
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans transition-colors duration-200 antialiased selection:bg-sky-500 selection:text-slate-950">
        <ColdStartBanner />
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
        <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>GradedAI LMS &copy; {new Date().getFullYear()} — Multi-Language Code Grading & AI Feedback Portal</span>
            <span className="font-mono text-[11px] text-sky-400">Student: Gagandeep Singh | Teacher: Dr. Priya Sharma</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
