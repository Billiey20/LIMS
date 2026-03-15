import React from 'react';
import { Fingerprint, Receipt, PlayArrow, Biotech } from '@mui/icons-material';

export default function PatientLogin() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex">
      {/* Visual Side */}
      <div className="hidden lg:flex flex-1 bg-primary text-white flex-col justify-center items-center p-12 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-900 opacity-90"></div>
         <div className="z-10 text-center max-w-lg">
            <Biotech sx={{ fontSize: 80 }} className="mb-6 opacity-80" />
            <h1 className="text-4xl font-display font-bold mb-4">Patient Results Portal</h1>
            <p className="text-blue-100 leading-relaxed font-light">Securely access your laboratory test results, view historical trends, and download official medical reports directly to your device.</p>
         </div>
      </div>

      {/* Login Side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-slate-900">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Access Records</h2>
            <p className="text-slate-500 mt-2">Enter your verification details to continue.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Accession / Request ID</label>
              <div className="relative">
                <Receipt className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
                <input 
                  type="text" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" 
                  placeholder="e.g. ACC-2023-991"
                  required
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1 pl-1">Found on your collection receipt or SMS notification.</p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Date of Birth</label>
              <div className="relative">
                <input 
                  type="date" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 px-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all text-slate-600 dark:text-slate-300" 
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Security PIN (Optional)</label>
              <div className="relative">
                <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
                <input 
                  type="password" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all tracking-widest" 
                  placeholder="••••"
                  maxLength={4}
                />
              </div>
            </div>

            <button className="w-full bg-slate-900 dark:bg-primary hover:bg-slate-800 dark:hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all flex justify-center items-center gap-2 mt-4">
              View Results
              <PlayArrow fontSize="small" />
            </button>
          </form>

          <div className="text-center pt-8">
             <a href="/login" className="text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">← Staff Login</a>
          </div>
        </div>
      </div>
    </div>
  );
}
