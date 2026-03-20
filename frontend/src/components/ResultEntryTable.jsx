import React, { useState, useMemo } from 'react';
import { Flag } from '@mui/icons-material';

// ─── Flag logic ──────────────────────────────────────────────────────────────
function computeFlag(row, value) {
  if (!value || value === '' || value === '—') return null;
  if (row.refType === 'exact') {
    const v = value.toLowerCase().trim();
    const acceptable = row.refValues.map(r => r.toLowerCase().trim());
    return acceptable.includes(v) ? null : 'ABN';
  }
  if (row.refType === 'range') {
    const n = parseFloat(value);
    if (isNaN(n)) return null;
    if (n < row.refMin) return 'L';
    if (n > row.refMax) return 'H';
    return null;
  }
  return null;
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function FlagBadge({ flag }) {
  if (!flag) return <span className="text-slate-300 text-xs">—</span>;
  const cls = flag === 'H'
    ? 'bg-red-100 text-red-700 border-red-300'
    : flag === 'L'
      ? 'bg-blue-100 text-blue-700 border-blue-300'
      : 'bg-amber-100 text-amber-700 border-amber-300';
  return (
    <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded border text-xs font-bold ${cls}`}>
      <Flag sx={{ fontSize: 10 }} />
      {flag}
    </span>
  );
}

function ResultInput({ rowDef, value, onChange }) {
  const base = "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 text-sm focus:ring-2 focus:ring-[#055b38]/40 outline-none transition-all";
  if (rowDef.inputType === 'select') {
    return (
      <select value={value} onChange={e => onChange(e.target.value)} className={base}>
        {rowDef.options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  }
  if (rowDef.inputType === 'textarea') {
    return (
      <textarea rows={2} value={value} onChange={e => onChange(e.target.value)}
        className={`${base} resize-none`} />
    );
  }
  if (rowDef.inputType === 'readonly') {
    return <span className="text-sm text-slate-500 italic">{value}</span>;
  }
  return (
    <input
      type={rowDef.inputType === 'number' ? 'number' : 'text'}
      value={value}
      onChange={e => onChange(e.target.value)}
      step="any"
      className={base}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ResultEntryTable({ testDef, onSave, onCancel }) {
  // Build initial state: { rowIndex: value }
  const initialValues = useMemo(() => {
    const map = {};
    testDef.rows.forEach((r, i) => {
      if (r.type === 'row' || r.type === 'subrow') map[i] = r.defaultValue ?? '';
    });
    return map;
  }, [testDef]);

  const [values, setValues] = useState(initialValues);

  const setValue = (idx, val) => setValues(prev => ({ ...prev, [idx]: val }));

  const handleSave = () => {
    const results = {};
    testDef.rows.forEach((r, i) => {
      if ((r.type === 'row' || r.type === 'subrow') && r.test) {
        results[r.test] = { value: values[i], units: r.units, flag: computeFlag(r, values[i]) };
      }
    });
    onSave?.(results);
  };

  const flagCount = useMemo(() => {
    let c = 0;
    testDef.rows.forEach((r, i) => {
      if ((r.type === 'row' || r.type === 'subrow') && computeFlag(r, values[i])) c++;
    });
    return c;
  }, [values, testDef]);

  return (
    <div className="w-full">
      {/* Flag summary banner */}
      {flagCount > 0 && (
        <div className="mb-3 px-3 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-xs text-red-700 dark:text-red-300 font-semibold flex items-center gap-2">
          <Flag sx={{ fontSize: 14 }} />
          {flagCount} out-of-range result{flagCount > 1 ? 's' : ''} detected — highlighted in red below
        </div>
      )}

      {/* Table */}
      <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden text-sm">
        {/* Header */}
        <div className="grid bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 font-bold text-xs uppercase tracking-wide text-slate-500"
          style={{ gridTemplateColumns: '2fr 2fr 1fr 0.6fr 1.4fr' }}>
          <div className="px-3 py-2.5">Test</div>
          <div className="px-3 py-2.5">Result</div>
          <div className="px-3 py-2.5">Units</div>
          <div className="px-3 py-2.5">Flag</div>
          <div className="px-3 py-2.5">Reference Interval</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {testDef.rows.map((rowDef, idx) => {
            if (rowDef.type === 'category') {
              return (
                <div key={idx} className="bg-[#055b38]/5 dark:bg-[#055b38]/10 px-3 py-2 col-span-5">
                  <span className="text-xs font-black uppercase tracking-widest text-[#055b38]">{rowDef.label}</span>
                </div>
              );
            }

            const val = values[idx] ?? '';
            const flag = computeFlag(rowDef, val);
            const flagged = !!flag;

            return (
              <div key={idx}
                className={`grid items-center transition-colors
                  ${flagged
                    ? 'bg-red-50 dark:bg-red-900/15 border-l-4 border-red-500'
                    : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/30'}
                  ${rowDef.type === 'subrow' ? 'opacity-95' : ''}`}
                style={{ gridTemplateColumns: '2fr 2fr 1fr 0.6fr 1.4fr' }}>

                {/* Test name */}
                <div className={`px-3 py-2 ${rowDef.type === 'subrow' ? 'pl-7 text-slate-500 italic' : 'font-medium text-slate-700 dark:text-slate-200'}`}>
                  {rowDef.test}
                </div>

                {/* Result — editable */}
                <div className="px-2 py-1.5">
                  <ResultInput rowDef={rowDef} value={val} onChange={v => setValue(idx, v)} />
                </div>

                {/* Units */}
                <div className="px-3 py-2 text-slate-500 text-xs">{rowDef.units || '—'}</div>

                {/* Flag */}
                <div className="px-3 py-2"><FlagBadge flag={flag} /></div>

                {/* Reference Interval */}
                <div className="px-3 py-2 text-slate-500 text-xs">{rowDef.refLabel || '—'}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center pt-4 mt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="text-xs text-slate-400">
          {flagCount > 0
            ? <span className="text-red-600 font-semibold">{flagCount} abnormal result{flagCount > 1 ? 's' : ''}</span>
            : <span className="text-emerald-600 font-semibold">All results within range</span>}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onCancel}
            className="px-5 py-2 border border-slate-300 dark:border-slate-600 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button type="button" onClick={handleSave}
            className="px-6 py-2 bg-[#055b38] text-white rounded-xl text-sm font-bold hover:bg-[#044a2e] transition-colors shadow-sm">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
