import { getSession } from "@/lib/session";
import { getStudentById } from "@/actions/student.actions";
import { getStudentFeeHistory } from "@/actions/payment.actions";
import { getAnnouncements } from "@/actions/announcement.actions";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import Link from "next/link";
import ProfileForm from "./ProfileForm";

export default async function StudentDashboard() {
  const session = await getSession();
  await connectDB();
  const student = await Student.findOne({ userId: session.userId }).lean();
  
  if (!student) {
     return (
        <div className="pe-4 lg:pe-0">
           <ProfileForm />
        </div>
     );
  }

  const payments = await getStudentFeeHistory();
  const announcements = await getAnnouncements();

  const studentData = JSON.parse(JSON.stringify(student));

  return (
    <div>
      {/* Welcome */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Hi, {session?.name || "Student"} 👋
        </h1>
        <p className="text-slate-500 font-medium mt-1">Welcome to your dashboard</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 mb-8 animate-fade-in-up leading-relaxed">
        <div className="flex items-center gap-5 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 text-2xl font-bold uppercase shadow-sm mt-1">
            {studentData.name?.charAt(0)}
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-xl">{studentData.name}</h2>
            <p className="text-slate-500 font-medium mt-0.5">
              {studentData.className && `${studentData.className}`}
              {studentData.batchTime && ` • ${studentData.batchTime}`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
            <p className="text-xl font-bold text-slate-900">₹{(studentData.monthlyFee || 0).toLocaleString()}</p>
            <p className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">Monthly Fee</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
            <p className="text-xl font-bold text-emerald-700">₹{(studentData.totalPaid || 0).toLocaleString()}</p>
            <p className="text-xs font-semibold text-emerald-600/80 mt-1 uppercase tracking-wider">Total Paid</p>
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Recent Payments</h3>
          <Link href="/student/fees" className="text-indigo-600 text-sm font-bold hover:underline">View All</Link>
        </div>

        {payments.length === 0 ? (
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-8 text-center text-slate-500 font-medium">
            No payments recorded yet
          </div>
        ) : (
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <div className="divide-y divide-slate-100">
              {payments.slice(0, 3).map((payment) => (
                <div key={payment._id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div>
                    <p className="font-bold text-slate-900">₹{payment.amount.toLocaleString()}</p>
                    <p className="text-sm font-medium text-slate-500 mt-0.5">{payment.forMonth}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-bold">Paid</span>
                    <p className="text-sm font-medium text-slate-400 mt-1.5">{new Date(payment.paidAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Latest Notices */}
      {announcements.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Latest Notices</h3>
            <Link href="/student/announcements" className="text-indigo-600 text-sm font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {announcements.slice(0, 2).map((notice) => (
              <div key={notice._id} className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-slate-900 text-base">{notice.title}</h4>
                <p className="text-slate-600 text-sm mt-2 line-clamp-2 leading-relaxed">{notice.message}</p>
                <p className="text-sm font-medium text-slate-400 mt-3 inline-flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {new Date(notice.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
