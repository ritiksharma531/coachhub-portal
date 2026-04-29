"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/actions/auth.actions";
import { Sidebar, BottomNav } from "./StudentNav";

export default function StudentLayoutClient({ children, hasProfile }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar hasProfile={hasProfile} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between px-4 h-16 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-lg hover:bg-slate-100 text-slate-600"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 14v8" />
                <path d="M12 2A10 10 0 1 0 22 12" />
              </svg>
            </div>
            <h2 className="font-extrabold text-slate-900 tracking-tight">CoachHub</h2>
          </div>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="text-rose-600 text-sm font-bold bg-rose-50 px-3 py-1.5 rounded-md cursor-pointer">Sign out</button>
        </form>
      </header>

      {/* Main Content Area */}
      <main className="lg:pl-72 pb-[calc(env(safe-area-inset-bottom)+5rem)] lg:pb-0 z-10 w-full min-h-screen">
        <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 lg:mt-4">
          {children}
        </div>
      </main>

      <BottomNav hasProfile={hasProfile} />
    </div>
  );
}
