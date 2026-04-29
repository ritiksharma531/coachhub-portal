"use client";

import { useRouter } from "next/navigation";
import { deleteStudent } from "@/actions/student.actions";
import { useState } from "react";

export default function StudentActions({ studentId, studentName }) {
  const router = useRouter();
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    const result = await deleteStudent(studentId);
    if (result.success) {
      router.push("/admin/students");
    }
    setDeleting(false);
  }

  return (
    <div>
      <div className="flex gap-3">
        <button
          onClick={() => setShowConfirm(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-danger-bg border border-danger/20 text-danger rounded-xl text-sm font-medium hover:bg-danger/20 transition-all cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Remove Student
        </button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl p-6 max-w-sm w-full animate-fade-in-up">
            <h3 className="text-lg font-bold text-foreground mb-2">Remove Student?</h3>
            <p className="text-text-secondary text-sm mb-6">
              Are you sure you want to remove <strong>{studentName}</strong>? This will also delete their login account. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2.5 bg-surface border border-border text-foreground rounded-xl font-medium hover:bg-surface-hover transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-2.5 bg-danger text-white rounded-xl font-medium hover:bg-danger/90 transition-all disabled:opacity-50 cursor-pointer"
              >
                {deleting ? "Removing..." : "Yes, Remove"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
