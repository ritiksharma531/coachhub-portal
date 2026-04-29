import Link from "next/link";
import { getStudentById } from "@/actions/student.actions";
import { getPayments } from "@/actions/payment.actions";
import { notFound } from "next/navigation";
import StudentActions from "./StudentActions";

export default async function StudentDetailPage({ params }) {
  const { id } = await params;
  const student = await getStudentById(id);

  if (!student) {
    notFound();
  }

  const payments = await getPayments(student._id);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/students" className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors group">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 group-hover:text-slate-900 transition-colors">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Student Details</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column: Profile */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6">
            <div className="flex flex-col items-center text-center pb-6 border-b border-slate-100">
              <div className="w-24 h-24 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 text-4xl font-black mb-4 shadow-sm">
                {student.name?.charAt(0)?.toUpperCase()}
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{student.name}</h2>
              <p className="text-slate-500 font-medium mt-1 mb-3">{student.phone}</p>
              <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                student.status === "active"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {student.status === "active" ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex flex-col gap-4 mt-6">
              {student.fatherName && (
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Father&apos;s Name</p>
                  <p className="text-base font-semibold text-slate-900">{student.fatherName}</p>
                </div>
              )}
              {student.className && (
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Class</p>
                  <p className="text-base font-semibold text-slate-900">{student.className}</p>
                </div>
              )}
              {student.batchTime && (
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Batch Time</p>
                  <p className="text-base font-semibold text-slate-900">{student.batchTime}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-500 mb-1">Monthly Fee</p>
                  <p className="text-lg font-bold text-slate-900">₹{(student.monthlyFee || 0).toLocaleString()}</p>
                </div>
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  <p className="text-xs font-bold text-emerald-600 mb-1">Total Paid</p>
                  <p className="text-lg font-bold text-emerald-700">₹{(student.totalPaid || 0).toLocaleString()}</p>
                </div>
              </div>
              {student.address && (
                <div className="pt-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Address</p>
                  <p className="text-base font-medium text-slate-700">{student.address}</p>
                </div>
              )}
            </div>
          </div>
          <StudentActions studentId={student._id} studentName={student.name} />
        </div>

        {/* Right Column: Payment History */}
        <div className="w-full lg:w-2/3">
          <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 h-full">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Payment History</h3>
            
            {payments.length === 0 ? (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-12 text-center h-[calc(100%-80px)] flex items-center justify-center">
                <div className="text-slate-500 font-semibold">No payments recorded yet</div>
              </div>
            ) : (
              <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {payments.map((payment) => (
                    <div key={payment._id} className="p-5 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-slate-900 text-lg flex items-center gap-2">
                            ₹{payment.amount.toLocaleString()}
                            <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-bold uppercase tracking-wide">Paid</span>
                          </p>
                          <p className="font-medium text-slate-500 mt-1">{payment.forMonth} • {payment.paymentMode}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-slate-400">
                            {new Date(payment.paidAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
                          </p>
                        </div>
                      </div>
                      {payment.notes && (
                        <p className="text-sm font-medium text-slate-500 mt-3 pt-3 border-t border-slate-100">{payment.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
