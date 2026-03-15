import React from 'react';
import { Timeline, CheckCircle, HourglassEmpty, ErrorOutline, FactCheck, AccessTime } from '@mui/icons-material';

export default function WorkflowDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Timeline className="text-primary" />
            Master Workflow Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">Real-time status tracking of all samples through the laboratory processing pipeline.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Pipeline Stages */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-2">
            <AccessTime className="text-slate-500" fontSize="small" />
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Requested</p>
          <p className="text-xl font-bold mt-1">45</p>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-blue-200 dark:border-blue-900/50 shadow-sm flex flex-col items-center justify-center text-center bg-blue-50/20 dark:bg-blue-900/10">
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-2">
            <HourglassEmpty className="text-blue-500" fontSize="small" />
          </div>
          <p className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">Collecting</p>
          <p className="text-xl font-bold mt-1">12</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 shadow-sm flex flex-col items-center justify-center text-center bg-amber-50/20 dark:bg-amber-900/10">
          <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center mb-2">
            <FactCheck className="text-amber-500" fontSize="small" />
          </div>
          <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">Processing</p>
          <p className="text-xl font-bold mt-1">28</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-purple-200 dark:border-purple-900/50 shadow-sm flex flex-col items-center justify-center text-center bg-purple-50/20 dark:bg-purple-900/10">
          <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center mb-2">
            <ErrorOutline className="text-purple-500" fontSize="small" />
          </div>
          <p className="text-xs font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider">Needs Review</p>
          <p className="text-xl font-bold mt-1">5</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/50 shadow-sm flex flex-col items-center justify-center text-center bg-emerald-50/20 dark:bg-emerald-900/10">
          <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-2">
            <CheckCircle className="text-emerald-500" fontSize="small" />
          </div>
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Authorized</p>
          <p className="text-xl font-bold mt-1">102</p>
        </div>
      </div>

      {/* Grid of bottlenecks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
           <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">Wait Time Alerts (Over 45 mins)</h3>
           </div>
           <div className="p-4 space-y-3">
              <div className="p-3 border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-900/10 rounded-lg flex items-start gap-3">
                 <HourglassEmpty className="text-red-500 mt-0.5" fontSize="small" />
                 <div>
                    <h4 className="text-sm font-bold text-red-800 dark:text-red-400">Phlebotomy Queue 3</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">5 patients waiting &gt; 45 minutes.</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
           <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">Analyzer Status</h3>
           </div>
           <div className="p-4 space-y-3">
              <div className="flex justify-between items-center text-sm p-2 border-b border-slate-100 dark:border-slate-800">
                 <span className="font-semibold text-slate-700 dark:text-slate-300">Atellica CH 930</span>
                 <span className="text-emerald-600 font-bold bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded text-xs uppercase">Online</span>
              </div>
              <div className="flex justify-between items-center text-sm p-2 border-b border-slate-100 dark:border-slate-800">
                 <span className="font-semibold text-slate-700 dark:text-slate-300">Cobas e601</span>
                 <span className="text-emerald-600 font-bold bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded text-xs uppercase">Online</span>
              </div>
              <div className="flex justify-between items-center text-sm p-2">
                 <span className="font-semibold text-slate-700 dark:text-slate-300">Sysmex XN-1000</span>
                 <span className="text-amber-600 font-bold bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 rounded text-xs uppercase">Calibrating</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
