import { getFeeOverview } from "@/actions/payment.actions";
import FeeActions from "./FeeActions";
import FeeTableClient from "./FeeTableClient";

export default async function FeesPage() {
  const now = new Date();
  const currentMonth = now.toLocaleString("default", { month: "long", year: "numeric" });
  const overview = await getFeeOverview(currentMonth);

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Fee Management</h1>
          <p className="text-slate-500 font-medium mt-1">{currentMonth}</p>
        </div>
        <FeeActions currentMonth={currentMonth} />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 text-center">
          <p className="text-3xl font-black text-emerald-600">₹{(overview?.totalCollected || 0).toLocaleString()}</p>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-2">Collected</p>
        </div>
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 text-center">
          <p className="text-3xl font-black text-red-600">₹{((overview?.totalExpected || 0) - (overview?.totalCollected || 0)).toLocaleString()}</p>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-2">Pending</p>
        </div>
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 text-center">
          <p className="text-3xl font-black text-slate-900">{overview?.paidCount || 0}<span className="text-xl text-slate-400">/{(overview?.paidCount || 0) + (overview?.pendingCount || 0)}</span></p>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-2">Paid Students</p>
        </div>
      </div>

      {/* Fee Table with Search and Sort */}
      <FeeTableClient 
        initialOverview={overview?.overview || []} 
        currentMonth={currentMonth} 
      />
    </div>
  );
}
