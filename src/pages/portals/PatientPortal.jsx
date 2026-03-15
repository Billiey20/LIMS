import React from 'react';
import { Science, Verified, Download, History, MonitorHeart, ExitToApp } from '@mui/icons-material';

export default function PatientPortal() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 pb-20">
      {/* Header */}
      <header className="bg-primary text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Science fontSize="large" />
              <h1 className="text-xl font-bold font-display">Biopassion Patient Portal</h1>
            </div>
            <button className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium">
               <ExitToApp fontSize="small" />
               Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
         {/* Welcome Banner */}
         <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h2 className="text-2xl font-bold mb-1 border-l-4 border-primary pl-3">Hello, John Doe</h2>
               <p className="text-slate-500 pl-4">DOB: May 12, 1978 • Patient ID: PT-29401</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-400 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold">
               <Verified fontSize="small" />
               Identity Verified
            </div>
         </div>

         {/* Latest Results */}
         <section className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 px-1">
               <MonitorHeart className="text-red-500" />
               Latest Test Results
            </h3>
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-md">
               <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start">
                  <div>
                     <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-bold text-lg">Comprehensive Metabolic Panel (CMP)</h4>
                        <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase px-2 py-0.5 rounded">Finalized</span>
                     </div>
                     <p className="text-xs text-slate-500 flex items-center gap-1">
                        <History fontSize="inherit" />
                        Collected: March 10, 2026 @ 08:15 AM
                     </p>
                  </div>
                  <button className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                     <Download fontSize="small" /> Report PDF
                  </button>
               </div>
               <div className="p-5 bg-slate-50 dark:bg-slate-800/20">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                     <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <p className="text-xs text-slate-500 mb-1">Glucose</p>
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-200">85 <span className="text-xs font-normal text-slate-400">mg/dL</span></p>
                        <p className="text-[10px] text-emerald-600 font-semibold mt-1">Normal (70-99)</p>
                     </div>
                     <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-red-200 dark:border-red-900/50 shadow-sm">
                        <p className="text-xs text-slate-500 mb-1">Calcium</p>
                        <p className="font-bold text-lg text-red-600">10.8 <span className="text-xs font-normal text-red-400">mg/dL</span></p>
                        <p className="text-[10px] text-red-600 font-bold mt-1 uppercase">High (8.6-10.2)</p>
                     </div>
                     <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <p className="text-xs text-slate-500 mb-1">Sodium</p>
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-200">140 <span className="text-xs font-normal text-slate-400">mEq/L</span></p>
                        <p className="text-[10px] text-emerald-600 font-semibold mt-1">Normal (135-145)</p>
                     </div>
                     <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <p className="text-xs text-slate-500 mb-1">Potassium</p>
                        <p className="font-bold text-lg text-slate-800 dark:text-slate-200">4.2 <span className="text-xs font-normal text-slate-400">mEq/L</span></p>
                        <p className="text-[10px] text-emerald-600 font-semibold mt-1">Normal (3.5-5.2)</p>
                     </div>
                  </div>
                  <div className="mt-4 text-center">
                     <button className="text-sm font-semibold text-primary hover:underline">View All 14 Results →</button>
                  </div>
               </div>
            </div>
         </section>
      </main>
    </div>
  );
}
