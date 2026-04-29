"use client";

import { useActionState } from "react";
import { addStudent } from "@/actions/student.actions";
import Link from "next/link";

export default function AddStudentPage() {
  const [state, action, pending] = useActionState(addStudent, null);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/students" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Add New Student</h1>
          <p className="text-slate-500 font-medium mt-1">Enroll a new student to the system.</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-10 mb-10">
        <form action={action} className="space-y-8">
          
          {state?.error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 font-bold flex items-center gap-3">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
               {state.error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Personal Details */}
            <div className="space-y-6">
              <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-2">Personal Details</h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Full Name *</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Phone Number *</label>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold outline-none transition-all"
                />
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Used for login</p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Guardian Name</label>
                <input
                  name="guardianName"
                  type="text"
                  placeholder="Parent or Guardian"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold outline-none transition-all"
                />
              </div>
            </div>

            {/* Academic Details */}
            <div className="space-y-6">
              <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-2">Academic & Fees</h3>
              
              <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">Class *</label>
                    <input
                      name="className"
                      type="text"
                      required
                      placeholder="e.g. 10th Science"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">Batch Time *</label>
                    <select
                      name="batchTime"
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all cursor-pointer"
                    >
                      <option value="">Select Batch</option>
                      <option value="7">7:00 AM (7-8)</option>
                      <option value="8">8:00 AM (8-9)</option>
                      <option value="9">9:00 AM (9-10)</option>
                      <option value="10">10:00 AM (10-11)</option>
                      <option value="11">11:00 AM (11-12)</option>
                      <option value="12">12:00 PM (12-1)</option>
                    </select>
                  </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">School/College Name</label>
                <input
                  name="school"
                  type="text"
                  placeholder="Current institution"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Monthly Fee (₹) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-400">₹</span>
                  <input
                    name="monthlyFee"
                    type="number"
                    required
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-black outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-6">
            <label className="block text-sm font-bold text-slate-700">Address</label>
            <textarea
              name="address"
              rows={2}
              placeholder="Full address"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium outline-none transition-all resize-none"
            ></textarea>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={pending}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-200 transition-all disabled:opacity-70 disabled:active:scale-100 active:scale-[0.98] outline-none flex items-center justify-center gap-2"
            >
              {pending ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Saving...
                </>
              ) : "Save Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
