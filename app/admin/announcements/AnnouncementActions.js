"use client";

import { useActionState, useState } from "react";
import { createAnnouncement, deleteAnnouncement } from "@/actions/announcement.actions";

export default function AnnouncementActions({ announcements }) {
  const [state, action, pending] = useActionState(createAnnouncement, null);
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(id) {
    if (!confirm("Remove this notice?")) return;
    setDeletingId(id);
    await deleteAnnouncement(id);
    setDeletingId(null);
    window.location.reload();
  }

  return (
    <div>
      {/* Create Form */}
      <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 mb-10 max-w-2xl">
        <h3 className="font-bold text-slate-900 text-lg mb-5">Post New Notice</h3>
        <form action={action} className="space-y-5">
          {state?.error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium animate-fade-in text-center">
              {state.error}
            </div>
          )}
          {state?.success && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium animate-fade-in text-center">
              {state.success}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Notice Title *</label>
            <input
              name="title"
              type="text"
              required
              placeholder="e.g. Holiday Tomorrow"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Message *</label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Write your notice here..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm shadow-indigo-200 transition-all disabled:opacity-70 cursor-pointer active:scale-[0.98] outline-none mt-2"
          >
            {pending ? "Posting..." : "Post Notice"}
          </button>
        </form>
      </div>

      {/* Notices List */}
      <h3 className="font-bold text-slate-900 text-xl mb-6">All Notices</h3>
      {announcements.length === 0 ? (
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-12 text-center text-slate-500 font-medium">
          <p>No notices posted yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((notice) => (
            <div key={notice._id} className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-slate-900">{notice.title}</h4>
                  <p className="text-slate-600 mt-2 leading-relaxed whitespace-pre-wrap">{notice.message}</p>
                  <p className="text-sm font-semibold text-slate-400 mt-4 inline-flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {new Date(notice.createdAt).toLocaleString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(notice._id)}
                  disabled={deletingId === notice._id}
                  className="w-10 h-10 rounded-xl bg-red-50 hover:bg-red-100 border border-red-100 flex items-center justify-center text-red-600 transition-colors cursor-pointer flex-shrink-0"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
