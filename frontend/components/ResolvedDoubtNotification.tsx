'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../services/api';
import { DoubtItem, User } from '../types';
import { ArrowRight, Sparkles, MessageSquare } from 'lucide-react';

interface ResolvedDoubtNotificationProps {
  user: User;
}

export const ResolvedDoubtNotification: React.FC<ResolvedDoubtNotificationProps> = ({ user }) => {
  const router = useRouter();
  const [activeNotification, setActiveNotification] = useState<DoubtItem | null>(null);

  const fetchUnread = () => {
    if (user.role !== 'STUDENT') return;

    api.getDoubts()
      .then((res) => {
        // Find first unresolved notification for THIS student
        const unread = res.doubts.find(
          (d) => d.doubtStatus === 'RESOLVED' && !d.studentDismissedAt && d.student?.id === user.id
        );
        setActiveNotification(unread || null);
      })
      .catch(() => setActiveNotification(null));
  };

  useEffect(() => {
    fetchUnread();

    const handleUpdate = () => fetchUnread();
    window.addEventListener('gradedai_notification_updated', handleUpdate);
    return () => window.removeEventListener('gradedai_notification_updated', handleUpdate);
  }, [user]);

  if (user.role !== 'STUDENT' || !activeNotification) return null;

  const handleDismiss = async () => {
    if (!activeNotification) return;
    try {
      await api.dismissNotification(activeNotification.id);
      setActiveNotification(null);
      window.dispatchEvent(new Event('gradedai_notification_updated'));
    } catch (err) {
      console.error('Failed to dismiss notification:', err);
      setActiveNotification(null);
    }
  };

  const handleViewResponse = async () => {
    if (!activeNotification) return;
    const targetId = activeNotification.id;
    try {
      await api.dismissNotification(targetId);
      setActiveNotification(null);
      window.dispatchEvent(new Event('gradedai_notification_updated'));
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
    router.push(`/doubts?highlight=${targetId}`);
  };

  return (
    <div className="mb-6 bg-gradient-to-r from-emerald-500/10 via-slate-100 to-sky-500/10 dark:from-emerald-950/80 dark:via-slate-900 dark:to-sky-950/80 border border-emerald-500/40 p-4 sm:p-5 rounded-2xl shadow-xl backdrop-blur-md relative font-sans animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="p-2.5 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 rounded-xl shrink-0 mt-0.5 sm:mt-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 rounded-full tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Doubt Resolved
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                {activeNotification.reviewedAt
                  ? new Date(activeNotification.reviewedAt).toLocaleDateString()
                  : 'Just now'}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1">
              Your doubt <span className="text-emerald-700 dark:text-emerald-300 font-semibold">"{activeNotification.title}"</span> has been resolved by {activeNotification.teacherName || 'Dr. Priya Sharma'}.
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-1">
              {activeNotification.answer}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800 shrink-0">
          <button
            onClick={handleViewResponse}
            className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition shadow-md"
          >
            <span>View Response</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDismiss}
            className="px-3 py-2 bg-slate-200 dark:bg-slate-800/80 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold text-xs rounded-xl border border-slate-300 dark:border-slate-700 transition"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
