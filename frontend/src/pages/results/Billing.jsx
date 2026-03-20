import React, { useState, useEffect } from 'react';
import { 
  Receipt, 
  Search, 
  Person, 
  PointOfSale, 
  PendingActions,
  LocalHospital,
  Payment
} from '@mui/icons-material';
import api from '../../lib/api';

export default function Billing() {
  const [activeTab, setActiveTab] = useState('Not Yet Billed'); 
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const tabs = ['Not Yet Billed', 'Awaiting Payment', 'Completed Payment'];

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/billing/invoices');
      setInvoices(data || []);
      // If an invoice is currently selected, refresh its data
      if (selectedInvoice) {
        const updated = (data || []).find(i => i.id === selectedInvoice.id);
        setSelectedInvoice(updated || null);
      }
    } catch (err) {
      console.error('Failed to load invoices:', err);
    } finally {
      setLoading(false);
    }
  };

  const activeInvoices = invoices.filter(inv => {
    // Filter by tab
    if (activeTab === 'Not Yet Billed' && inv.status !== 'pending') return false;
    if (activeTab === 'Awaiting Payment' && inv.status !== 'partial') return false;
    if (activeTab === 'Completed Payment' && inv.status !== 'paid') return false;

    // Filter by search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const patientName = `${inv.patient?.first_name} ${inv.patient?.last_name}`.toLowerCase();
      if (!patientName.includes(term) && !inv.invoice_number.toLowerCase().includes(term) && !inv.patient?.patient_id.toLowerCase().includes(term)) {
        return false;
      }
    }

    return true;
  });

  const getActionButtonText = () => {
    if (activeTab === 'Not Yet Billed') return isProcessing ? 'Processing...' : 'Process Payment';
    if (activeTab === 'Awaiting Payment') return isProcessing ? 'Processing...' : 'Process Balance';
    if (activeTab === 'Completed Payment') return 'View Receipt';
    return '';
  };

  const handleAction = async () => {
    if (!selectedInvoice) return;

    if (activeTab === 'Completed Payment') {
       window.location.href = '/dispatch';
       return;
    }

    if (!paymentMethod) {
       alert('Please select a payment method.');
       return;
    }

    setIsProcessing(true);
    const amountDue = Number(selectedInvoice.total) - Number(selectedInvoice.amount_paid);

    try {
      await api.post('/billing/payments', {
        invoice_id: selectedInvoice.id,
        amount: amountDue,
        payment_method: paymentMethod,
        reference_number: referenceNumber
      });
      
      alert(`Payment of Ksh ${amountDue.toLocaleString()} processed successfully!`);
      setPaymentMethod('');
      setReferenceNumber('');
      fetchInvoices();
    } catch (err) {
      alert('Failed to process payment');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-4 md:p-8 w-full min-h-screen flex flex-col space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div>
          <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
            <Receipt className="text-[#055b38]" /> Billing Console
          </h1>
          <p className="text-sm text-slate-500 mt-1">Manage patient invoices and process payments natively.</p>
        </div>
      </div>

      {/* Horizontal Tabs */}
      <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setSelectedInvoice(null);
              setPaymentMethod('');
            }}
            className={`pb-4 font-bold text-sm transition-colors relative ${
              activeTab === tab 
                ? 'text-[#055b38]' 
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#055b38] rounded-t-full"></div>
            )}
            <span className="ml-2 bg-slate-100 dark:bg-slate-800 text-xs px-2 py-0.5 rounded-full">
              {invoices.filter(i => {
                if (tab === 'Not Yet Billed') return i.status === 'pending';
                if (tab === 'Awaiting Payment') return i.status === 'partial';
                if (tab === 'Completed Payment') return i.status === 'paid';
                return false;
              }).length}
            </span>
          </button>
        ))}
      </div>

      {/* Two Pane Layout */}
      <div className="flex-1 flex gap-6 min-h-0 items-start">
        
        {/* Left Pane: Invoices List (1/3) */}
        <div className="w-1/3 min-w-[320px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm sticky top-8 max-h-[calc(100vh-250px)]">
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 mx-1" fontSize="small" />
                <input 
                  type="text"
                  placeholder="Search invoice or patient..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#055b38] transition-all"
                />
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 scrollbar-none">
            {loading ? (
              <div className="p-12 text-center text-slate-400 text-sm">Loading invoices...</div>
            ) : activeInvoices.length > 0 ? (
              activeInvoices.map((inv) => {
                const ptName = `${inv.patient?.first_name} ${inv.patient?.last_name}`;
                return (
                  <button
                    key={inv.id}
                    onClick={() => setSelectedInvoice(inv)}
                    className={`w-full p-4 text-left transition-colors flex justify-between items-center ${
                      selectedInvoice?.id === inv.id 
                      ? 'bg-[#055b38]/5 border-r-4 border-[#055b38]' 
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex gap-3 items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] uppercase shrink-0 ${
                         selectedInvoice?.id === inv.id ? 'bg-[#055b38] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}>
                        {ptName.split(' ').map(n => n?.[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{ptName}</p>
                        <p className="text-[10px] text-slate-500 font-mono uppercase leading-none">{inv.invoice_number}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[#055b38] font-bold text-sm">
                        Ksh {Number(inv.total).toLocaleString()}
                      </div>
                      {Number(inv.amount_paid) > 0 && Number(inv.amount_paid) < Number(inv.total) && (
                        <div className="text-[10px] text-amber-600 font-bold uppercase mt-0.5">Bal: Ksh {(Number(inv.total) - Number(inv.amount_paid)).toLocaleString()}</div>
                      )}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="p-12 text-center text-slate-400 space-y-2">
                <PendingActions fontSize="large" className="opacity-20" />
                <p className="text-sm">No invoices in this queue</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Bill Detail (2/3) - Grows Downwards */}
        <div className="flex-1 w-2/3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm">
          {selectedInvoice ? (
            <>
              {/* COMPACT HEADER: Name (ID) on one line */}
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                <div className="flex items-center gap-2">
                   <Person className="text-[#055b38] text-xl" />
                   <h2 className="text-lg font-bold">
                      {selectedInvoice.patient?.first_name} {selectedInvoice.patient?.last_name} 
                      <span className="font-mono text-slate-400 text-sm font-normal ml-2">({selectedInvoice.invoice_number})</span>
                   </h2>
                </div>
                <div className="flex gap-2">
                  {selectedInvoice.status === 'paid' ? (
                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-emerald-200">Fully Paid</span>
                  ) : selectedInvoice.status === 'partial' ? (
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-amber-200">Partial Pay</span>
                  ) : (
                    <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-rose-200">Unpaid</span>
                  )}
                </div>
              </div>

              {/* TEST LIST: Grow downwards */}
              <div className="p-6 pb-2 min-h-[150px]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex justify-between">
                  <span>Invoice Breakdown</span>
                  <span>Date: {new Date(selectedInvoice.created_at).toLocaleDateString()}</span>
                </h3>
                <div className="divide-y divide-slate-50 dark:divide-slate-800">
                  {selectedInvoice.request?.requested_tests?.length > 0 ? (
                    selectedInvoice.request.requested_tests.map((rt, index) => (
                      <div key={index} className="flex justify-between items-center py-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 px-2 -mx-2 rounded transition-colors">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600">
                              <LocalHospital fontSize="small" />
                           </div>
                           <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{rt.test?.name}</p>
                        </div>
                        <p className="font-bold text-slate-900 dark:text-slate-100 uppercase text-xs tracking-wider">Ksh {Number(rt.test?.price || 0).toLocaleString()}</p>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-sm text-slate-400">
                       No individual tests are attached to this invoice record.
                    </div>
                  )}
                </div>
              </div>
              
              <div className="px-6 py-4 flex flex-col border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/10">
                 <div className="flex justify-between py-1 text-sm font-semibold text-slate-500"><span>Subtotal:</span> <span>Ksh {Number(selectedInvoice.subtotal).toLocaleString()}</span></div>
                 {Number(selectedInvoice.discount) > 0 && <div className="flex justify-between py-1 text-sm text-amber-600"><span>Discount:</span> <span>- Ksh {Number(selectedInvoice.discount).toLocaleString()}</span></div>}
                 <div className="flex justify-between py-1 text-sm font-semibold text-slate-500"><span>Amount Paid:</span> <span className={`${Number(selectedInvoice.amount_paid)>0?'text-emerald-600':''}`}>Ksh {Number(selectedInvoice.amount_paid).toLocaleString()}</span></div>
              </div>

              {/* COMPACT FOOTER: Actions */}
              <div className="p-6 mt-auto border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex flex-col gap-4 rounded-b-xl">
                
                {activeTab !== 'Completed Payment' && (
                  <div className="flex flex-col gap-2 p-4 bg-white dark:bg-slate-900 border border-[#055b38]/20 rounded-xl shadow-sm">
                    <h4 className="text-xs font-bold text-[#055b38] uppercase mb-1 flex items-center gap-1"><Payment fontSize="small" /> Record Payment</h4>
                    <div className="flex gap-4 items-end">
                      <div className="flex-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Payment Method</label>
                        <select 
                          value={paymentMethod} 
                          onChange={e => setPaymentMethod(e.target.value)}
                          className="w-full border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-sm outline-none focus:border-[#055b38] bg-white dark:bg-slate-800"
                        >
                          <option value="">-- Select Method --</option>
                          <option value="Cash">Cash</option>
                          <option value="Insurance">Insurance</option>
                          <option value="Bank">Bank Transfer</option>
                          <option value="Mpesa">M-Pesa</option>
                          <option value="Airtel">Airtel Money</option>
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Reference No. (Optional)</label>
                        <input 
                          type="text" 
                          placeholder="Transaction ID / Receipt"
                          value={referenceNumber}
                          onChange={e => setReferenceNumber(e.target.value)}
                          className="w-full border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-sm outline-none focus:border-[#055b38] bg-white dark:bg-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Balance Due:</span>
                    <span className="text-2xl font-black text-[#055b38]">Ksh {(Number(selectedInvoice.total) - Number(selectedInvoice.amount_paid)).toLocaleString()}</span>
                  </div>
                  
                  <button 
                    onClick={handleAction}
                    disabled={isProcessing}
                    className="bg-[#055b38] hover:bg-[#044a2d] disabled:opacity-50 text-white py-2.5 px-6 rounded-lg font-black text-xs uppercase tracking-widest shadow-md shadow-emerald-900/20 transition-all flex items-center justify-center gap-2"
                  >
                    <PointOfSale fontSize="inherit" />
                    {getActionButtonText()}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-20 text-slate-400 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                 <Receipt fontSize="large" className="opacity-20" />
              </div>
              <p className="text-sm font-medium">Select an invoice to view its detailed breakdown and process payment</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
