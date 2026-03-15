import React from 'react';
import { LocalHospital, Search, Science, AssignmentTurnedIn, Warning, ChatBubbleOutline } from '@mui/icons-material';

export default function PhysicianPortal() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                <LocalHospital />
              </div>
              <div>
                <h1 className="text-lg font-bold leading-none text-indigo-900 dark:text-indigo-400">Physician Extranet</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Dr. Alan Grant • Cardiology</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
                <input 
                  type="text" 
                  placeholder="Find Patient or Accession..." 
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
         {/* Critical Alerts Banner */}
         <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl p-4 flex items-start gap-4 shadow-sm">
            <Warning className="text-red-500 mt-0.5" />
            <div className="flex-1">
               <h3 className="font-bold text-red-800 dark:text-red-400">Critical Lab Values Reported</h3>
               <p className="text-sm text-red-700 dark:text-red-300 mt-1">Patient <strong>Sarah Smith (PT-29388)</strong> has critical high Cardiac Troponin I (1,245.0 ng/L). Result authorized by Lab Director at 10:55 AM.</p>
            </div>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition-colors shadow-sm">Acknowledge</button>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Action Menu */}
            <div className="lg:col-span-1 space-y-4">
               <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-2">
                  <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group">
                     <div className="flex items-center gap-3">
                        <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform"><Science fontSize="small"/></div>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Order New Test</span>
                     </div>
                  </button>
                  <button className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800 transition-colors text-left border-l-2 border-indigo-500">
                     <div className="flex items-center gap-3">
                        <div className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 p-2 rounded-lg"><AssignmentTurnedIn fontSize="small"/></div>
                        <span className="font-semibold text-indigo-700 dark:text-indigo-400">Inbox: Results</span>
                     </div>
                     <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">3 New</span>
                  </button>
                  <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group">
                     <div className="flex items-center gap-3">
                        <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 p-2 rounded-lg group-hover:scale-110 transition-transform"><ChatBubbleOutline fontSize="small"/></div>
                        <span className="font-semibold text-slate-600 dark:text-slate-400">Consult Pathologist</span>
                     </div>
                  </button>
               </div>
            </div>

            {/* Results Inbox */}
            <div className="lg:col-span-2">
               <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                     <h3 className="font-bold text-slate-700 dark:text-slate-300">Recent Results (My Patients)</h3>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                     <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border-l-4 border-l-red-500">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-slate-900 dark:text-white text-lg">Sarah Smith</h4>
                           <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Today, 11:05 AM</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Cardiac Troponin I</p>
                        <p className="text-xs text-red-600 font-bold uppercase tracking-wider bg-red-100 w-max px-2 py-0.5 rounded">Abnormalities Detected</p>
                     </div>

                     <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border-l-4 border-l-transparent">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-slate-900 dark:text-white text-lg">John Doe</h4>
                           <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Today, 10:45 AM</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Comprehensive Metabolic Panel</p>
                        <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider bg-emerald-100 w-max px-2 py-0.5 rounded">In Range</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </main>
    </div>
  );
}
