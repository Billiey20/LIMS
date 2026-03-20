import React, { useState, useMemo } from 'react';
import {
  Inventory2, WarningAmber, AddShoppingCart, Search,
  FilterList, TrendingDown, Schedule, CheckCircle, Block,
} from '@mui/icons-material';
import {
  STOCK_ITEMS, CATEGORIES, getStockStatus, daysUntilExpiry, estimatedDaysLeft, AVG_DAILY_PATIENTS,
} from '../../data/stockItems';

// Status config
const STATUS_CONFIG = {
  ok:       { label: 'OK',       bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  low:      { label: 'Low',      bg: 'bg-amber-100',   text: 'text-amber-700',   dot: 'bg-amber-500'   },
  critical: { label: 'Critical', bg: 'bg-red-100',     text: 'text-red-700',     dot: 'bg-red-500'     },
  depleted: { label: 'Depleted', bg: 'bg-slate-100',   text: 'text-slate-500',   dot: 'bg-slate-400'   },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.ok;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function ExpiryBadge({ expiryDate }) {
  const days = daysUntilExpiry(expiryDate);
  if (days === null) return <span className="text-slate-400 text-xs">No expiry</span>;
  if (days < 0)  return <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Expired</span>;
  if (days <= 30) return <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">{days}d left</span>;
  if (days <= 90) return <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{days}d left</span>;
  return <span className="text-[11px] text-slate-500">{new Date(expiryDate).toLocaleDateString('en-KE', { day:'2-digit', month:'short', year:'numeric' })}</span>;
}

// Quick "Add Stock" modal
function AddStockModal({ item, onClose, onSave }) {
  const [qty, setQty] = useState('');
  const [lot, setLot] = useState('');
  const [expiry, setExpiry] = useState('');
  const [supplier, setSupplier] = useState(item.supplier || '');
  const [cost, setCost] = useState(item.unitCost || '');

  const handleSave = () => {
    const n = Number(qty);
    if (!n || n <= 0) return;
    onSave({ qty: n, lot, expiry, supplier, cost: Number(cost) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-md p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Add Stock — {item.name}</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Quantity Received *</label>
            <input type="number" min="1" value={qty} onChange={e => setQty(e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder={`Units in ${item.unit}`} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Lot Number</label>
              <input value={lot} onChange={e => setLot(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
                placeholder="e.g. GL-2501" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Expiry Date</label>
              <input type="date" value={expiry} onChange={e => setExpiry(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Supplier</label>
              <input value={supplier} onChange={e => setSupplier(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Unit Cost (KES)</label>
              <input type="number" min="0" value={cost} onChange={e => setCost(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
            </div>
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <button onClick={onClose} className="flex-1 border border-slate-200 dark:border-slate-700 rounded-lg py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
          <button onClick={handleSave} className="flex-1 bg-[#055b38] text-white rounded-lg py-2 text-sm font-semibold hover:bg-[#044a2e] transition-colors">Save Receipt</button>
        </div>
      </div>
    </div>
  );
}

import api from '../../lib/api';

export default function StockOverview() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [addModal, setAddModal] = useState(null); // item
  const [successMsg, setSuccessMsg] = useState('');

  React.useEffect(() => {
    fetchStock();
  }, []);

  const fetchStock = async () => {
    try {
      const { data } = await api.get('/stock');
      const mapped = data.map(dbItem => ({
        id: dbItem.id,
        name: dbItem.name,
        category: dbItem.category || 'Consumable',
        currentQty: Number(dbItem.current_quantity) || 0,
        minQty: Number(dbItem.min_alert_level) || 0,
        unit: dbItem.unit || 'units',
        lotNumber: null,
        expiryDate: null, // Depending on if we added this field to items
        supplier: null,
        unitCost: 0
      }));
      setItems(mapped.length ? mapped : STOCK_ITEMS); // Fallback to mock if empty
    } catch (err) {
      console.error('Failed to fetch stock', err);
      setItems(STOCK_ITEMS);
    }
  };

  const filtered = useMemo(() => {
    return items.filter(item => {
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase()) || (item.lotNumber || '').toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchStatus = statusFilter === 'All' || getStockStatus(item) === statusFilter.toLowerCase();
      return matchSearch && matchCat && matchStatus;
    });
  }, [items, search, categoryFilter, statusFilter]);

  // Summary stats
  const totalItems = items.length;
  const lowItems = items.filter(i => ['low', 'critical', 'depleted'].includes(getStockStatus(i))).length;
  const expiringSoon = items.filter(i => { const d = daysUntilExpiry(i.expiryDate); return d !== null && d >= 0 && d <= 30; }).length;
  const totalValue = items.reduce((s, i) => s + (i.currentQty * i.unitCost), 0);

  const handleAddStock = async (item, { qty, lot, expiry, supplier, cost }) => {
    try {
      // Assuming item.id exists and is UUID. If using mock data fallback it will fail here.
      if (item.id.includes('-')) {
        await api.post('/stock/transactions/receive', {
          item_id: item.id,
          quantity: qty,
          notes: `Lot: ${lot}, Supplier: ${supplier}`
        });
      }

      setItems(prev => prev.map(i => i.id === item.id ? {
        ...i,
        currentQty: i.currentQty + qty,
        lotNumber: lot || i.lotNumber,
        expiryDate: expiry || i.expiryDate,
        supplier: supplier || i.supplier,
        unitCost: cost || i.unitCost,
      } : i));
      setAddModal(null);
      setSuccessMsg(`✓ Added ${qty} ${item.unit}(s) of ${item.name}`);
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      console.error('Failed to receive stock', err);
      alert('Failed to save receipt on server.');
    }
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2 text-slate-800 dark:text-slate-100">
            <Inventory2 className="text-[#055b38]" />
            Stock Overview
          </h1>
          <p className="text-slate-500 text-sm mt-1">Remaining units, low-stock alerts, and depletion estimates.</p>
        </div>
        <a href="/stock/receive" className="bg-[#055b38] text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-[#044a2e] transition-colors shadow-sm">
          <AddShoppingCart fontSize="small" />
          Receive New Stock
        </a>
      </div>

      {/* Success toast */}
      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2">
          <CheckCircle fontSize="small" /> {successMsg}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Item Types', value: totalItems, icon: <Inventory2 />, color: 'text-[#055b38]', bg: 'bg-[#055b38]/10' },
          { label: 'Low / Critical', value: lowItems, icon: <WarningAmber />, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Expiring ≤ 30 days', value: expiringSoon, icon: <Schedule />, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Stock Value (KES)', value: `${totalValue.toLocaleString('en-KE')}`, icon: <TrendingDown />, color: 'text-blue-600', bg: 'bg-blue-50' },
        ].map(c => (
          <div key={c.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.bg} ${c.color}`}>{c.icon}</div>
            <div>
              <p className="text-xs text-slate-500 font-medium">{c.label}</p>
              <p className={`text-xl font-black ${c.color}`}>{c.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search fontSize="small" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search items, category, lot #…"
            className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
        </div>
        <div className="flex items-center gap-2">
          <FilterList fontSize="small" className="text-slate-400" />
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800">
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800">
            <option value="All">All Status</option>
            <option value="ok">OK</option>
            <option value="low">Low</option>
            <option value="critical">Critical</option>
            <option value="depleted">Depleted</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
              <tr>
                {['Item Name', 'Category', 'Current Qty', 'Min Threshold', 'Est. Days Left', 'Lot #', 'Expiry', 'Status', ''].map(h => (
                  <th key={h} className={`px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500 ${h === '' ? 'w-28' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-12 text-center text-slate-400 text-sm">No items match your filters.</td></tr>
              )}
              {filtered.map(item => {
                const status = getStockStatus(item);
                const estDays = estimatedDaysLeft(item, AVG_DAILY_PATIENTS);
                const rowBg = status === 'critical' ? 'bg-red-50/50 dark:bg-red-900/10' : status === 'low' ? 'bg-amber-50/50 dark:bg-amber-900/10' : '';
                return (
                  <tr key={item.id} className={`hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors ${rowBg}`}>
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100">{item.name}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{item.category}</td>
                    <td className={`px-4 py-3 font-bold ${status === 'critical' || status === 'depleted' ? 'text-red-600' : status === 'low' ? 'text-amber-600' : 'text-slate-700 dark:text-slate-300'}`}>
                      {item.currentQty.toLocaleString()} <span className="text-[11px] font-normal text-slate-400">{item.unit}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{item.minQty} {item.unit}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">
                      {estDays === Infinity ? '∞' : estDays <= 7 ? <span className="text-red-600 font-bold">{estDays}d</span> : estDays <= 14 ? <span className="text-amber-600 font-semibold">{estDays}d</span> : `${estDays}d`}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">{item.lotNumber || '—'}</td>
                    <td className="px-4 py-3"><ExpiryBadge expiryDate={item.expiryDate} /></td>
                    <td className="px-4 py-3"><StatusBadge status={status} /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setAddModal(item)}
                        className="flex items-center gap-1 text-[#055b38] text-xs font-semibold hover:bg-[#055b38]/10 px-2.5 py-1.5 rounded-lg transition-colors border border-[#055b38]/20">
                        <AddShoppingCart fontSize="small" /> Add
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
          Showing {filtered.length} of {items.length} items · Avg daily patients: {AVG_DAILY_PATIENTS}
        </div>
      </div>

      {/* Add Stock Modal */}
      {addModal && (
        <AddStockModal
          item={addModal}
          onClose={() => setAddModal(null)}
          onSave={(data) => handleAddStock(addModal, data)}
        />
      )}
    </div>
  );
}
