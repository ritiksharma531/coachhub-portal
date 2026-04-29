"use client";

import { useActionState, useEffect, useState } from "react";
import { completeStudentRegistration } from "@/actions/student.actions";

export default function ProfileForm() {
  const [state, action, pending] = useActionState(completeStudentRegistration, null);
  const [photoPreview, setPhotoPreview] = useState(null);

  // If success, just reload to remove the lock barrier
  useEffect(() => {
    if (state?.success) {
      window.location.reload();
    }
  }, [state]);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 500 * 1024) {
        alert("Image size must be less than 500KB");
        e.target.value = null;
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => setPhotoPreview(e.target.result);
      reader.readAsDataURL(file);
    } else {
      setPhotoPreview(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-8 bg-white border border-slate-200 shadow-sm rounded-[2rem] p-6 sm:p-10">
      <div className="text-center mb-10">
         <div className="w-16 h-16 rounded-3xl bg-indigo-50 flex items-center justify-center text-indigo-600 mx-auto mb-5 border border-indigo-100 shadow-sm">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
         </div>
         <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">Admission Form</h1>
         <p className="text-slate-500 font-medium">Please fill in your details to complete your admission.</p>
      </div>

      <form action={action} className="space-y-8">
         {state?.error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 font-bold flex items-center justify-center gap-3">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
               {state.error}
            </div>
          )}

          {/* Photo Upload Section */}
          <div className="flex flex-col items-center justify-center space-y-4 pb-6 border-b border-slate-100">
            <div className="relative">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-md flex items-center justify-center">
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-400">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                  </svg>
                )}
              </div>
              <label htmlFor="photoUpload" className="absolute bottom-0 right-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-indigo-700 transition-colors border-2 border-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              </label>
              <input type="file" id="photoUpload" name="photo" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            </div>
            <p className="text-xs text-slate-500 font-medium">Upload Recent Color Photo (Max 500KB)</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Academic Information */}
            <div className="col-span-1 md:col-span-2 mt-2">
              <h3 className="text-lg font-black text-slate-900 border-l-4 border-indigo-600 pl-3">Academic Details</h3>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Class *</label>
              <select name="className" required className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none">
                <option value="">Select Class</option>
                <option value="11th">11th</option>
                <option value="12th">12th</option>
                <option value="Target">Target / Dropper</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Group</label>
              <select name="group" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none">
                <option value="">Select Group</option>
                <option value="PCM">PCM (Maths)</option>
                <option value="PCB">PCB (Biology)</option>
                <option value="PCMB">PCMB</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Student Type</label>
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700"><input type="radio" name="studentType" value="Fresher" defaultChecked className="w-5 h-5 accent-indigo-600" /> Fresher</label>
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700"><input type="radio" name="studentType" value="Dropper" className="w-5 h-5 accent-indigo-600" /> Dropper</label>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Medium of Education</label>
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700"><input type="radio" name="medium" value="English" defaultChecked className="w-5 h-5 accent-indigo-600" /> English</label>
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700"><input type="radio" name="medium" value="Hindi" className="w-5 h-5 accent-indigo-600" /> Hindi</label>
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-bold text-slate-700">School Name</label>
              <input name="school" type="text" maxLength="100" placeholder="Your current or previous school" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Marks obtained in 10th (%)</label>
              <input name="tenthPercentage" type="number" step="0.01" min="0" max="100" placeholder="e.g. 85.5" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Preferred Batch Time *</label>
              <select name="batchTime" required className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none">
                <option value="">Select Batch</option>
                <option value="7">7:00 AM - 8:00 AM</option>
                <option value="8">8:00 AM - 9:00 AM</option>
                <option value="9">9:00 AM - 10:00 AM</option>
                <option value="10">10:00 AM - 11:00 AM</option>
                <option value="11">11:00 AM - 12:00 PM</option>
                <option value="4">4:00 PM - 5:00 PM</option>
                <option value="5">5:00 PM - 6:00 PM</option>
                <option value="6">6:00 PM - 7:00 PM</option>
              </select>
            </div>

            <div className="space-y-3 md:col-span-2 pt-2">
              <label className="block text-sm font-bold text-slate-700 mb-2">Other Subjects (Tick all that apply)</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Mathematics', 'Physics', 'English', 'Biology'].map(sub => (
                  <label key={sub} className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700 bg-slate-50 border border-slate-200 p-3 rounded-xl hover:bg-slate-100 transition-colors">
                    <input type="checkbox" name="subjects" value={sub} className="w-4 h-4 accent-indigo-600 rounded" />
                    {sub}
                  </label>
                ))}
              </div>
            </div>

            {/* Personal Information */}
            <div className="col-span-1 md:col-span-2 mt-6">
              <h3 className="text-lg font-black text-slate-900 border-l-4 border-indigo-600 pl-3">Personal Details</h3>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Date of Birth</label>
              <input name="dob" type="date" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Category</label>
              <select name="category" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none">
                <option value="">Select Category</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC">OBC</option>
                <option value="General">General</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Religion (Optional)</label>
              <input name="religion" type="text" maxLength="50" placeholder="e.g. Hindu, Muslim, etc." className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Father's Name</label>
              <input name="fatherName" type="text" maxLength="100" placeholder="Full name of father" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Father's Occupation</label>
              <input name="fatherOccupation" type="text" maxLength="50" placeholder="e.g. Business, Service" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">Alternate Contact No.</label>
              <input name="altPhone" type="tel" maxLength="10" pattern="[0-9]{10}" title="Please enter a valid 10-digit mobile number" placeholder="Parent or alternate number" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-bold text-slate-700">Full Address</label>
              <textarea name="address" rows="3" maxLength="250" placeholder="Residential address" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold placeholder-slate-400 focus:bg-white focus:border-indigo-500 transition-all outline-none resize-none"></textarea>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
             <label className="flex items-start gap-3 cursor-pointer">
               <input type="checkbox" required className="mt-1 w-5 h-5 accent-indigo-600 rounded" />
               <span className="text-sm text-slate-600 font-medium leading-relaxed">
                  I hereby declare that all the information provided above is correct to the best of my knowledge. I agree to abide by the rules and regulations of Chem. Study Point.
               </span>
             </label>
          </div>

          <button type="submit" disabled={pending} className="w-full py-4 mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg rounded-xl shadow-[0_8px_30px_rgb(79,70,229,0.3)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.4)] transition-all disabled:opacity-70 disabled:active:scale-100 active:scale-[0.98] outline-none flex items-center justify-center gap-2">
            {pending ? (
               <>
                 <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                 Submitting...
               </>
            ) : "Submit Registration"}
          </button>
      </form>
    </div>
  );
}
