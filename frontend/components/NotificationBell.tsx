'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../services/api';
import { DoubtItem, User } from '../types';
import { Bell, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

interface NotificationBellProps {
  user: User;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({ user }) => {
  const [resolvedDoubts, setResolvedDoubts] = useState<DoubtItem[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (user.role !== 'STUDENT') return;

    api.getDoubts()
      .then((res) => {
        // Filter doubts resolved by teacher where student hasn't dismissed notification
        const unread = res.doubts.filter(
          (d) => d.doubtStatus === 'RESOLVED' && !d.studentDismissedAt
        );
        setResolvedDoubts(unread);
      })
      .catch(() => setResolvedDoubts([]));
  }, [user]);

  if (user.role !== 'STUDENT') return null;

  const count = resolvedDoubts.length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Doubt Resolution Notifications"
        className="relative p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition border border-slate-700/60 shadow-sm flex items-center justify-center"
      >
        <Bell className="w-4 h-4 text-sky-400" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-pulse">
            {count}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 dark:bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden font-sans"
          onClick={() => setIsOpen(false)}
        >
          <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              Doubt Notifications
            </span>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              {count} Unread
            </span>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
            {count === 0 ? (
              <div className="p-6 text-center text-slate-400">
                <CheckCircle2 className="w-8 h-8 text-emerald-400/60 mx-auto mb-2" />
                <p className="text-xs font-medium">All caught up!</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  No unread doubt resolutions at this time.
                </p>
              </div>
            ) : (
              resolvedDoubts.map((doubt) => (
                <Link
                  key={doubt.id}
                  href="/doubts"
                  className="p-3.5 block hover:bg-slate-800/60 transition group"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 uppercase tracking-wider">
                      Resolved
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {doubt.reviewedAt ? new Date(doubt.reviewedAt).toLocaleDateString() : 'Recently'}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-white mt-1.5 group-hover:text-sky-300 transition line-clamp-1">
                    "{doubt.title}"
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                    Resolved by {doubt.teacherName || 'Dr. Priya Sharma'}
                  </p>
                  <div className="flex items-center text-[10px] text-sky-400 font-semibold mt-2 group-hover:translate-x-0.5 transition-transform">
                    <span>View Answer & Timeline</span>
                    <ChevronRight className="w-3 h-3 ml-0.5" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
