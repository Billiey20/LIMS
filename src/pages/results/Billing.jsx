import React, { useState } from 'react';
import { 
  Receipt, 
  Search, 
  Person, 
  PointOfSale, 
  PendingActions,
  LocalHospital
} from '@mui/icons-material';

export default function Billing() {
  const [activeTab, setActiveTab] = useState('Not Yet Billed'); // 'Not Yet Billed', 'Waiting for Payment', 'Completed Payment'
  const [selectedPatient, setSelectedPatient] = useState(null);

  const tabs = ['Not Yet Billed', 'Waiting for Payment', 'Completed Payment'];

  // Mock data
  const patientsData = {
    'Not Yet Billed': [
      { 
        id: 'PT-29401', 
        name: 'John Doe', 
        amount: 14500,
        tests: [
          { name: 'Comprehensive Metabolic Panel', price: 8500 },
          { name: 'Lipid Panel', price: 4500 },
          { name: 'Phlebotomy Service Fee', price: 1500 }
        ]
      },
      { 
        id: 'PT-24119', 
        name: 'Sarah Smith', 
        amount: 8500,
        tests: [
          { name: 'Complete Blood Count', price: 7000 },
          { name: 'Sample Handling', price: 1500 }
        ]
      }
    ],
    'Waiting for Payment': [
      { 
        id: 'PT-33012', 
        name: 'Michael Brown', 
        amount: 22000,
        tests: [
          { name: 'Thyroid Panel', price: 12000 },
          { name: 'Urinalysis', price: 3000 },
          { name: 'Consultation Fee', price: 7000 }
        ]
      }
    ],
    'Completed Payment': [
      { 
        id: 'PT-10521', 
        name: 'Emma Wilson', 
        amount: 11000,
        tests: [
          { name: 'Blood Glucose', price: 2000 },
          { name: 'Hemoglobin A1c', price: 7500 },
          { name: 'Processing Fee', price: 1500 }
        ]
      }
    ]
  };

  const activePatients = patientsData[activeTab] || [];

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
  };

  const getActionButtonText = () => {
    if (activeTab === 'Not Yet Billed') return 'Bill Patient';
    if (activeTab === 'Waiting for Payment') return 'Confirm Payment';
    if (activeTab === 'Completed Payment') return 'Review Payment';
    return '';
  };

  const handleAction = () => {
    if (!selectedPatient) return;
    alert(`${getActionButtonText()} for ${selectedPatient.name}`);
    if (activeTab === 'Completed Payment') {
       window.location.href = '/dispatch';
    }
  };

  return (
    <div className="p-4 md:p-8 w-full min-h-screen flex flex-col space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <h1 className="text-2xl font-bold font-sans">Billing</h1>
      </div>

      {/* Horizontal Tabs */}
      <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setSelectedPatient(null);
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
          </button>
        ))}
      </div>

      {/* Two Pane Layout */}
      <div className="flex-1 flex gap-6 min-h-0 items-start">
        
        {/* Left Pane: Patients List (1/3) */}
        <div className="w-1/3 min-w-[320px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm sticky top-8 max-h-[calc(100vh-250px)]">
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 mx-1" fontSize="small" />
                <input 
                  type="text"
                  placeholder="Search patients..."
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#055b38] transition-all"
                />
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 scrollbar-none">
            {activePatients.length > 0 ? (
              activePatients.map((pt) => (
                <button
                  key={pt.id}
                  onClick={() => handlePatientSelect(pt)}
                  className={`w-full p-4 text-left transition-colors flex justify-between items-center ${
                    selectedPatient?.id === pt.id 
                    ? 'bg-[#055b38]/5 border-r-4 border-[#055b38]' 
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] uppercase shrink-0 ${
                       selectedPatient?.id === pt.id ? 'bg-[#055b38] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {pt.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{pt.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono uppercase leading-none">{pt.id}</p>
                    </div>
                  </div>
                  <div className="text-[#055b38] font-bold text-sm">
                    Ksh {pt.amount.toLocaleString()}
                  </div>
                </button>
              ))
            ) : (
              <div className="p-12 text-center text-slate-400 space-y-2">
                <PendingActions fontSize="large" className="opacity-20" />
                <p className="text-sm">No patients in this queue</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Bill Detail (2/3) - Grows Downwards */}
        <div className="flex-1 w-2/3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm">
          {selectedPatient ? (
            <>
              {/* COMPACT HEADER: Name (ID) on one line */}
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                <div className="flex items-center gap-2">
                   <Person className="text-[#055b38] text-xl" />
                   <h2 className="text-lg font-bold">
                      {selectedPatient.name} <span className="font-mono text-slate-400 text-sm font-normal ml-1">({selectedPatient.id})</span>
                   </h2>
                </div>
                <div className="bg-[#055b38]/10 text-[#055b38] px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-[#055b38]/20">
                   {activeTab}
                </div>
              </div>

              {/* TEST LIST: Grow downwards */}
              <div className="p-6 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">Invoice Breakdown</h3>
                <div className="divide-y divide-slate-50 dark:divide-slate-800">
                  {selectedPatient.tests.map((test, index) => (
                    <div key={index} className="flex justify-between items-center py-4">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300">
                            <LocalHospital fontSize="small" />
                         </div>
                         <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{test.name}</p>
                      </div>
                      <p className="font-bold text-slate-900 dark:text-slate-100 uppercase text-xs">Ksh {test.price.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* COMPACT FOOTER: Total and Action on one line */}
              <div className="p-6 mt-auto border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-wider">Grand Total:</span>
                  <span className="text-2xl font-black text-[#055b38]">Ksh {selectedPatient.amount.toLocaleString()}</span>
                </div>
                
                <button 
                  onClick={handleAction}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 px-6 rounded-lg font-black text-xs uppercase tracking-widest shadow-md shadow-emerald-900/10 transition-all flex items-center justify-center gap-2"
                >
                  <PointOfSale fontSize="inherit" />
                  {getActionButtonText()}
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-20 text-slate-400 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                 <Receipt fontSize="large" className="opacity-20" />
              </div>
              <p className="text-sm font-medium">Select a patient to view their itemized bill</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
