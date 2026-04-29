"use client";

import { useActionState, useState, useMemo, useEffect } from "react";
import { recordPayment } from "@/actions/payment.actions";

export default function FeeTableClient({ initialOverview, currentMonth }) {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  const [payState, payAction, payPending] = useActionState(recordPayment, { success: false, error: null });

  // Close modal on success
  useEffect(() => {
    if (payState?.success) {
      const timer = setTimeout(() => {
        setShowModal(false);
        if (!payPending) setSelectedStudent(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [payState?.success, payPending]);

  // Search and Sort Logic
  const filteredAndSortedStudents = useMemo(() => {
    let result = [...initialOverview];

    // Search filter
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name?.toLowerCase().includes(lowerSearch) ||
          s.phone?.includes(search) ||
          s.className?.toLowerCase().includes(lowerSearch)
      );
    }

    // Sort
    result.sort((a, b) => {
      let aValue, bValue;

      if (sortConfig.key === "name") {
        aValue = (a.name || "").toLowerCase();
        bValue = (b.name || "").toLowerCase();
      } else if (sortConfig.key === "fees") {
        // Sort by Due Amount
        aValue = a.monthlyFee - a.paidAmount;
        bValue = b.monthlyFee - b.paidAmount;
      } else {
        aValue = a[sortConfig.key];
        bValue = b[sortConfig.key];
      }

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [initialOverview, search, sortConfig]);

  const handleRecordClick = (student) => {
    setSelectedStudent(student);
    setShowModal(true);
  };

  const toggleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <div className="mt-8">
      {/* Filters and Sorting */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="relative flex-1 group w-full">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search student name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 shadow-sm rounded-2xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium outline-none"
          />
        </div>
        
        <div className="flex gap-2 w-full lg:w-auto">
          <button
            onClick={() => toggleSort("name")}
            className={`flex-1 lg:flex-none px-4 py-3.5 rounded-2xl font-bold transition-all border flex items-center justify-center gap-2 text-sm ${
              sortConfig.key === "name" 
                ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm shadow-indigo-100" 
                : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            A-Z {sortConfig.key === "name" && (sortConfig.direction === "asc" ? "↑" : "↓")}
          </button>
          <button
            onClick={() => toggleSort("fees")}
            className={`flex-1 lg:flex-none px-4 py-3.5 rounded-2xl font-bold transition-all border flex items-center justify-center gap-2 text-sm ${
              sortConfig.key === "fees" 
                ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm shadow-indigo-100" 
                : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            By Due Fees {sortConfig.key === "fees" && (sortConfig.direction === "asc" ? "↑" : "↓")}
          </button>
        </div>
      </div>

      {/* Student List */}
      {filteredAndSortedStudents.length === 0 ? (
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-12 text-center text-slate-500 font-medium">
          No students found matching your search
        </div>
      ) : (
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
          <div className="divide-y divide-slate-100">
            {filteredAndSortedStudents.map((item) => (
              <div key={item._id} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border ${
                    item.isPaid ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-red-50 text-red-700 border-red-100"
                  }`}>
                    {item.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg flex items-center gap-2">
                       {item.name}
                       {!item.isPaid && (
                         <button 
                           onClick={() => handleRecordClick(item)}
                           className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-1 rounded-md font-bold transition-all active:scale-95"
                         >
                           Record
                         </button>
                       )}
                    </p>
                    <p className="text-sm font-medium text-slate-500 mt-0.5">{item.className} • {item.batchTime}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-black text-lg ${item.isPaid ? "text-emerald-600" : "text-red-600"}`}>
                    ₹{item.paidAmount.toLocaleString()}{item.monthlyFee > 0 ? <span className="text-sm text-slate-400 font-semibold ml-1">/ ₹{item.monthlyFee.toLocaleString()}</span> : ""}
                  </p>
                  <span className={`inline-block mt-1 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${item.isPaid ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                    {item.isPaid ? "✓ Paid" : "Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 w-full max-w-md animate-fade-in-up shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Record Payment</h3>
                <p className="text-slate-500 font-bold text-sm">For {selectedStudent?.name}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer hover:bg-slate-200 transition-colors text-slate-500">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form action={payAction} className="space-y-5" onSubmit={() => {
                // We'll trust revalidatePath to update the UI via initialOverview refresh
                // But for a better UX, we could close the modal on success
            }}>
              <input type="hidden" name="studentId" value={selectedStudent?._id} />
              
              {payState?.error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">{payState.error}</div>
              )}
              {payState?.success && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium">{payState.success}</div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Amount (₹) *</label>
                <input 
                  name="amount" 
                  type="number" 
                  required 
                  defaultValue={selectedStudent?.monthlyFee - selectedStudent?.paidAmount}
                  max={selectedStudent?.monthlyFee - selectedStudent?.paidAmount}
                  placeholder="Enter amount" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium outline-none" 
                />
                <p className="text-xs text-slate-400 font-medium">Due: ₹{selectedStudent?.monthlyFee - selectedStudent?.paidAmount}</p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">For Month *</label>
                <input name="forMonth" type="text" required defaultValue={currentMonth} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium outline-none" />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Payment Mode</label>
                <select name="paymentMode" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 cursor-pointer font-medium outline-none">
                  <option value="Cash">Cash</option>
                  <option value="Online">Online</option>
                  <option value="UPI">UPI</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Notes <span className="text-slate-400 font-normal">(Optional)</span></label>
                <input name="notes" type="text" placeholder="Any note" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium outline-none" />
              </div>

              <button
                type="submit"
                disabled={payPending}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm shadow-indigo-200 transition-all disabled:opacity-70 cursor-pointer active:scale-[0.98] outline-none mt-4"
              >
                {payPending ? "Recording..." : "Record Payment"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
