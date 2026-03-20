import React from 'react';
import { PersonAdd, VpnKey, Badge, ArrowBack, Save } from '@mui/icons-material';

export default function CreateUser() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <button className="text-slate-400 hover:text-primary transition-colors flex items-center text-sm font-semibold"><ArrowBack fontSize="small" /> Back to User List</button>
          </div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <PersonAdd className="text-primary" />
            Create & Map System User
          </h1>
          <p className="text-slate-500 text-sm mt-1">Provision a new staff account and assign appropriate role-based access controls (RBAC).</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
         <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200"><Badge fontSize="small" /> Basic Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
               <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">First Name <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200" required />
               </div>
               <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Name <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200" required />
               </div>
               <div className="space-y-1 md:col-span-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address (Corporate) <span className="text-red-500">*</span></label>
                  <input type="email" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200" required />
               </div>
               <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Mobile Number <span className="text-red-500">*</span></label>
                  <input type="tel" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200" required placeholder="+1 (555) 000-0000" />
               </div>
               <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">National ID / Passport <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200" required placeholder="ID Number" />
               </div>
               <div className="space-y-1 md:col-span-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Employee ID / Code</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200" placeholder="Optional" />
               </div>
            </div>
         </div>

         <div className="p-6">
            <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200"><VpnKey fontSize="small" /> Security & Role Mapping</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
               <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Primary System Role</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200">
                     <option>Select Role...</option>
                     <option>Administrator</option>
                     <option>Pathologist / Analyst</option>
                     <option>Lab Technician</option>
                     <option>Phlebotomist</option>
                     <option>Billing & Reception</option>
                  </select>
               </div>
               <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Department Assignment</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary outline-none text-slate-800 dark:text-slate-200">
                     <option>Global / All Departments</option>
                     <option>Hematology</option>
                     <option>Clinical Chemistry</option>
                     <option>Microbiology</option>
                  </select>
               </div>
            </div>
            
            <div className="mt-6 flex flex-col gap-3">
               <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-primary transition-colors">
                  <input type="checkbox" className="w-4 h-4 text-primary rounded outline-none border-slate-300" defaultChecked />
                  <div>
                     <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Require 2-Factor Authentication (2FA)</p>
                     <p className="text-xs text-slate-500">Enforce biometric or app-based 2FA on next login.</p>
                  </div>
               </label>
               <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-primary transition-colors">
                  <input type="checkbox" className="w-4 h-4 text-primary rounded outline-none border-slate-300" defaultChecked />
                  <div>
                     <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Force Password Reset</p>
                     <p className="text-xs text-slate-500">User will be mandated to change their auto-generated initial password.</p>
                  </div>
               </label>
            </div>
         </div>

         <div className="p-6 bg-slate-50 dark:bg-slate-800/20 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3 rounded-b-xl">
            <button className="px-6 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors shadow-sm bg-white dark:bg-slate-800">
               Cancel
            </button>
            <button className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-bold shadow-sm transition-colors">
               <Save fontSize="small" /> Save User Profile
            </button>
         </div>
      </div>
    </div>
  );
}
