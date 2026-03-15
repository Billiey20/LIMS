import React, { useState } from 'react';
import { 
  CheckCircle, 
  Search, 
  Visibility, 
  Close
} from '@mui/icons-material';

export default function Dispatch() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Mock data for Dispatch
  const dispatchData = [
    {
      id: 'PT-29401',
      name: 'John Doe',
      age: 34,
      email: 'john.doe@example.com',
      phone: '+254 712 345 678',
      tests: ['Comprehensive Metabolic Panel', 'Lipid Panel'],
      results: 'Entered',
      payment: 'Paid'
    },
    {
      id: 'PT-24119',
      name: 'Sarah Smith',
      age: 29,
      email: 's.smith@mail.com',
      phone: '+254 722 987 654',
      tests: ['Complete Blood Count'],
      results: 'Entered',
      payment: 'Paid'
    },
    {
      id: 'PT-33012',
      name: 'Michael Brown',
      age: 45,
      email: 'mbrown82@provider.net',
      phone: '+254 733 111 222',
      tests: ['Thyroid Panel', 'Urinalysis', 'Glucose'],
      results: 'Entered',
      payment: 'Paid'
    }
  ];

  const handlePreview = (patient) => {
    setSelectedPatient(patient);
    setIsPreviewOpen(true);
  };

  return (
    <div className="p-4 md:p-8 w-full min-h-screen flex flex-col space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <h1 className="text-2xl font-bold">Dispatch</h1>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Table Header / Search Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex justify-between items-center">
           <div className="relative w-full max-w-md">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
             <input 
               type="text" 
               placeholder="Search by Patient ID or Name..." 
               className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#055b38] transition-all"
             />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-6 py-4">Patient ID</th>
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Age (Yrs)</th>
                <th className="px-6 py-4">Contacts</th>
                <th className="px-6 py-4">Tests</th>
                <th className="px-6 py-4">Results</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {dispatchData.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-400 text-xs">
                    {row.id}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-100">
                    {row.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium">
                    {row.age}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-0.5">
                      <div className="text-xs text-slate-500">
                        {row.email}
                      </div>
                      <div className="text-xs text-slate-500">
                        {row.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">
                      {row.tests[0]}
                      {row.tests.length > 1 && <span className="text-slate-400 ml-1">...</span>}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter">
                      {row.results}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                       <span className="font-bold text-slate-700 dark:text-slate-300">{row.payment}</span>
                       <CheckCircle className="text-emerald-500 text-sm" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => handlePreview(row)}
                      className="bg-emerald-700/5 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-700/30 px-4 py-1.5 rounded font-bold text-xs transition-colors flex items-center gap-1.5 mx-auto"
                    >
                      <Visibility className="text-inherit" fontSize="inherit" />
                      Preview
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal Placeholder */}
      {isPreviewOpen && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-4xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800 bg-[#055b38]/10 shrink-0">
                <h3 className="font-bold text-lg text-[#055b38]">Preview Results: {selectedPatient.name}</h3>
                <button onClick={() => setIsPreviewOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <Close fontSize="small" />
                </button>
              </div>
              <div className="p-8 overflow-y-auto bg-slate-50 dark:bg-slate-950 flex flex-col items-center">
                  {/* Mock Report Sheet */}
                  <div className="w-full max-w-[210mm] bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 p-12 min-h-[400px]">
                      <div className="flex justify-between border-b-2 border-[#055b38] pb-6 mb-8">
                         <div>
                            <h2 className="text-xl font-black text-[#055b38]">BIOPASSION DIAGNOSTICS</h2>
                            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Medical Laboratory Report</p>
                         </div>
                         <div className="text-right text-[10px] text-slate-400 space-y-0.5">
                            <p>Ref: LAB-{selectedPatient.id}</p>
                            <p>Date: {new Date().toLocaleDateString()}</p>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-8 mb-12">
                         <div className="space-y-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Patient Details</p>
                            <p className="font-bold text-sm">{selectedPatient.name}</p>
                            <p className="text-xs text-slate-500">Age: {selectedPatient.age}</p>
                            <p className="text-xs text-slate-500">ID: {selectedPatient.id}</p>
                         </div>
                         <div className="space-y-1 text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Request Summary</p>
                            <p className="text-xs font-bold">{selectedPatient.tests.join(', ')}</p>
                            <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center justify-end gap-1">
                               <CheckCircle fontSize="inherit" /> Payment Confirmed
                            </p>
                         </div>
                      </div>

                      <div className="text-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded">
                         <p className="text-slate-400 text-sm font-medium italic">Detailed medical values will be formatted here.</p>
                      </div>
                  </div>
              </div>
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-4 shrink-0 bg-white dark:bg-slate-900">
                <button onClick={() => setIsPreviewOpen(false)} className="px-6 py-2 border border-slate-300 dark:border-slate-600 rounded-lg font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm">
                   Close Preview
                </button>
                <button className="px-6 py-2 bg-emerald-700 text-white rounded-lg font-bold hover:bg-emerald-800 transition-colors shadow-sm text-sm">
                   Dispatch Report
                </button>
              </div>
            </div>
        </div>
      )}
    </div>
  );
}
