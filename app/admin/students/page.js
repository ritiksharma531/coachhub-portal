import { getStudents } from "@/actions/student.actions";
import Link from "next/link";
import StudentSearch from "./StudentSearch";

export default async function StudentsPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.q || "";
  const batch = params?.batch || "";
  const sort = params?.sort || "newest";
  const students = await getStudents(query, "all", batch, sort);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Students</h1>
          <p className="text-slate-500 font-medium mt-2">Manage student enrollments and details.</p>
        </div>
        <Link
          href="/admin/students/add"
          className="flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm shadow-indigo-200 transition-all active:scale-[0.98] outline-none"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Student
        </Link>
      </div>

      <div className="mb-8">
        <StudentSearch initialQuery={query} initialBatch={batch} initialSort={sort} />
      </div>

      {students.length === 0 ? (
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-16 text-center text-slate-500 font-medium tracking-wide">
          <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-4">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
               <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
             </svg>
          </div>
          <p className="text-lg font-bold text-slate-900 mb-1">No students found</p>
          <p>Try searching for a different name or add a new student.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 shadow-sm rounded-3xl overflow-hidden">
          {/* Table Header (Desktop) */}
          <div className="hidden sm:grid grid-cols-12 gap-4 p-5 bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <div className="col-span-5 md:col-span-4">Student Details</div>
            <div className="col-span-3 md:col-span-3">Class & Batch</div>
            <div className="col-span-4 md:col-span-4">Contact</div>
            <div className="hidden md:block col-span-1 text-right">Fee</div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {students.map((student) => (
              <Link key={student._id} href={`/admin/students/${student._id}`} className="block hover:bg-slate-50 transition-colors">
                <div className="p-4 sm:p-5 flex flex-col sm:grid sm:grid-cols-12 sm:gap-4 sm:items-center gap-3">
                  <div className="col-span-12 sm:col-span-5 md:col-span-4 flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-base sm:text-lg flex-shrink-0 border border-indigo-100 shadow-sm">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-slate-900 text-base sm:text-lg truncate group-hover:text-indigo-600 transition-colors">{student.name}</p>
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate mt-0.5 uppercase tracking-wider">Joined {new Date(student.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between sm:contents">
                    <div className="col-span-6 sm:col-span-3 flex flex-col gap-0.5 text-sm">
                       <span className="font-bold text-slate-700 text-sm truncate">{student.className}</span>
                       <span className="text-slate-500 font-medium truncate bg-slate-100 w-fit px-2 py-0.5 rounded-md text-[10px] sm:text-[11px]">Batch {student.batchTime}</span>
                    </div>

                    <div className="col-span-6 sm:col-span-4 flex flex-col sm:items-start items-end gap-0.5 text-sm sm:border-l sm:border-slate-100 sm:pl-4">
                       <span className="font-semibold text-slate-700 text-sm truncate">{student.phone}</span>
                       {student.fatherName && <span className="text-slate-500 font-medium truncate text-xs">P: {student.fatherName}</span>}
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-1 md:text-right border-t border-slate-100 sm:border-t-0 pt-2 sm:pt-0 flex justify-between sm:block items-center">
                     <span className="text-[11px] sm:text-xs font-bold text-slate-400 md:hidden uppercase mr-2">Monthly Fee:</span>
                     <span className="font-black text-slate-900 text-base sm:text-lg">₹{student.monthlyFee}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
