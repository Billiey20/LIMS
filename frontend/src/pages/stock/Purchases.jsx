import React, { useState, useMemo } from 'react';
import { ShoppingBag, Search, CalendarMonth } from '@mui/icons-material';
import { PURCHASES } from '../../data/stockItems';

export default function Purchases() {
  const [records] = useState(PURCHASES);
  const [search, setSearch] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filtered = useMemo(() => {
    return records.filter(r => {
      const matchSearch = !search ||
        r.itemName.toLowerCase().includes(search.toLowerCase()) ||
        (r.supplier || '').toLowerCase().includes(search.toLowerCase()) ||
        r.id.toLowerCase().includes(search.toLowerCase());
      const matchFrom = !dateFrom || r.date >= dateFrom;
      const matchTo = !dateTo || r.date <= dateTo;
      return matchSearch && matchFrom && matchTo;
    });
  }, [records, search, dateFrom, dateTo]);

  const grandTotal = filtered.reduce((s, r) => s + (r.totalCost || 0), 0);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-black flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <ShoppingBag className="text-[#055b38]" />
          Purchase Records
        </h1>
        <p className="text-slate-500 text-sm mt-1">Full history of all stock purchases and receipts.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
        <div className="relative flex-1 min-w-[200px]">
          <Search fontSize="small" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by item, supplier, PO #…"
            className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
        </div>
        <div className="flex items-center gap-2">
          <CalendarMonth fontSize="small" className="text-slate-400" />
          <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
            className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
          <span className="text-slate-400 text-xs">to</span>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
            className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
        </div>
        {(search || dateFrom || dateTo) && (
          <button onClick={() => { setSearch(''); setDateFrom(''); setDateTo(''); }}
            className="text-xs text-slate-400 hover:text-[#055b38] underline">
            Clear filters
          </button>
        )}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Orders', value: filtered.length },
          { label: 'Total Units Received', value: filtered.reduce((s, r) => s + (r.qtyReceived || 0), 0).toLocaleString() },
          { label: 'Total Spend (KES)', value: grandTotal.toLocaleString('en-KE') },
        ].map(c => (
          <div key={c.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 text-center">
            <p className="text-xs text-slate-500 font-medium">{c.label}</p>
            <p className="text-2xl font-black text-[#055b38]">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
              <tr>
                {['PO #', 'Date', 'Item', 'Qty', 'Lot #', 'Expiry', 'Supplier', 'Unit Cost', 'Total Cost (KES)', 'Received By'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="px-4 py-12 text-center text-slate-400 text-sm">No purchase records found.</td></tr>
              )}
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-[#055b38] font-bold">{r.id}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{new Date(r.date).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100">{r.itemName}</td>
                  <td className="px-4 py-3 font-bold text-slate-700 dark:text-slate-300">{r.qtyReceived?.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{r.lotNumber || '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{r.expiryDate ? new Date(r.expiryDate).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.supplier}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.unitCost?.toLocaleString('en-KE')}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">{r.totalCost?.toLocaleString('en-KE')}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{r.receivedBy}</td>
                </tr>
              ))}
            </tbody>
            {filtered.length > 0 && (
              <tfoot className="bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-700">
                <tr>
                  <td colSpan={8} className="px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 text-right">Grand Total:</td>
                  <td className="px-4 py-3 font-black text-[#055b38]">KES {grandTotal.toLocaleString('en-KE')}</td>
                  <td />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
