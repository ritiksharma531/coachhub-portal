import { getDashboardStats } from "@/actions/student.actions";
import Link from "next/link";
import { Suspense } from "react";

export default function AdminDashboardPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Overview</h1>
        <p className="text-slate-500 font-medium mt-1">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Stats Section */}
      <Suspense fallback={<div className="animate-pulse bg-slate-200 rounded-3xl h-32"></div>}>
        <DashboardStats />
      </Suspense>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/admin/students/add" className="bg-white border border-slate-200 shadow-sm p-6 rounded-3xl hover:border-indigo-300 hover:shadow-md transition-all text-center group">
             <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
             </div>
             <span className="font-bold text-slate-700">Add Student</span>
          </Link>
          <Link href="/admin/fees" className="bg-white border border-slate-200 shadow-sm p-6 rounded-3xl hover:border-emerald-300 hover:shadow-md transition-all text-center group">
             <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
             </div>
             <span className="font-bold text-slate-700">Collect Fees</span>
          </Link>
          <Link href="/admin/announcements" className="bg-white border border-slate-200 shadow-sm p-6 rounded-3xl hover:border-amber-300 hover:shadow-md transition-all text-center group">
             <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
             </div>
             <span className="font-bold text-slate-700">Post Notice</span>
          </Link>
          <Link href="/admin/students" className="bg-white border border-slate-200 shadow-sm p-6 rounded-3xl hover:border-slate-300 hover:shadow-md transition-all text-center group">
             <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
             </div>
             <span className="font-bold text-slate-700">All Students</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

async function DashboardStats() {
  const stats = await getDashboardStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-500/50 rounded-xl">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <span className="font-bold">Total Students</span>
        </div>
        <p className="text-4xl font-black">{stats.totalStudents}</p>
      </div>

      <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-emerald-500/50 rounded-xl">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <span className="font-bold">Fees Collected</span>
        </div>
        <p className="text-4xl font-black">₹{(stats.totalFeesCollected || 0).toLocaleString()}</p>
      </div>

      <div className="bg-amber-500 rounded-3xl p-6 text-white shadow-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-amber-400/50 rounded-xl">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <span className="font-bold">Pending Dues</span>
        </div>
        <p className="text-4xl font-black">₹{(stats.totalPending || 0).toLocaleString()}</p>
        <p className="text-sm font-medium mt-1 opacity-90">{stats.pendingCount} students unpaid</p>
      </div>
    </div>
  );
}
