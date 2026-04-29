"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function StudentSearch({ initialQuery, initialBatch, initialSort }) {
  const router = useRouter();
  const [search, setSearch] = useState(initialQuery || "");
  const [batch, setBatch] = useState(initialBatch || "");
  const [sort, setSort] = useState(initialSort || "newest");

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      if (batch && batch !== "all") params.set("batch", batch);
      if (sort && sort !== "newest") params.set("sort", sort);
      router.push(`/admin/students?${params.toString()}`);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, batch, sort, router]);

  const batchOptions = ["7", "8", "9", "10", "11", "12"];

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <div className="relative flex-1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search by name, phone or parent..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 shadow-sm rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {/* Batch Filter */}
        <div className="w-full sm:w-44 relative">
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="w-full appearance-none pl-4 pr-10 py-3.5 bg-white border border-slate-200 shadow-sm rounded-xl text-slate-900 font-bold focus:border-indigo-500 transition-all outline-none cursor-pointer"
          >
            <option value="all">All Batches</option>
            {batchOptions.map((b) => (
              <option key={b} value={b}>Batch {b} ({b}-{parseInt(b) + 1})</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        {/* Sort Filter */}
        <div className="w-full sm:w-48 relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full appearance-none pl-4 pr-10 py-3.5 bg-white border border-slate-200 shadow-sm rounded-xl text-slate-900 font-bold focus:border-indigo-500 transition-all outline-none cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="name">Name (A-Z)</option>
            <option value="fees_high">Fees (High to Low)</option>
            <option value="fees_low">Fees (Low to High)</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
