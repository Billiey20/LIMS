import React from 'react';
import { Assessment, PieChart, BarChart, FileDownload, PictureAsPdf, Article } from '@mui/icons-material';

export default function ReportDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Assessment className="text-primary" />
            Lab Reporting Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">Pre-configured operational, financial, and clinical statistical reports.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary cursor-pointer transition-colors group">
          <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BarChart />
          </div>
          <h3 className="font-bold text-lg mb-2">Turnaround Time (TAT)</h3>
          <p className="text-sm text-slate-500 mb-4">Analyze end-to-end processing times across departments and priorities.</p>
          <button className="text-sm font-bold text-primary flex items-center gap-1"><Article fontSize="small"/> Generate CSV</button>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary cursor-pointer transition-colors group">
          <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <PieChart />
          </div>
          <h3 className="font-bold text-lg mb-2">Test Volume Summary</h3>
          <p className="text-sm text-slate-500 mb-4">Aggregate count of tests performed by analyzer, department, or requester.</p>
          <button className="text-sm font-bold text-primary flex items-center gap-1"><PictureAsPdf fontSize="small"/> View PDF</button>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary cursor-pointer transition-colors group">
          <div className="w-12 h-12 rounded-lg bg-red-100 text-red-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Assessment />
          </div>
          <h3 className="font-bold text-lg mb-2">Critical Call Logs</h3>
          <p className="text-sm text-slate-500 mb-4">Audit log of all critical values reported, readbacks, and communication records.</p>
          <button className="text-sm font-bold text-primary flex items-center gap-1"><FileDownload fontSize="small"/> Export Data</button>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm mt-6">
         <h2 className="text-lg font-bold mb-4">Custom Report Builder</h2>
         <p className="text-sm text-slate-500 mb-6">Create customized queries combining multiple metrics and specific date ranges.</p>
         <button className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors">Launch Query Builder</button>
      </div>
    </div>
  );
}
