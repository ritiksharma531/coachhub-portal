import { getMaterials } from "@/actions/material.actions";

export default async function StudentMaterialsPage() {
  const result = await getMaterials();
  const materials = result.success ? result.data : [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Study Material</h1>
        <p className="text-slate-500 font-medium">Access your classroom notes, assignments, and resources.</p>
      </div>

      {materials.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 border-dashed p-20 text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="text-slate-300" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <circle cx="12" cy="14" r="3" />
              <path d="M12 17v4" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800">No materials available yet</h3>
          <p className="text-slate-500 mt-2 max-w-sm mx-auto">Your teacher hasn't uploaded any study materials. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((item) => (
            <MaterialCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

function MaterialCard({ item }) {
  return (
    <div className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="p-6 flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm border ${getFileStyles(item.fileType)}`}>
            <FileIcon type={item.fileType} />
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase tracking-widest">
            {item.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-slate-500 text-sm line-clamp-2 mb-4 font-medium leading-relaxed">
            {item.description}
          </p>
        )}
        
        <div className="flex items-center gap-2 mt-auto">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
            Uploaded {new Date(item.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3">
        <a
          href={item.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-white border border-slate-200 hover:border-indigo-400 text-slate-700 hover:text-indigo-600 font-bold py-2.5 rounded-xl text-center text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Preview
        </a>
        <a
          href={item.fileUrl}
          download={item.fileName}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-center text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-indigo-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2 2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download
        </a>
      </div>
    </div>
  );
}

function getFileStyles(type) {
  if (type === "application/pdf") return "bg-rose-50 border-rose-100 text-rose-600";
  if (type.startsWith("image/")) return "bg-emerald-50 border-emerald-100 text-emerald-600";
  return "bg-indigo-50 border-indigo-100 text-indigo-600";
}

function FileIcon({ type }) {
  if (type === "application/pdf") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M9 15h.01M12 15h.01M15 15h.01" />
      </svg>
    );
  }
  if (type.startsWith("image/")) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="13 2 13 9 20 9" />
    </svg>
  );
}
