import { getStudentFeeHistory } from "@/actions/payment.actions";
import { getSession } from "@/lib/session";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import { redirect } from "next/navigation";

export default async function StudentFeesPage() {
  const session = await getSession();
  await connectDB();
  const student = await Student.findOne({ userId: session?.userId });
  if (!student) {
    redirect("/student");
  }

  const payments = await getStudentFeeHistory();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Fees</h1>
        <p className="text-slate-500 font-medium mt-1">Your complete payment history</p>
      </div>

      {payments.length === 0 ? (
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-5 shadow-sm">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <p className="text-slate-900 font-bold text-lg">No payments yet</p>
          <p className="text-slate-500 mt-1">Your payment history will appear here</p>
        </div>
      ) : (
        <div>
          {/* Summary */}
          <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Total Paid</p>
              <p className="text-4xl font-black text-emerald-600">
                ₹{payments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
              </p>
            </div>
            <div className="px-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl w-full sm:w-auto">
              <p className="text-slate-900 font-bold">{payments.length} <span className="text-slate-500 font-medium">payment{payments.length !== 1 ? "s" : ""} recorded</span></p>
            </div>
          </div>

          {/* Payment List */}
          <div className="bg-white border border-slate-200 shadow-sm rounded-3xl overflow-hidden">
            <div className="divide-y divide-slate-100">
              {payments.map((payment) => (
                <div key={payment._id} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-xl">₹{payment.amount.toLocaleString()}</p>
                        <p className="text-sm font-bold text-slate-500 mt-0.5">{payment.forMonth}</p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="inline-block text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider">Paid</span>
                      <p className="text-sm font-semibold text-slate-400 mt-2 flex items-center  gap-1.5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {new Date(payment.paidAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <div className="ml-0 sm:ml-15 mt-3 flex items-center gap-4 text-sm font-medium">
                    <span className="inline-flex gap-1.5 items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-slate-600">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                      {payment.paymentMode}
                    </span>
                    {payment.receiptNumber && <span className="inline-flex gap-1.5 items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-slate-600">Invoice #{payment.receiptNumber}</span>}
                  </div>
                  {payment.notes && <p className="ml-0 sm:ml-15 mt-3 text-sm font-medium text-slate-500 italic border-l-2 border-slate-200 pl-3">"{payment.notes}"</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
