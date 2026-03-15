import React from 'react';
import { Search, Notifications, Biotech, PersonAdd, Science, RateReview, Verified, TrendingUp, TrendingDown, GridView, AssignmentInd, Payments, Colorize, EditNote, History, CheckCircle, Inventory2, Warning, Emergency, ArrowForward, MoreVert, Dashboard as DashboardIcon, Assessment, Settings } from '@mui/icons-material';

export default function Dashboard() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-20">
      {/* Top Navigation & Profile Summary */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                <input
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary text-sm"
                  placeholder="Search Patient, SID, or Test..."
                  type="text"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
              </button>
              <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold">Dr. Sarah Chen</p>
                  <p className="text-xs text-slate-500">Lab Director</p>
                </div>
                <div
                  className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 bg-cover bg-center"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA1VO1CTVJvg8Si3e4lf-JH8MLgMFugfvZlYrgcq6MO878XPz7Spft7HD8AGxfoDufHyUTkfLpMc1_MmZO1tChPjdh_VcL2XvtkQA7Ysjl4exzlvB44s7eiNvO0YFLdthYO1nyjWpMSTtm54vAx5tVD1GdCc1NTptDsTwnrMdIvw6hwNZX8qRZ8mSgkRov1ZWmg1cCevoHRKAIkOMLefOE7Z7FtTAmhChGKiTQ9J3yxFq7rXtNSGp-EEjHftzVPOCHyJLq0EtzVt6MO')" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Registrations</span>
              <span className="material-symbols-outlined text-[#055b38]">person_add</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">142</span>
              <span className="text-emerald-500 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-xs">trending_up</span> 5%
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Samples</span>
              <span className="material-symbols-outlined text-[#055b38]">science</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">48</span>
              <span className="text-emerald-500 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-xs">trending_up</span> 12%
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Samples for Review</span>
              <span className="material-symbols-outlined text-[#055b38]">rate_review</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">23</span>
              <span className="text-red-500 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-xs">trending_down</span> 2%
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Results to Authorize</span>
              <span className="material-symbols-outlined text-[#055b38]">verified</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">12</span>
              <span className="text-red-500 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-xs">trending_down</span> 8%
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workflow Shortcuts & Activity */}
          <div className="lg:col-span-1 space-y-8">
            {/* Quick Activities */}
            <section>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#055b38]">grid_view</span>
                Quick Activities
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center p-4 bg-[#055b38]/10 hover:bg-[#055b38]/20 text-[#055b38] rounded-xl transition-colors border border-[#055b38]/20">
                  <span className="material-symbols-outlined text-3xl mb-2">assignment_ind</span>
                  <span className="text-xs font-semibold">New Registration</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors">
                  <span className="material-symbols-outlined text-3xl mb-2 text-slate-600 dark:text-slate-400">payments</span>
                  <span className="text-xs font-semibold">Billing</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors">
                  <span className="material-symbols-outlined text-3xl mb-2 text-slate-600 dark:text-slate-400">colorize</span>
                  <span className="text-xs font-semibold">Phlebotomy</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors">
                  <span className="material-symbols-outlined text-3xl mb-2 text-slate-600 dark:text-slate-400">edit_note</span>
                  <span className="text-xs font-semibold">Results Entry</span>
                </button>
              </div>
            </section>

            {/* Recent Activity */}
            <section>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#055b38]">history</span>
                Recent Activity
              </h2>
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-4 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-emerald-600 text-sm">check_circle</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Results Authorized</p>
                      <p className="text-xs text-slate-500">Patient: John Doe (SID: 29401)</p>
                      <p className="text-[10px] text-slate-400 mt-1 uppercase">2 mins ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#055b38]/10 dark:bg-[#055b38]/30 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[#055b38] text-sm">inventory_2</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Sample Received</p>
                      <p className="text-xs text-slate-500">Whole Blood - EDTA (SID: 29415)</p>
                      <p className="text-[10px] text-slate-400 mt-1 uppercase">15 mins ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-amber-600 text-sm">warning</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Critical Value Alert</p>
                      <p className="text-xs text-slate-500">Serum Potassium: 6.8 mmol/L</p>
                      <p className="text-[10px] text-slate-400 mt-1 uppercase">42 mins ago</p>
                    </div>
                  </div>
                </div>
                <button className="w-full p-3 bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold text-[#055b38] border-t border-slate-200 dark:border-slate-800 hover:bg-slate-100 transition-colors">
                  View All Activity
                </button>
              </div>
            </section>
          </div>

          {/* Attentions needed List */}
          <div className="lg:col-span-2">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-500">emergency</span>
                  Attentions needed
                </h2>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold rounded-full">8 Pending</span>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="overflow-hidden w-full">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Priority</th>
                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient</th>
                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Test Name</th>
                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Time Left</th>
                        <th className="px-6 py-3"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr className="group">
                        <td className="px-6 py-4">
                          <span className="flex h-2 w-2 rounded-full bg-red-500"></span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">Robert Wilson</td>
                        <td className="px-6 py-4 text-sm">Cardiac Troponin I</td>
                        <td className="px-6 py-4 text-sm font-medium text-red-600">08m</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            className="bg-[#055b38] hover:bg-[#044a2d] text-white text-xs px-3 py-1.5 rounded transition-colors"
                            onClick={(e) => { e.target.closest('tr').style.display = 'none'; }}
                          >
                            Attended to
                          </button>
                        </td>
                      </tr>
                      <tr className="group">
                        <td className="px-6 py-4">
                          <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">Maria Garcia</td>
                        <td className="px-6 py-4 text-sm">ABG (Arterial Blood Gas)</td>
                        <td className="px-6 py-4 text-sm font-medium text-red-600">12m</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            className="bg-[#055b38] hover:bg-[#044a2d] text-white text-xs px-3 py-1.5 rounded transition-colors"
                            onClick={(e) => { e.target.closest('tr').style.display = 'none'; }}
                          >
                            Attended to
                          </button>
                        </td>
                      </tr>
                      <tr className="group">
                        <td className="px-6 py-4">
                          <span className="flex h-2 w-2 rounded-full bg-amber-500"></span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">James Miller</td>
                        <td className="px-6 py-4 text-sm">Comprehensive Metabolic Panel</td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-500">28m</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            className="bg-[#055b38] hover:bg-[#044a2d] text-white text-xs px-3 py-1.5 rounded transition-colors"
                            onClick={(e) => { e.target.closest('tr').style.display = 'none'; }}
                          >
                            Attended to
                          </button>
                        </td>
                      </tr>
                      <tr className="group">
                        <td className="px-6 py-4">
                          <span className="flex h-2 w-2 rounded-full bg-red-500"></span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">Linda Thompson</td>
                        <td className="px-6 py-4 text-sm">D-Dimer (Quantitative)</td>
                        <td className="px-6 py-4 text-sm font-medium text-red-600">02m</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            className="bg-[#055b38] hover:bg-[#044a2d] text-white text-xs px-3 py-1.5 rounded transition-colors"
                            onClick={(e) => { e.target.closest('tr').style.display = 'none'; }}
                          >
                            Attended to
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 flex justify-center border-t border-slate-200 dark:border-slate-800">
                  <button className="text-sm font-semibold text-[#055b38] hover:underline flex items-center gap-1">
                    View Full Urgent Queue
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 md:hidden z-20">
        <div className="flex items-center justify-around h-16">
          <a className="flex flex-col items-center justify-center text-primary" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-[10px] font-medium mt-1">Dashboard</span>
          </a>
          <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400" href="#">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="text-[10px] font-medium mt-1">Inventory</span>
          </a>
          <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400" href="#">
            <span className="material-symbols-outlined">assessment</span>
            <span className="text-[10px] font-medium mt-1">Reports</span>
          </a>
          <a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[10px] font-medium mt-1">Settings</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
