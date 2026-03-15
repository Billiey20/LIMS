import React from 'react';
import { Inventory, WarningAmber, AddBox } from '@mui/icons-material';

export default function StockTake() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Inventory className="text-primary" />
            Laboratory Stock Take
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage reagents, consumables, lot numbers, and expiration tracking.</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-600 transition-colors">
          <AddBox fontSize="small" />
          Receive Initial Stock
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         {/* Low Stock Alerts */}
         <div className="lg:col-span-1 space-y-4">
            <h2 className="font-bold text-sm tracking-wider uppercase text-slate-500">Critical Alerts</h2>
            
            <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-lg p-4 shadow-sm">
               <div className="flex items-start gap-3">
                  <WarningAmber className="text-red-500 mt-0.5" />
                  <div>
                     <h3 className="font-bold text-red-800 dark:text-red-400 text-sm leading-tight mb-1">Low Stock: Glucose Reagent (CH-930)</h3>
                     <p className="text-xs text-red-700 dark:text-red-300">Only 2 packs remaining. Estimated depletion in 3 days.</p>
                  </div>
               </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/50 rounded-lg p-4 shadow-sm">
               <div className="flex items-start gap-3">
                  <WarningAmber className="text-amber-500 mt-0.5" />
                  <div>
                     <h3 className="font-bold text-amber-800 dark:text-amber-400 text-sm leading-tight mb-1">Expiring: Lavender Top Tubes (4mL)</h3>
                     <p className="text-xs text-amber-700 dark:text-amber-300">Lot #49281 expires in 14 days (Qty: 250).</p>
                  </div>
               </div>
            </div>
         </div>

         {/* Inventory List */}
         <div className="lg:col-span-3">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
               <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                  <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">Active Inventory Search</h3>
                  <input type="text" placeholder="Search by name, lot #, or category..." className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded py-1.5 px-3 text-sm focus:ring-2 outline-none w-64" />
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                     <thead className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                        <tr>
                           <th className="px-6 py-4 font-semibold text-slate-500">Item Name</th>
                           <th className="px-6 py-4 font-semibold text-slate-500">Category</th>
                           <th className="px-6 py-4 font-semibold text-slate-500 text-right">Quantity</th>
                           <th className="px-6 py-4 font-semibold text-slate-500">Lot #</th>
                           <th className="px-6 py-4 font-semibold text-slate-500">Status</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/20">
                           <td className="px-6 py-4 font-semibold">Glucose Hexokinase II</td>
                           <td className="px-6 py-4 text-slate-500">Reagents (Chemistry)</td>
                           <td className="px-6 py-4 text-right font-bold text-red-600">2 Packs</td>
                           <td className="px-6 py-4 font-mono text-xs text-slate-500">L-7742A</td>
                           <td className="px-6 py-4"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Low</span></td>
                        </tr>
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/20">
                           <td className="px-6 py-4 font-semibold">SST Tubes 5mL</td>
                           <td className="px-6 py-4 text-slate-500">Consumables</td>
                           <td className="px-6 py-4 text-right font-bold text-slate-700 dark:text-slate-300">1,250 Pcs</td>
                           <td className="px-6 py-4 font-mono text-xs text-slate-500">BD-88491</td>
                           <td className="px-6 py-4"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">OK</span></td>
                        </tr>
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/20">
                           <td className="px-6 py-4 font-semibold">WBC Diluent</td>
                           <td className="px-6 py-4 text-slate-500">Reagents (Hematology)</td>
                           <td className="px-6 py-4 text-right font-bold text-slate-700 dark:text-slate-300">15 Liters</td>
                           <td className="px-6 py-4 font-mono text-xs text-slate-500">HX-M330</td>
                           <td className="px-6 py-4"><span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">OK</span></td>
                        </tr>
                     </tbody>
                  </table>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
