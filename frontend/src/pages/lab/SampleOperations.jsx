import React from 'react';
import { SyncAlt, Autorenew, CheckCircleOutline, Assessment } from '@mui/icons-material';

export default function SampleOperations() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <SyncAlt className="text-primary" />
            Detailed Sample & BD Operations
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage bulk aliquoting, external laboratory dispatch (send-outs), and internal routing.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
           <div className="flex items-center gap-3 mb-4 text-emerald-600">
              <CheckCircleOutline fontSize="large" />
              <h2 className="text-lg font-bold">Sample Receiving</h2>
           </div>
           <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Scan barcodes at central receiving to log reception times and verify required specimen conditions.</p>
           <button className="w-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold py-2 rounded-lg hover:bg-emerald-100 transition-colors">Launch Receiving Mode</button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
           <div className="flex items-center gap-3 mb-4 text-blue-600">
              <Autorenew fontSize="large" />
              <h2 className="text-lg font-bold">Aliquoting & Splitting</h2>
           </div>
           <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Generate secondary barcodes and split primary samples for parallel processing across departments.</p>
           <button className="w-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-bold py-2 rounded-lg hover:bg-blue-100 transition-colors">Start Aliquot Workflow</button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
           <div className="flex items-center gap-3 mb-4 text-indigo-600">
              <Assessment fontSize="large" />
              <h2 className="text-lg font-bold">Referral Log & Send-outs</h2>
           </div>
           <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Track samples shipped to partner laboratories and monitor expected turnaround times.</p>
           <button className="w-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 font-bold py-2 rounded-lg hover:bg-indigo-100 transition-colors">View Referral Log</button>
        </div>
      </div>
    </div>
  );
}
