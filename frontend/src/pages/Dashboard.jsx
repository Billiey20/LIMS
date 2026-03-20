import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, PersonAdd, Science, RateReview, Verified, TrendingUp, TrendingDown, GridView, AssignmentInd, Payments, EditNote, History, CheckCircle, Inventory2, Warning, Emergency, ArrowForward, LocalShipping } from '@mui/icons-material';
import api from '../lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    registrations: { value: 0, trend: 0 },
    pendingSamples: { value: 0, trend: 0 },
    samplesForReview: { value: 0, trend: 0 },
    resultsToAuthorize: { value: 0, trend: 0 }
  });
  const [activities, setActivities] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, actRes, alertsRes] = await Promise.all([
          api.get('/dashboard/stats'),
          api.get('/dashboard/activities'),
          api.get('/dashboard/alerts')
        ]);
        setStats(statsRes.data);
        setActivities(actRes.data || []);
        setAlerts(alertsRes.data || []);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="p-8 flex items-center justify-center text-slate-500 h-screen">Loading Live Dashboard...</div>;
  }

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link to="/patients/center" className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-[#055b38] transition-colors group block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Registrations Today</span>
              <PersonAdd className="text-[#055b38] group-hover:scale-110 transition-transform" fontSize="small" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">{stats.registrations.value}</span>
              {stats.registrations.trend !== 0 && (
                <span className={`${stats.registrations.trend > 0 ? 'text-emerald-500' : 'text-red-500'} text-xs font-bold mb-1 flex items-center`}>
                  {stats.registrations.trend > 0 ? <TrendingUp fontSize="inherit" /> : <TrendingDown fontSize="inherit" />} {Math.abs(stats.registrations.trend)}% vs yesterday
                </span>
              )}
            </div>
          </Link>

          <Link to="/requests/collection" className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-[#055b38] transition-colors group block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Samples</span>
              <Science className="text-[#055b38] group-hover:scale-110 transition-transform" fontSize="small" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">{stats.pendingSamples.value}</span>
            </div>
          </Link>

          <Link to="/results" className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-500 transition-colors group block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Samples for Review</span>
              <RateReview className="text-amber-500 group-hover:scale-110 transition-transform" fontSize="small" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">{stats.samplesForReview.value}</span>
            </div>
          </Link>

          <Link to="/results" className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500 transition-colors group block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Results to Authorize</span>
              <Verified className="text-blue-500 group-hover:scale-110 transition-transform" fontSize="small" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold">{stats.resultsToAuthorize.value}</span>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workflow Shortcuts & Activity */}
          <div className="lg:col-span-1 space-y-8">
            {/* Quick Activities */}
            <section>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <GridView className="text-[#055b38]" /> Quick Activities
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/results" className="flex flex-col items-center justify-center p-4 bg-[#055b38]/10 hover:bg-[#055b38]/20 text-[#055b38] rounded-xl transition-colors border border-[#055b38]/20 group">
                  <EditNote fontSize="large" className="mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold">Results Entry</span>
                </Link>
                <Link to="/patients/center" className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors group">
                  <AssignmentInd fontSize="large" className="mb-2 text-slate-600 dark:text-slate-400 group-hover:text-[#055b38] transition-colors" />
                  <span className="text-xs font-semibold">New Registration</span>
                </Link>
                <Link to="/dispatch" className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors group">
                  <LocalShipping fontSize="large" className="mb-2 text-slate-600 dark:text-slate-400 group-hover:text-blue-500 transition-colors" />
                  <span className="text-xs font-semibold">Dispatch</span>
                </Link>
                <Link to="/billing/not-yet-billed" className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition-colors group">
                  <Payments fontSize="large" className="mb-2 text-slate-600 dark:text-slate-400 group-hover:text-emerald-500 transition-colors" />
                  <span className="text-xs font-semibold">Billing</span>
                </Link>
              </div>
            </section>

            {/* Recent Activity */}
            <section>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <History className="text-[#055b38]" /> Recent System Activity
              </h2>
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-4 space-y-4 max-h-[350px] overflow-y-auto">
                  {activities.length === 0 ? <p className="text-sm text-slate-500 text-center py-4">No recent activities found.</p> :
                    activities.map(act => (
                      <div key={act.id} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                          <CheckCircle className="text-slate-500 text-sm" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium capitalize">{act.activity_type.replace(/_/g, ' ')}</p>
                          <p className="text-xs text-slate-500">{act.description}</p>
                          <p className="text-[10px] text-slate-400 mt-1 uppercase">{new Date(act.created_at).toLocaleTimeString()}</p>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </section>
          </div>

          {/* Attentions needed List */}
          <div className="lg:col-span-2">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Emergency className="text-red-500" /> Attentions needed
                </h2>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold rounded-full">
                    {alerts.filter(a => a.priority === 'red').length} Critical
                  </span>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden min-h-[400px]">
                {alerts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full p-12 text-center mt-8">
                    <CheckCircle className="text-emerald-500 mb-4" sx={{ fontSize: 60 }} />
                    <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">All Clear!</h3>
                    <p className="text-sm text-slate-500 mt-2">No active warnings or SLA violations. Excellent work.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto w-full">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                        <tr>
                          <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-16 text-center">Priority</th>
                          <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Item</th>
                          <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-1/3">Message</th>
                          <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Units</th>
                          <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {alerts.map(alert => (
                          <tr key={alert.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="px-4 py-3 text-center">
                              <span className={`inline-block h-3 w-3 rounded-full ${alert.priority === 'red' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] animate-pulse' : alert.priority === 'orange' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]' : 'bg-emerald-500'}`}></span>
                            </td>
                            <td className="px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 capitalize">{alert.itemCategory}</td>
                            <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{alert.message}</td>
                            <td className="px-4 py-3 text-sm font-bold text-[#055b38] dark:text-emerald-400">{alert.units}</td>
                            <td className="px-4 py-3 text-right">
                              <button onClick={() => setAlerts(alerts.filter(a => a.id !== alert.id))} className="bg-[#055b38] hover:bg-[#044a2d] text-white text-[11px] px-3 py-1.5 rounded transition-colors font-bold shadow-sm uppercase tracking-wide">
                                Resolve
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
