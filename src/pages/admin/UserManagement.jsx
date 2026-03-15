import React from 'react';
import { Group, PersonAdd, Badge, Email, VpnKey, Edit, Block, DeleteOutline, Search, FilterList } from '@mui/icons-material';

export default function UserManagement() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Group className="text-primary" />
            User Management
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage staff accounts, roles, and system access permissions.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-600 transition-colors">
            <PersonAdd fontSize="small" />
            Create User
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center justify-between gap-4">
         <div className="flex-1 relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
            <input 
               type="text" 
               placeholder="Search users..." 
               className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
            />
         </div>
         <div className="flex gap-2">
            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium border-r border-slate-200 dark:border-slate-700 pr-4">
              <FilterList fontSize="small" /> Filters
            </div>
            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg py-1.5 px-3 text-sm focus:ring-0">
               <option>All Roles</option>
               <option>Admin</option>
               <option>Pathologist</option>
               <option>Lab Tech</option>
               <option>Phlebotomist</option>
               <option>Billing</option>
            </select>
            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg py-1.5 px-3 text-sm focus:ring-0">
               <option>All Status</option>
               <option>Active</option>
               <option>Suspended</option>
            </select>
         </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
               <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                     <th className="px-6 py-4 font-semibold">User Details</th>
                     <th className="px-6 py-4 font-semibold">Contact & ID</th>
                     <th className="px-6 py-4 font-semibold">Role & Department</th>
                     <th className="px-6 py-4 font-semibold">Security</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                     <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">SC</div>
                           <div>
                              <p className="font-bold text-slate-900 dark:text-white">Dr. Sarah Chen</p>
                              <p className="text-xs text-slate-500">sarah.c@biopassion.internal</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <div className="text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1"><Badge fontSize="inherit" className="text-slate-400" /> EMP-1004</div>
                        <div className="text-slate-500 text-xs flex items-center gap-1.5"><Email fontSize="inherit" className="text-slate-400" /> +1 (555) 019-2831</div>
                     </td>
                     <td className="px-6 py-4">
                        <p className="font-semibold text-slate-700 dark:text-slate-300">Pathologist</p>
                        <p className="text-xs text-slate-500 mt-1">Chemistry (Core)</p>
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded w-max text-[10px] font-bold uppercase">
                           <VpnKey fontSize="inherit" /> 2FA Enabled
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="w-3 mx-auto h-3 rounded-full bg-emerald-500 block shadow-sm border border-emerald-300"></span>
                     </td>
                     <td className="px-6 py-4 text-right space-x-2">
                        <button className="text-slate-400 hover:text-primary transition-colors p-1"><Edit fontSize="small" /></button>
                        <button className="text-slate-400 hover:text-amber-500 transition-colors p-1"><Block fontSize="small" /></button>
                     </td>
                  </tr>

                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg">MJ</div>
                           <div>
                              <p className="font-bold text-slate-900 dark:text-white">Mike Johnson</p>
                              <p className="text-xs text-slate-500">m.johnson@biopassion.internal</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <div className="text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1"><Badge fontSize="inherit" className="text-slate-400" /> EMP-1042</div>
                        <div className="text-slate-500 text-xs flex items-center gap-1.5"><Email fontSize="inherit" className="text-slate-400" /> +1 (555) 019-2844</div>
                     </td>
                     <td className="px-6 py-4">
                        <p className="font-semibold text-slate-700 dark:text-slate-300">Lab Technician</p>
                        <p className="text-xs text-slate-500 mt-1">Hematology</p>
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded w-max text-[10px] font-bold uppercase">
                           <VpnKey fontSize="inherit" /> Standard
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="w-3 mx-auto h-3 rounded-full bg-emerald-500 block shadow-sm border border-emerald-300"></span>
                     </td>
                     <td className="px-6 py-4 text-right space-x-2">
                        <button className="text-slate-400 hover:text-primary transition-colors p-1"><Edit fontSize="small" /></button>
                        <button className="text-slate-400 hover:text-amber-500 transition-colors p-1"><Block fontSize="small" /></button>
                     </td>
                  </tr>

                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 bg-slate-50/50 dark:bg-slate-800/10 transition-colors">
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 flex items-center justify-center font-bold text-lg">AB</div>
                           <div>
                              <p className="font-bold text-slate-400">Alice Brown</p>
                              <p className="text-xs text-slate-400">a.brown@biopassion.internal</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <div className="text-slate-400 flex items-center gap-1.5 mb-1"><Badge fontSize="inherit" /> EMP-1011</div>
                        <div className="text-slate-400 text-xs flex items-center gap-1.5"><Email fontSize="inherit" /> +1 (555) 019-2811</div>
                     </td>
                     <td className="px-6 py-4">
                        <p className="font-semibold text-slate-400">Phlebotomist</p>
                        <p className="text-xs text-slate-400 mt-1">Outpatient</p>
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-red-600 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded w-max text-[10px] font-bold uppercase">
                           <Block fontSize="inherit" /> Access Revoked
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="w-3 mx-auto h-3 rounded-full bg-red-500 block shadow-sm border border-red-300"></span>
                     </td>
                     <td className="px-6 py-4 text-right space-x-2">
                        <button className="text-slate-400 hover:text-emerald-500 transition-colors p-1" title="Restore Access"><SettingsBackupRestore fontSize="small" /></button>
                        <button className="text-slate-400 hover:text-red-500 transition-colors p-1" title="Permanent Delete"><DeleteOutline fontSize="small" /></button>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
