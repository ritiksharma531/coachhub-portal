import { getAnnouncements } from "@/actions/announcement.actions";
import { getSession } from "@/lib/session";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import { redirect } from "next/navigation";

export default async function StudentAnnouncementsPage() {
  const session = await getSession();
  await connectDB();
  const student = await Student.findOne({ userId: session?.userId });
  if (!student) {
    redirect("/student");
  }

  const announcements = await getAnnouncements();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Notices</h1>
        <p className="text-slate-500 font-medium mt-1">Updates from your coaching center</p>
      </div>

      {announcements.length === 0 ? (
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-5 shadow-sm">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
          <p className="text-slate-900 font-bold text-lg">No notices yet</p>
          <p className="text-slate-500 mt-1">Notices from admin will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((notice, index) => (
            <div key={notice._id} className={`bg-white border border-slate-200 shadow-sm rounded-3xl p-6 hover:shadow-md transition-shadow relative overflow-hidden group animate-fade-in-up stagger-${Math.min(index + 1, 4)}`}>
              <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0 mt-0.5 border border-indigo-100">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-lg">{notice.title}</h3>
                  <p className="text-slate-600 font-medium text-sm mt-1.5 whitespace-pre-wrap leading-relaxed">{notice.message}</p>
                  <p className="text-sm font-semibold text-slate-400 mt-4 inline-flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {new Date(notice.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
