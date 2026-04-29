"use client";

import { useState } from "react";
import { markAllPaid } from "@/actions/payment.actions";

export default function FeeActions({ currentMonth }) {
  const [markingAll, setMarkingAll] = useState(false);
  const [markResult, setMarkResult] = useState(null);

  async function handleMarkAll() {
    if (!confirm("This will mark ALL unpaid students as paid for " + currentMonth + ". Continue?")) return;
    setMarkingAll(true);
    const result = await markAllPaid(currentMonth);
    setMarkResult(result);
    setMarkingAll(false);
    if (result.success) {
      window.location.reload();
    }
  }

  return (
    <div>
      {/* Action Buttons */}
      <div className="flex gap-4 flex-wrap">
        <button
          onClick={handleMarkAll}
          disabled={markingAll}
          className="flex items-center gap-2 px-6 py-3.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold rounded-xl transition-all active:scale-[0.97] disabled:opacity-50 cursor-pointer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          {markingAll ? "Marking..." : "Mark All Paid"}
        </button>
      </div>

      {markResult?.error && (
        <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
          {markResult.error}
        </div>
      )}
    </div>
  );
}
