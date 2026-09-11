'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import { TeacherReviewItem, User } from '../../types';
import { ShieldCheck, CheckCircle2, XCircle, Edit3, AlertTriangle, Sparkles, UserCheck, HelpCircle, Cpu, Eye, Clock, Loader2 } from 'lucide-react';

export default function TeacherDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [reviews, setReviews] = useState<TeacherReviewItem[]>([]);
  const [selectedReview, setSelectedReview] = useState<TeacherReviewItem | null>(null);
  const [editedContent, setEditedContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    async function initTeacherPage() {
      try {
        const meRes = await api.getMe();
        if (meRes.user.role !== 'TEACHER') {
          router.push('/dashboard');
          return;
        }
        setUser(meRes.user);

        const revRes = await api.getPendingReviews();
        setReviews(revRes.reviews);
        if (revRes.reviews.length > 0) {
          const first = revRes.reviews[0];
          setSelectedReview(first);
          setEditedContent(first.editedContent || first.generatedContent);
        }
      } catch (err) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }
    initTeacherPage();
  }, [router]);

  const handleSelect = (item: TeacherReviewItem) => {
    setSelectedReview(item);
    setEditedContent(item.editedContent || item.generatedContent);
    setMsg(null);
  };

  const handleSaveEdit = async () => {
    if (!selectedReview || actionLoading) return;
    setActionLoading(true);
    setMsg(null);

    try {
      const res = await api.editDraft(selectedReview.id, editedContent);
      setMsg({ type: 'success', text: 'Draft updated successfully in PENDING queue. State set to UNDER_REVIEW.' });
      const updatedItem = { ...selectedReview, editedContent: res.draft.editedContent };
      setSelectedReview(updatedItem);
      setReviews((prev) => prev.map((r) => (r.id === selectedReview.id ? updatedItem : r)));
    } catch (err: any) {
      setMsg({ type: 'error', text: err.message || 'Failed to edit draft' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedReview || actionLoading) return;

    setActionLoading(true);
    setMsg(null);

    try {
      await api.approveDraft(selectedReview.id, editedContent);
      setMsg({ type: 'success', text: 'Answer APPROVED! Marked as RESOLVED and published to students.' });

      // Remove approved item from pending list
      const updatedList = reviews.filter((r) => r.id !== selectedReview.id);
      setReviews(updatedList);
      if (updatedList.length > 0) {
        handleSelect(updatedList[0]);
      } else {
        setSelectedReview(null);
      }
    } catch (err: any) {
      setMsg({ type: 'error', text: err.message || 'Approval failed' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectedReview || actionLoading) return;

    setActionLoading(true);
    setMsg(null);

    try {
      await api.rejectDraft(selectedReview.id);
      setMsg({ type: 'success', text: 'Draft REJECTED successfully.' });

      const updatedList = reviews.filter((r) => r.id !== selectedReview.id);
      setReviews(updatedList);
      if (updatedList.length > 0) {
        handleSelect(updatedList[0]);
      } else {
        setSelectedReview(null);
      }
    } catch (err: any) {
      setMsg({ type: 'error', text: err.message || 'Rejection failed' });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-500 dark:text-slate-400 font-sans">
        <div className="animate-spin text-amber-500 inline-block mb-3">
          <Cpu className="w-8 h-8" />
        </div>
        <p className="font-semibold text-sm">Loading Teacher Moderation Queue...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <UserCheck className="w-4 h-4" />
            <span>Teacher Portal — Welcome, {user?.name || 'Dr. Priya Sharma'}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">AI Doubt Answer Moderation Queue</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Inspect, edit, approve, or reject AI-generated doubt responses before they become visible to students.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl text-xs flex items-center space-x-3 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400">Pending Reviews:</span>
          <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">{reviews.length}</span>
        </div>
      </div>

      {msg && (
        <div className={`p-4 rounded-xl text-xs flex items-center space-x-2 ${
          msg.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200' : 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
        }`}>
          {msg.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" /> : <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />}
          <span>{msg.text}</span>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 shadow-xs">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 dark:text-emerald-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Review Queue Clear!</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            All AI-generated doubt answers have been moderated by teachers. No pending drafts awaiting approval.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left List: Pending Items (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Pending Drafts Queue ({reviews.length})
            </h3>
            {reviews.map((rev) => (
              <div
                key={rev.id}
                onClick={() => handleSelect(rev)}
                className={`p-4 rounded-2xl border cursor-pointer transition space-y-2 shadow-xs ${
                  selectedReview?.id === rev.id
                    ? 'bg-amber-50/80 dark:bg-slate-800 border-amber-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-500/30 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> PENDING REVIEW
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    {new Date(rev.createdAt).toLocaleTimeString()}
                  </span>
                </div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{rev.doubt.title}</h4>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Student: <strong>{rev.doubt.student.name}</strong></span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 font-semibold">
                    <Eye className="w-3 h-3" /> Seen
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Section: Moderation Pane (8 cols) */}
          {selectedReview && (
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6 shadow-md">
              {/* Mandatory Security Warning Banner */}
              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/40 rounded-xl text-amber-900 dark:text-amber-200 text-xs flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-900 dark:text-amber-300 font-bold block text-sm">
                    AI-Generated Content — Requires Teacher Verification
                  </strong>
                  <p className="text-amber-800 dark:text-amber-200/80 mt-0.5">
                    This answer was generated by Gemini AI. Verify technical accuracy before approving. You can edit the answer text below prior to publication.
                  </p>
                </div>
              </div>

              {/* Student Question Card */}
              <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1">
                    <HelpCircle className="w-4 h-4" /> Original Student Question
                  </span>
                  <span>Asked by: {selectedReview.doubt.student.name} ({selectedReview.doubt.student.email})</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white pt-1">{selectedReview.doubt.title}</h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {selectedReview.doubt.content}
                </p>
              </div>

              {/* AI Suggested Draft & Editable Textarea */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> AI Suggested Draft (Editable)
                  </label>
                  <button
                    onClick={handleSaveEdit}
                    disabled={actionLoading}
                    className="text-xs text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1 font-semibold disabled:opacity-50"
                  >
                    {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Edit3 className="w-3.5 h-3.5" />}
                    <span>{actionLoading ? 'Saving...' : 'Save Edits'}</span>
                  </button>
                </div>

                <textarea
                  value={editedContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  rows={8}
                  disabled={actionLoading}
                  className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 leading-relaxed disabled:opacity-60"
                />
              </div>

              {/* Moderation Actions Bar */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                <button
                  onClick={handleReject}
                  disabled={actionLoading}
                  className="flex items-center space-x-1.5 px-4 py-2.5 bg-rose-100 dark:bg-rose-950 hover:bg-rose-200 dark:hover:bg-rose-900 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-500/40 font-bold rounded-xl text-xs transition disabled:opacity-50"
                >
                  {actionLoading ? <Loader2 className="w-4 h-4 animate-spin text-rose-600 dark:text-rose-400" /> : <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />}
                  <span>{actionLoading ? 'Rejecting...' : 'Reject Draft'}</span>
                </button>

                <button
                  onClick={handleApprove}
                  disabled={actionLoading}
                  className="flex items-center space-x-1.5 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg disabled:opacity-50"
                >
                  {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>{actionLoading ? 'Publishing to Students...' : 'Approve & Publish to Students'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
