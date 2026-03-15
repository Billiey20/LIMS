import React from 'react';
import { ArrowBack, People, Science, Timeline } from '@mui/icons-material';

export default function DepartmentOverview() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <a href="/departments" className="text-slate-400 hover:text-primary transition-colors flex items-center text-sm font-semibold"><ArrowBack fontSize="small" /> Back to Departments</a>
          </div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Clinical Chemistry
          </h1>
          <p className="text-slate-500 text-sm mt-1">Departmental performance, staffing, and active equipment status.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Stats */}
         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center"><Science /></div>
            <div>
               <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Test Volume (Today)</p>
               <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">1,492</p>
            </div>
         </div>
         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center"><Timeline /></div>
            <div>
               <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Avg. TAT</p>
               <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">42 mins</p>
            </div>
         </div>
         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center"><People /></div>
            <div>
               <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Staff on Duty</p>
               <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">8 / 24</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 border-b border-slate-200 dark:border-slate-800">
               <h3 className="font-bold text-slate-800 dark:text-slate-200">Analyzers in Department</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
               <div className="p-4 flex justify-between items-center bg-emerald-50/20 dark:bg-emerald-900/5">
                  <div>
                     <p className="font-bold">Atellica CH 930</p>
                     <p className="text-xs text-slate-500">Core Lab (Main)</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Online & Processing</span>
               </div>
               <div className="p-4 flex justify-between items-center">
                  <div>
                     <p className="font-bold">Roche Cobas e601</p>
                     <p className="text-xs text-slate-500">Immunochemistry</p>
                  </div>
                  <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Standby</span>
               </div>
               <div className="p-4 flex justify-between items-center">
                  <div>
                     <p className="font-bold">Beckman AU480</p>
                     <p className="text-xs text-slate-500">Backup Unit</p>
                  </div>
                  <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Powered Off</span>
               </div>
            </div>
         </div>

         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 border-b border-slate-200 dark:border-slate-800">
               <h3 className="font-bold text-slate-800 dark:text-slate-200">Section Leads</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 p-4 space-y-4">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-lg text-slate-500">DK</div>
                  <div>
                     <p className="font-bold text-slate-800 dark:text-slate-200">Dr. David Kim</p>
                     <p className="text-xs text-slate-500">Chief Pathologist, Chemistry</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-lg text-slate-500">MP</div>
                  <div>
                     <p className="font-bold text-slate-800 dark:text-slate-200">Maria Perez</p>
                     <p className="text-xs text-slate-500">Lead Technician</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
