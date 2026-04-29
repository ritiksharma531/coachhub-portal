"use client";

import { useActionState } from "react";
import { signupAction } from "@/actions/auth.actions";
import Link from "next/link";

export default function SignupPage() {
  const [state, action, pending] = useActionState(signupAction, null);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      
      {/* Visual Identity Side (Desktop Only) */}
      <div className="hidden lg:flex flex-col flex-1 bg-emerald-600 p-12 relative overflow-hidden text-emerald-50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 14v8" />
                  <path d="M12 2A10 10 0 1 0 22 12" />
                </svg>
             </div>
             <span className="text-2xl font-extrabold text-white tracking-tight">CoachHub Student</span>
          </div>

          <div className="mt-32">
            <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">Begin your <br/>learning journey<br/>today.</h1>
            <p className="text-emerald-100 text-lg max-w-md leading-relaxed">Join the platform to access your personal dashboard, track your payments, and stay updated with live announcements from your coach.</p>
          </div>
        </div>

        {/* Abstract shapes for decoration */}
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-20 right-10 w-64 h-64 bg-emerald-700 rounded-full blur-3xl opacity-50"></div>
      </div>

      {/* Signup Interface */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 z-10 w-full min-h-screen lg:min-h-0 bg-white">
        <div className="w-full max-w-md">
          
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-emerald-200">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 14v8" />
                    <path d="M12 2A10 10 0 1 0 22 12" />
                  </svg>
               </div>
               <span className="text-2xl font-extrabold text-slate-900 tracking-tight">CoachHub</span>
            </div>
          </div>

          <div className="text-center lg:text-left mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Create Account</h2>
            <p className="text-slate-500 font-medium text-lg">Enter your details to register as a student.</p>
          </div>

          <form action={action} className="space-y-5">
            {state?.error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold text-center flex items-center justify-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {state.error}
              </div>
            )}

            <div className="space-y-2 relative">
              <label htmlFor="name" className="block text-sm font-bold text-slate-700">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. John Doe"
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 transition-all font-bold outline-none shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2 relative">
              <label htmlFor="phone" className="block text-sm font-bold text-slate-700">Phone Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  maxLength="10"
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit mobile number"
                  placeholder="Enter your phone number"
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 transition-all font-bold outline-none shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2 relative">
              <label htmlFor="password" className="block text-sm font-bold text-slate-700">Create Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Set a secure password"
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 transition-all font-bold outline-none shadow-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={pending}
              className="w-full py-4 mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md shadow-emerald-200 transition-all active:scale-[0.98] outline-none disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-2"
            >
              {pending ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Registering...
                </>
              ) : (
                 "Sign Up"
              )}
            </button>
          </form>

          <p className="text-center lg:text-left text-slate-500 font-semibold text-sm mt-8">
            Already have an account? <Link href="/login" className="text-emerald-600 hover:underline inline-block">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
