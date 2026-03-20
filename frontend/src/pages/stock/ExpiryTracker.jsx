import React, { useState, useMemo } from 'react';
import { EventBusy, Search, FilterList } from '@mui/icons-material';
import { STOCK_ITEMS, daysUntilExpiry } from '../../data/stockItems';

function getExpiryStatus(days) {
  if (days === null) return { label: 'No Expiry', color: 'text-slate-400', bg: 'bg-slate-100', dot: 'bg-slate-300' };
  if (days < 0)  return { label: 'Expired',        color: 'text-white',   bg: 'bg-red-600',     dot: 'bg-red-300' };
  if (days <= 30) return { label: '≤ 30 days',     color: 'text-red-700', bg: 'bg-red-100',     dot: 'bg-red-500' };
  if (days <= 90) return { label: '≤ 90 days',     color: 'text-amber-700', bg: 'bg-amber-100', dot: 'bg-amber-500' };
  return { label: 'OK',                             color: 'text-emerald-700', bg: 'bg-emerald-100', dot: 'bg-emerald-500' };
}

export default function ExpiryTracker() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Only items with expiry dates, sorted soonest first
  const allExpiry = useMemo(() => {
    return STOCK_ITEMS
      .filter(i => i.expiryDate !== null)
      .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
  }, []);

  const filtered = useMemo(() => {
    return allExpiry.filter(item => {
      const days = daysUntilExpiry(item.expiryDate);
      const status = getExpiryStatus(days);
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Expired' && days !== null && days < 0) ||
        (statusFilter === '≤ 30 days' && days !== null && days >= 0 && days <= 30) ||
        (statusFilter === '≤ 90 days' && days !== null && days > 30 && days <= 90) ||
        (statusFilter === 'OK' && (days === null || days > 90));
      return matchSearch && matchStatus;
    });
  }, [allExpiry, search, statusFilter]);

  // Counts
  const expired = allExpiry.filter(i => { const d = daysUntilExpiry(i.expiryDate); return d !== null && d < 0; }).length;
  const soon30 = allExpiry.filter(i => { const d = daysUntilExpiry(i.expiryDate); return d !== null && d >= 0 && d <= 30; }).length;
  const soon90 = allExpiry.filter(i => { const d = daysUntilExpiry(i.expiryDate); return d !== null && d > 30 && d <= 90; }).length;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-black flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <EventBusy className="text-[#055b38]" />
          Expiry Tracker
        </h1>
        <p className="text-slate-500 text-sm mt-1">Monitor expiry dates for all stock items. Items are sorted soonest-to-expire first.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Expired', value: expired, color: 'text-white', bg: 'bg-red-600', border: 'border-red-600' },
          { label: 'Expiring ≤ 30 days', value: soon30, color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
          { label: 'Expiring ≤ 90 days', value: soon90, color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
        ].map(c => (
          <div key={c.label} className={`rounded-2xl border ${c.border} ${c.bg} shadow-sm p-4 text-center`}>
            <p className={`text-xs font-medium ${c.color} opacity-80`}>{c.label}</p>
            <p className={`text-3xl font-black ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>

      {expired > 0 && (
        <div className="bg-red-50 border border-red-300 rounded-xl px-4 py-3 text-sm font-semibold text-red-700 flex items-center gap-2">
          ⚠️ {expired} item{expired > 1 ? 's have' : ' has'} passed the expiry date. Please quarantine or dispose of them immediately.
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search fontSize="small" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search items or category…"
            className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
        </div>
        <div className="flex items-center gap-2">
          <FilterList fontSize="small" className="text-slate-400" />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800">
            <option value="All">All</option>
            <option value="Expired">Expired</option>
            <option value="≤ 30 days">≤ 30 days</option>
            <option value="≤ 90 days">≤ 90 days</option>
            <option value="OK">OK</option>
          </select>
        </div>
      </div>

      {/* Expiry Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
              <tr>
                {['Item Name', 'Category', 'Lot #', 'Expiry Date', 'Days Left', 'Qty', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-slate-400 text-sm">No items match your filters.</td></tr>
              )}
              {filtered.map(item => {
                const days = daysUntilExpiry(item.expiryDate);
                const st = getExpiryStatus(days);
                const rowBg = days !== null && days < 0 ? 'bg-red-50/60 dark:bg-red-900/10' :
                              days !== null && days <= 30 ? 'bg-red-50/30 dark:bg-red-900/5' :
                              days !== null && days <= 90 ? 'bg-amber-50/40 dark:bg-amber-900/5' : '';
                return (
                  <tr key={item.id} className={`hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors ${rowBg}`}>
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100">{item.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{item.category}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">{item.lotNumber || '—'}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {new Date(item.expiryDate).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3">
                      {days === null ? '—' : days < 0 ?
                        <span className="font-black text-red-600">{Math.abs(days)}d ago</span> :
                        <span className={`font-bold ${days <= 30 ? 'text-red-600' : days <= 90 ? 'text-amber-600' : 'text-slate-600 dark:text-slate-300'}`}>{days}d</span>
                      }
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">{item.currentQty.toLocaleString()} <span className="text-xs text-slate-400">{item.unit}</span></td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${st.bg} ${st.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        {st.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
          Showing {filtered.length} of {allExpiry.length} items with expiry dates
        </div>
      </div>
    </div>
  );
}
