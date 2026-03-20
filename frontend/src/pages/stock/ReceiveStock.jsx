import React, { useState } from 'react';
import { AddShoppingCart, CheckCircle, ReceiptLong } from '@mui/icons-material';
import { STOCK_ITEMS, PURCHASES } from '../../data/stockItems';

const today = new Date().toISOString().split('T')[0];

const emptyForm = {
  itemId: '',
  qtyReceived: '',
  lotNumber: '',
  expiryDate: '',
  supplier: '',
  unitCost: '',
  dateReceived: today,
  receivedBy: '',
  notes: '',
};

export default function ReceiveStock() {
  const [form, setForm] = useState(emptyForm);
  const [receipts, setReceipts] = useState(PURCHASES);
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  const selectedItem = STOCK_ITEMS.find(i => String(i.id) === String(form.itemId));

  const handleChange = (field, value) => {
    setForm(prev => {
      const next = { ...prev, [field]: value };
      // Auto-fill supplier & cost when item selected
      if (field === 'itemId') {
        const item = STOCK_ITEMS.find(i => String(i.id) === String(value));
        if (item) {
          next.supplier = item.supplier || '';
          next.unitCost = String(item.unitCost || '');
        }
      }
      return next;
    });
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.itemId) e.itemId = 'Select an item';
    if (!form.qtyReceived || Number(form.qtyReceived) <= 0) e.qtyReceived = 'Enter a valid quantity';
    if (!form.dateReceived) e.dateReceived = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const item = selectedItem;
    const newReceipt = {
      id: `PO-${String(receipts.length + 1).padStart(3, '0')}`,
      date: form.dateReceived,
      itemId: item.id,
      itemName: item.name,
      qtyReceived: Number(form.qtyReceived),
      lotNumber: form.lotNumber,
      expiryDate: form.expiryDate,
      supplier: form.supplier,
      unitCost: Number(form.unitCost) || item.unitCost,
      totalCost: (Number(form.unitCost) || item.unitCost) * Number(form.qtyReceived),
      receivedBy: form.receivedBy || 'Lab Staff',
      notes: form.notes,
    };
    setReceipts(prev => [newReceipt, ...prev]);
    setSuccess(`✓ Received ${form.qtyReceived} ${item.unit}(s) of "${item.name}" — ${newReceipt.id}`);
    setForm({ ...emptyForm, dateReceived: today });
    setTimeout(() => setSuccess(''), 5000);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-black flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <AddShoppingCart className="text-[#055b38]" />
          Receive Stock
        </h1>
        <p className="text-slate-500 text-sm mt-1">Record new stock arrivals. Quantities are added to the current inventory.</p>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2">
          <CheckCircle fontSize="small" /> {success}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-5">
        <h2 className="font-bold text-slate-700 dark:text-slate-200 text-base">Stock Receipt Details</h2>

        {/* Item + Date row */}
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
              <p className="text-xs text-slate-400 mt-1">Unit: <strong>{selectedItem.unit}</strong> | Current stock: <strong>{selectedItem.currentQty}</strong></p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Date Received *</label>
            <input type="date" value={form.dateReceived} onChange={e => handleChange('dateReceived', e.target.value)}
              className={`w-full border ${errors.dateReceived ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'} rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800`} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Qty Received *</label>
            <input type="number" min="1" value={form.qtyReceived} onChange={e => handleChange('qtyReceived', e.target.value)}
              className={`w-full border ${errors.qtyReceived ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'} rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800`}
              placeholder="e.g. 500" />
            {errors.qtyReceived && <p className="text-red-500 text-xs mt-1">{errors.qtyReceived}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Lot Number</label>
            <input value={form.lotNumber} onChange={e => handleChange('lotNumber', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder="e.g. GL-2501" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Expiry Date</label>
            <input type="date" value={form.expiryDate} onChange={e => handleChange('expiryDate', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Supplier</label>
            <input value={form.supplier} onChange={e => handleChange('supplier', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder="Supplier name" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Unit Cost (KES)</label>
            <input type="number" min="0" step="0.01" value={form.unitCost} onChange={e => handleChange('unitCost', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder="Cost per unit" />
            {form.qtyReceived && form.unitCost && (
              <p className="text-xs text-[#055b38] mt-1 font-semibold">Total: KES {(Number(form.qtyReceived) * Number(form.unitCost)).toLocaleString('en-KE')}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Received By</label>
            <input value={form.receivedBy} onChange={e => handleChange('receivedBy', e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800"
              placeholder="Staff name" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Notes</label>
          <textarea value={form.notes} onChange={e => handleChange('notes', e.target.value)} rows={2}
            className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#055b38]/30 outline-none bg-white dark:bg-slate-800 resize-none"
            placeholder="Optional remarks (e.g. invoice #, condition of delivery…)" />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => setForm({ ...emptyForm, dateReceived: today })}
            className="px-5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Clear
          </button>
          <button type="submit" className="px-6 py-2 bg-[#055b38] text-white rounded-xl text-sm font-bold hover:bg-[#044a2e] transition-colors shadow-sm flex items-center gap-2">
            <AddShoppingCart fontSize="small" /> Record Receipt
          </button>
        </div>
      </form>

      {/* Recent Receipts */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <ReceiptLong fontSize="small" className="text-slate-400" />
          <h2 className="font-bold text-slate-700 dark:text-slate-200 text-sm">Recent Receipts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
              <tr>
                {['PO #', 'Date', 'Item', 'Qty', 'Lot #', 'Expiry', 'Supplier', 'Unit Cost', 'Total (KES)', 'By'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {receipts.length === 0 && (
                <tr><td colSpan={10} className="px-4 py-10 text-center text-slate-400 text-sm">No receipts recorded yet.</td></tr>
              )}
              {receipts.map(r => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-[#055b38] font-bold">{r.id}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{new Date(r.date).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100">{r.itemName}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300 font-bold">{r.qtyReceived.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{r.lotNumber || '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.expiryDate ? new Date(r.expiryDate).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.supplier}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{r.unitCost?.toLocaleString('en-KE')}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">{r.totalCost?.toLocaleString('en-KE')}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{r.receivedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
