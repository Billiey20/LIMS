import React from 'react';
import { Assessment, Download, FileDownload, Domain, FactCheck, HealthAndSafety, AutoGraph } from '@mui/icons-material';

export default function MOHReports() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <HealthAndSafety className="text-emerald-600" />
            Ministry of Health Reports
          </h1>
          <p className="text-slate-500 text-sm mt-1">Generate compliance reports, epidemiological summaries, and mandated data exports.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Report Types Sidebar */}
         <div className="lg:col-span-1 space-y-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Compliance Templates</h3>
            <div className="space-y-2">
               <button className="w-full text-left p-4 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors flex items-start gap-3">
                  <div className="bg-white dark:bg-slate-900 p-2 rounded-lg text-primary shadow-sm">
                     <FactCheck fontSize="small" />
                  </div>
                  <div>
                     <p className="font-bold text-sm text-slate-800 dark:text-slate-200">Notifiable Diseases (Weekly)</p>
                     <p className="text-xs text-slate-500 mt-1">Form 4-A / Epidemiological Surveillance</p>
                  </div>
               </button>
               
               <button className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-start gap-3">
                  <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg text-slate-500">
                     <AutoGraph fontSize="small" />
                  </div>
                  <div>
                     <p className="font-bold text-sm text-slate-700 dark:text-slate-300">Lab Performance Metrics (Monthly)</p>
                     <p className="text-xs text-slate-500 mt-1">Turnaround times, rejection rates, volume</p>
                  </div>
               </button>

               <button className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-start gap-3">
                  <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg text-slate-500">
                     <Domain fontSize="small" />
                  </div>
                  <div>
                     <p className="font-bold text-sm text-slate-700 dark:text-slate-300">Antimicrobial Resistance (Quarterly)</p>
                     <p className="text-xs text-slate-500 mt-1">Pathogen susceptibility profiles (WHONET format)</p>
                  </div>
               </button>
            </div>
         </div>

         {/* Report Configuration & Preview */}
         <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
               <div className="flex justify-between items-start mb-6">
                  <div>
                     <h2 className="text-lg font-bold">Configure Report: Notifiable Diseases (Weekly)</h2>
                     <p className="text-xs text-slate-500 mt-1">Generates aggregated counts of IDSR targeted diseases.</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-6 mb-8 bg-slate-50 dark:bg-slate-800/30 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div>
                     <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Reporting Period (Start)</label>
                     <input type="date" defaultValue="2026-03-01" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div>
                     <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Reporting Period (End)</label>
                     <input type="date" defaultValue="2026-03-07" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none" />
                  </div>
                  <div>
                     <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Facility ID</label>
                     <input type="text" value="FAC-899120" disabled className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg p-2.5 text-sm text-slate-500 cursor-not-allowed" />
                  </div>
                  <div>
                     <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Format</label>
                     <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none">
                        <option>CSV (DHIS2 Import)</option>
                        <option>PDF (Printable Form 4-A)</option>
                        <option>Excel (.xlsx)</option>
                     </select>
                  </div>
               </div>

               <div className="mb-6">
                  <h3 className="font-semibold text-sm mb-3">Preview (Data Summary)</h3>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                     <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                           <tr>
                              <th className="px-4 py-2 font-semibold text-slate-500">Disease / Condition</th>
                              <th className="px-4 py-2 font-semibold text-slate-500 text-center">Cases (Confirmed)</th>
                              <th className="px-4 py-2 font-semibold text-slate-500 text-center">Cases (Suspected)</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                           <tr>
                              <td className="px-4 py-2 font-medium">Malaria (Afp)</td>
                              <td className="px-4 py-2 text-center font-bold">14</td>
                              <td className="px-4 py-2 text-center text-slate-500">22</td>
                           </tr>
                           <tr>
                              <td className="px-4 py-2 font-medium">Cholera</td>
                              <td className="px-4 py-2 text-center font-bold text-red-600">0</td>
                              <td className="px-4 py-2 text-center text-slate-500">1</td>
                           </tr>
                           <tr>
                              <td className="px-4 py-2 font-medium">COVID-19</td>
                              <td className="px-4 py-2 text-center font-bold">2</td>
                              <td className="px-4 py-2 text-center text-slate-500">8</td>
                           </tr>
                        </tbody>
                     </table>
                  </div>
               </div>

               <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm">
                     <FileDownload fontSize="small" />
                     Generate & Download
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
