import React from 'react';
import { Domain, AddBox, Science, LocalHospital, Biotech, BugReport } from '@mui/icons-material';

export default function Departments() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Domain className="text-primary" />
            Company Departments
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage laboratory divisions, sub-departments, and functional testing areas.</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-600 transition-colors">
          <AddBox fontSize="small" />
          Add Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* Department Card 1 */}
         <a href="/departments/overview" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm hover:border-primary transition-colors group cursor-pointer block">
            <div className="flex justify-between items-start mb-4">
               <div className="w-12 h-12 rounded-lg bg-red-100 text-red-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LocalHospital />
               </div>
               <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider">Active</span>
            </div>
            <h2 className="text-lg font-bold mb-2 text-slate-800 dark:text-slate-200">Hematology</h2>
            <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">Complete blood counts, coagulation profiles, and bone marrow analyses.</p>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between items-center text-xs">
               <div className="font-semibold text-slate-600 dark:text-slate-400">12 Staff Members</div>
               <div className="font-semibold text-slate-600 dark:text-slate-400">4 Analyzers</div>
            </div>
         </a>

         {/* Department Card 2 */}
         <a href="/departments/overview" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm hover:border-primary transition-colors group cursor-pointer block">
            <div className="flex justify-between items-start mb-4">
               <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Science />
               </div>
               <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider">Active</span>
            </div>
            <h2 className="text-lg font-bold mb-2 text-slate-800 dark:text-slate-200">Clinical Chemistry</h2>
            <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">Metabolic panels, lipid profiles, endocrinology, and therapeutic drug monitoring.</p>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between items-center text-xs">
               <div className="font-semibold text-slate-600 dark:text-slate-400">24 Staff Members</div>
               <div className="font-semibold text-slate-600 dark:text-slate-400">8 Analyzers</div>
            </div>
         </a>

         {/* Department Card 3 */}
         <a href="/departments/overview" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm hover:border-primary transition-colors group cursor-pointer block">
            <div className="flex justify-between items-start mb-4">
               <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BugReport />
               </div>
               <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider">Active</span>
            </div>
            <h2 className="text-lg font-bold mb-2 text-slate-800 dark:text-slate-200">Microbiology</h2>
            <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">Cultures, sensitivities, bacteriology, mycology, and parasitology.</p>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between items-center text-xs">
               <div className="font-semibold text-slate-600 dark:text-slate-400">18 Staff Members</div>
               <div className="font-semibold text-slate-600 dark:text-slate-400">3 Analyzers</div>
            </div>
         </a>

         {/* Department Card 4 */}
         <a href="/departments/overview" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm hover:border-primary transition-colors group cursor-pointer block opacity-75">
            <div className="flex justify-between items-start mb-4">
               <div className="w-12 h-12 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Biotech />
               </div>
               <span className="bg-amber-100 text-amber-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider">Maintenance</span>
            </div>
            <h2 className="text-lg font-bold mb-2 text-slate-800 dark:text-slate-200">Molecular Genetics</h2>
            <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">PCR testing, DNA/RNA sequencing, and hereditary screening.</p>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between items-center text-xs">
               <div className="font-semibold text-slate-600 dark:text-slate-400">8 Staff Members</div>
               <div className="font-semibold text-slate-600 dark:text-slate-400">2 Analyzers</div>
            </div>
         </a>
      </div>
    </div>
  );
}
