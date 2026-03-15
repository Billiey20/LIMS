import React from 'react';
import { SpaceDashboard, Security, Group, PeopleAlt, Assessment, Warning } from '@mui/icons-material';

export default function AdminDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <SpaceDashboard className="text-primary" />
            Admin Dashboard Overview
          </h1>
          <p className="text-slate-500 text-sm mt-1">High-level view of system health, active users, and recent security events.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Users</span>
            <PeopleAlt className="text-blue-500" fontSize="small" />
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold">124</span>
            <span className="text-emerald-500 text-xs font-bold mb-1">+12 this week</span>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">System Health</span>
            <Security className="text-emerald-500" fontSize="small" />
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-emerald-600">99.9%</span>
            <span className="text-slate-400 text-xs mb-1">Uptime</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Approvals</span>
            <Group className="text-amber-500" fontSize="small" />
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold">8</span>
            <span className="text-slate-400 text-xs mb-1">Roles/Access</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/30 dark:bg-red-900/10 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-red-700 dark:text-red-400 text-sm font-medium">Security Alerts</span>
            <Warning className="text-red-500" fontSize="small" />
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-red-600">2</span>
            <span className="text-red-500 text-xs font-bold mb-1">Requires attention</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
         <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
               <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">Recent Login Activity</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
               <div className="p-4 flex justify-between items-center text-sm">
                  <div>
                     <p className="font-semibold">Dr. Sarah Chen</p>
                     <p className="text-xs text-slate-500">Pathologist • 192.168.1.105</p>
                  </div>
                  <div className="text-right">
                     <p className="text-emerald-600 font-bold text-xs">Success</p>
                     <p className="text-[10px] text-slate-400">10 mins ago</p>
                  </div>
               </div>
               <div className="p-4 flex justify-between items-center text-sm">
                  <div>
                     <p className="font-semibold">Mike Johnson</p>
                     <p className="text-xs text-slate-500">Lab Tech • 192.168.1.142</p>
                  </div>
                  <div className="text-right">
                     <p className="text-emerald-600 font-bold text-xs">Success</p>
                     <p className="text-[10px] text-slate-400">45 mins ago</p>
                  </div>
               </div>
               <div className="p-4 flex justify-between items-center text-sm bg-red-50 dark:bg-red-900/10">
                  <div>
                     <p className="font-semibold text-red-700 dark:text-red-400">Unknown User</p>
                     <p className="text-xs text-red-500">Failed attempts (5) • 10.0.0.99</p>
                  </div>
                  <div className="text-right">
                     <p className="text-red-600 font-bold text-xs">Locked Out</p>
                     <p className="text-[10px] text-red-400">1 hr ago</p>
                  </div>
               </div>
            </div>
         </div>

         <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
               <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">System Activity Over Time</h3>
            </div>
            <div className="p-8 flex items-center justify-center text-slate-400 flex-col gap-2 h-64">
               <Assessment fontSize="large" className="opacity-50" />
               <p className="text-sm font-medium">Chart visualization placeholder</p>
               <p className="text-xs">System resource usage & traffic</p>
            </div>
         </div>
      </div>
    </div>
  );
}
