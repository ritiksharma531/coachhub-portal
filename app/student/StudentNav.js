"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/actions/auth.actions";

export const navItems = [
  {
    label: "Dashboard",
    href: "/student",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: "My Fees",
    href: "/student/fees",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    label: "Notices",
    href: "/student/announcements",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    label: "Study Material",
    href: "/student/materials",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
];

export function Sidebar({ hasProfile, isOpen, onClose }) {
  const pathname = usePathname();

  const visibleItems = hasProfile ? navItems : navItems.filter((i) => i.href === "/student");

  return (
    <>
      {/* Sidebar Overlay (Mobile Only) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-[70] w-72 bg-white border-r border-slate-200 transition-transform duration-300 lg:translate-x-0
        ${isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="flex flex-col h-full">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-sm">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 14v8" />
                    <path d="M12 2A10 10 0 1 0 22 12" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-900 text-xl tracking-tight">CoachHub</h2>
                  <p className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Student Portal</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <nav className="space-y-1.5 flex-1">
              {visibleItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700 shadow-sm shadow-emerald-100/50"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <div className={isActive ? "text-emerald-600" : "text-slate-400"}>
                      {item.icon}
                    </div>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-6 border-t border-slate-100">
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-all w-full cursor-pointer"
              >
                <div className="text-rose-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </div>
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
    </>
  );
}

export function BottomNav({ hasProfile }) {
  const pathname = usePathname();
  
  const visibleItems = hasProfile ? navItems : navItems.filter((i) => i.href === "/student");

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center px-1 py-1 z-50 pb-[calc(env(safe-area-inset-bottom)+0.25rem)]">
      {visibleItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1.5 p-2 px-4 rounded-2xl text-[10px] sm:text-xs font-bold transition-all ${
              isActive
                ? "text-emerald-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <div className={`${isActive ? "bg-emerald-50 text-emerald-600" : "text-slate-400"} p-1.5 rounded-xl`}>
              {item.icon}
            </div>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
