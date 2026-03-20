import React, { useState } from 'react';
import { Undo, CheckCircle } from '@mui/icons-material';
import { STOCK_ITEMS, RETURNS } from '../../data/stockItems';

const today = new Date().toISOString().split('T')[0];

const RETURN_REASONS = [
  'Damaged on delivery',
  'Wrong item supplied',
  'Expired on arrival',
  'Duplicate order',
  'Quality not satisfactory',
  'Excess order',
  'Other',
];

const emptyForm = {
  itemId: '', qtyReturned: '', reason: '', supplier: '',
  dateReturned: today, creditAmount: '', returnedBy: '', notes: '',
};

export default function Returns() {
  const [form, setForm] = useState(emptyForm);
  const [returns, setReturns] = useState(RETURNS);
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  const selectedItem = STOCK_ITEMS.find(i => String(i.id) === String(form.itemId));

  const handleChange = (field, val) => {
    setForm(prev => {
      const next = { ...prev, [field]: val };
      if (field === 'itemId') {
        const item = STOCK_ITEMS.find(i => String(i.id) === String(val));
        if (item) next.supplier = item.supplier || '';
      }
      return next;
    });
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.itemId) e.itemId = 'Select an item';
    if (!form.qtyReturned || Number(form.qtyReturned) <= 0) e.qtyReturned = 'Enter a valid quantity';
    if (!form.reason) e.reason = 'Select a reason';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const item = selectedItem;
    const newReturn = {
      id: `RET-${String(returns.length + 1).padStart(3, '0')}`,
      date: form.dateReturned,
      itemId: item.id,
      itemName: item.name,
      qtyReturned: Number(form.qtyReturned),
      reason: form.reason,
      supplier: form.supplier,
      creditAmount: Number(form.creditAmount) || 0,
      returnedBy: form.returnedBy || 'Lab Staff',
      notes: form.notes,
    };
    setReturns(prev => [newReturn, ...prev]);
    setSuccess(`✓ Return ${newReturn.id} recorded — ${form.qtyReturned} ${item.unit}(s) of "${item.name}"`);
    setForm({ ...emptyForm, dateReturned: today });
    setTimeout(() => setSuccess(''), 5000);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-black flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <Undo className="text-[#055b38]" />
          Stock Returns
        </h1>
        <p className="text-slate-500 text-sm mt-1">Record items returned to suppliers. Stock is adjusted accordingly.</p>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2">
          <CheckCircle fontSize="small" /> {success}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-5">
        <h2 className="font-bold text-slate-700 dark:text-slate-200">Return Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Item *</label>
            <select value={form.itemId} onChange={e => handleChange('itemId', e.target.value)}
              className={`w-full border ${errors.itemId ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'} rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800`}>
              <option value="">— Select item —</option>
              {STOCK_ITEMS.map(i => (
                <option key={i.id} value={i.id}>{i.name} ({i.category})</option>
              ))}
            </select>
            {errors.itemId && <p className="text-red-500 text-xs mt-1">{errors.itemId}</p>}
            {selectedItem && (
              <p className="text-xs text-slate-400 mt-1">Current stock: <strong>{selectedItem.currentQty} {selectedItem.unit}</strong></p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Date Returned *</label>
            <input type="date" value={form.dateReturned} onChange={e => handleChange('dateReturned', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Qty Returned *</label>
            <input type="number" min="1" value={form.qtyReturned} onChange={e => handleChange('qtyReturned', e.target.value)}
              className={`w-full border ${errors.qtyReturned ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'} rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800`}
              placeholder="Number of units returned" />
            {errors.qtyReturned && <p className="text-red-500 text-xs mt-1">{errors.qtyReturned}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Reason *</label>
            <select value={form.reason} onChange={e => handleChange('reason', e.target.value)}
              className={`w-full border ${errors.reason ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'} rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800`}>
              <option value="">— Select reason —</option>
              {RETURN_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Supplier</label>
            <input value={form.supplier} onChange={e => handleChange('supplier', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Credit Amount (KES)</label>
            <input type="number" min="0" step="0.01" value={form.creditAmount} onChange={e => handleChange('creditAmount', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder="Expected credit/refund" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Returned By</label>
            <input value={form.returnedBy} onChange={e => handleChange('returnedBy', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder="Staff name" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Notes</label>
          <textarea value={form.notes} onChange={e => handleChange('notes', e.target.value)} rows={2}
            className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800 resize-none"
            placeholder="Additional details or reference numbers…" />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => setForm({ ...emptyForm, dateReturned: today })}
            className="px-5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Clear
          </button>
          <button type="submit" className="px-6 py-2 bg-[#055b38] text-white rounded-xl text-sm font-bold hover:bg-[#044a2e] transition-colors shadow-sm flex items-center gap-2">
            <Undo fontSize="small" /> Record Return
          </button>
        </div>
      </form>

      {/* Returns Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-bold text-slate-700 dark:text-slate-200 text-sm">Returns History ({returns.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
              <tr>
                {['Return #', 'Date', 'Item', 'Qty', 'Reason', 'Supplier', 'Credit (KES)', 'By'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {returns.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-slate-400 text-sm">No returns recorded.</td></tr>
              )}
              {returns.map(r => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-amber-600 font-bold">{r.id}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{new Date(r.date).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100">{r.itemName}</td>
                  <td className="px-4 py-3 font-bold text-slate-700 dark:text-slate-300">{r.qtyReturned}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.reason}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.supplier}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">{r.creditAmount ? r.creditAmount.toLocaleString('en-KE') : '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{r.returnedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
