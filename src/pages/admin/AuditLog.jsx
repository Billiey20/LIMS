import React from 'react';
import { SettingsBackupRestore, Search, FilterList, Download, Security, Person, Edit, Delete, Login as LoginIcon } from '@mui/icons-material';

export default function AuditLog() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <SettingsBackupRestore className="text-slate-700 dark:text-slate-300" />
            System Audit Log
          </h1>
          <p className="text-slate-500 text-sm mt-1">Immutable record of all system activities, data access, and modifications.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Download fontSize="small" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
         <div className="flex-1 w-full relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
            <input 
               type="text" 
               placeholder="Search by User, Action, or Resource ID..." 
               className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-slate-400 outline-none"
            />
         </div>
         <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium border-r border-slate-200 dark:border-slate-700 pr-4 shrink-0">
              <FilterList fontSize="small" /> Filter By
            </div>
            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg py-1.5 px-3 text-sm focus:ring-0 shrink-0">
               <option>All Modules</option>
               <option>Authentication</option>
               <option>Results</option>
               <option>Billing</option>
               <option>User Mgmt</option>
            </select>
            <input type="date" className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg py-1.5 px-3 text-sm focus:ring-0 shrink-0 text-slate-600 dark:text-slate-400" />
         </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
               <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                     <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300">Timestamp</th>
                     <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300">User / Role</th>
                     <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300">Action Type</th>
                     <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300">Resource / Details</th>
                     <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300">IP Address</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs">
                  {/* Event 1 */}
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4 text-slate-500">
                        2026-03-10<br/>11:42:05 UTC
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center"><Person fontSize="inherit" /></div>
                           <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-300 font-sans text-sm">Dr. Sarah Chen</p>
                              <p className="text-slate-400">Pathologist</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded font-bold w-max font-sans text-xs">
                           <Security fontSize="inherit" /> Authorize_Result
                        </span>
                     </td>
                     <td className="px-6 py-4">
                        <p className="text-slate-700 dark:text-slate-300"><span className="text-slate-400">Target:</span> ACC-2023-991 (CMP)</p>
                        <p className="text-slate-500 truncate max-w-xs mt-1">Status changed from PENDING_REVIEW to AUTHORIZED</p>
                     </td>
                     <td className="px-6 py-4 text-slate-400">
                        192.168.1.105<br/>Win10 / Chrome
                     </td>
                  </tr>
                  
                  {/* Event 2 */}
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4 text-slate-500">
                        2026-03-10<br/>11:38:12 UTC
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center"><Person fontSize="inherit" /></div>
                           <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-300 font-sans text-sm">Mike Johnson</p>
                              <p className="text-slate-400">Lab Tech</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-amber-600 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded font-bold w-max font-sans text-xs">
                           <Edit fontSize="inherit" /> Edit_Demographics
                        </span>
                     </td>
                     <td className="px-6 py-4">
                        <p className="text-slate-700 dark:text-slate-300"><span className="text-slate-400">Target:</span> PT-29402</p>
                        <p className="text-slate-500 truncate max-w-xs mt-1">Updated 'Phone Number' field</p>
                     </td>
                     <td className="px-6 py-4 text-slate-400">
                        192.168.1.142<br/>Win10 / Edge
                     </td>
                  </tr>

                  {/* Event 3 */}
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4 text-slate-500">
                        2026-03-10<br/>09:15:00 UTC
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center"><Security fontSize="inherit" /></div>
                           <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-300 font-sans text-sm">SYSTEM_AUTO</p>
                              <p className="text-slate-400">Cron Job</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded font-bold w-max font-sans text-xs">
                           <Download fontSize="inherit" /> Backup_Database
                        </span>
                     </td>
                     <td className="px-6 py-4">
                        <p className="text-slate-700 dark:text-slate-300"><span className="text-slate-400">Target:</span> DB_Main_Replica</p>
                        <p className="text-slate-500 truncate max-w-xs mt-1">Daily automated snapshot completed successfully</p>
                     </td>
                     <td className="px-6 py-4 text-slate-400">
                        10.0.0.5<br/>Linux Server
                     </td>
                  </tr>

                  {/* Event 4 */}
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4 text-slate-500">
                        2026-03-10<br/>08:45:22 UTC
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center"><Person fontSize="inherit" /></div>
                           <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-300 font-sans text-sm">Admin User</p>
                              <p className="text-slate-400">Administrator</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-red-600 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded font-bold w-max font-sans text-xs">
                           <Delete fontSize="inherit" /> Delete_Record
                        </span>
                     </td>
                     <td className="px-6 py-4">
                        <p className="text-slate-700 dark:text-slate-300"><span className="text-slate-400">Target:</span> INV-ITEM-442</p>
                        <p className="text-slate-500 truncate max-w-xs mt-1">Removed expired reagent lot from active inventory</p>
                     </td>
                     <td className="px-6 py-4 text-slate-400">
                        192.168.1.50<br/>Mac / Safari
                     </td>
                  </tr>

                  {/* Event 5 */}
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4 text-slate-500">
                        2026-03-10<br/>08:02:11 UTC
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center"><Person fontSize="inherit" /></div>
                           <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-300 font-sans text-sm">Dr. Sarah Chen</p>
                              <p className="text-slate-400">Pathologist</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-slate-600 bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded font-bold w-max font-sans text-xs">
                           <LoginIcon fontSize="inherit" /> User_Login
                        </span>
                     </td>
                     <td className="px-6 py-4">
                        <p className="text-slate-700 dark:text-slate-300"><span className="text-slate-400">Target:</span> Auth_Service</p>
                        <p className="text-slate-500 truncate max-w-xs mt-1">Successful authentication via SSO</p>
                     </td>
                     <td className="px-6 py-4 text-slate-400">
                        192.168.1.105<br/>Win10 / Chrome
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
         <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20 text-xs text-slate-500 text-center flex justify-between items-center font-sans">
            <span>Showing 5 of 12,450 Event Logs</span>
            <div className="flex gap-1">
               <button className="px-3 py-1 border rounded border-slate-200 bg-white hover:bg-slate-50 text-slate-400 disabled:opacity-50">Previous</button>
               <button className="px-3 py-1 border rounded border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-semibold">1</button>
               <button className="px-3 py-1 border rounded border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-semibold">2</button>
               <button className="px-3 py-1 border rounded border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50">Next</button>
            </div>
         </div>
      </div>
    </div>
  );
}
