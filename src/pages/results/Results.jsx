import React, { useState } from 'react';
import { Search, FilterList, Close, Biotech } from '@mui/icons-material';

export default function Results() {
  const [activeTab, setActiveTab] = useState('Pending Review'); // 'Pending Review', 'Reviewed', 'Validated'
  
  // Results states arrays
  const [pendingResults, setPendingResults] = useState([
    { id: 'PT-29401', name: 'John Doe', test: 'Comprehensive Metabolic Panel', dateTime: '14 Mar 2026, 09:15 AM' },
    { id: 'PT-24119', name: 'Sarah Smith', test: 'Lipid Panel', dateTime: '14 Mar 2026, 10:30 AM' }
  ]);
  
  const [reviewedResults, setReviewedResults] = useState([
    { id: 'PT-33012', name: 'Michael Brown', test: 'Complete Blood Count', dateTime: '14 Mar 2026, 11:05 AM' }
  ]);
  
  const [validatedResults, setValidatedResults] = useState([
    { id: 'PT-10521', name: 'Emma Wilson', test: 'Thyroid Panel', dateTime: '14 Mar 2026, 08:20 AM' }
  ]);

  // Modal 
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  const tabs = ['Pending Review', 'Reviewed', 'Validated'];

  // Action Handlers
  const handleAction = (item) => {
    if (activeTab === 'Pending Review') {
       setSelectedResult(item);
       setIsReviewOpen(true);
    } else if (activeTab === 'Reviewed') {
       alert(`Validating results for ${item.name}...`);
       // Move to Validated array
       setReviewedResults(reviewedResults.filter(r => r.id !== item.id));
       setValidatedResults([...validatedResults, item]);
    } else if (activeTab === 'Validated') {
       alert(`Submitting final report for ${item.name}...`);
       // Remove from system (completed)
       setValidatedResults(validatedResults.filter(r => r.id !== item.id));
    }
  };

  const completeReview = () => {
    // Move from Pending to Reviewed
    setPendingResults(pendingResults.filter(r => r.id !== selectedResult.id));
    setReviewedResults([...reviewedResults, selectedResult]);
    setIsReviewOpen(false);
    setSelectedResult(null);
  };

  // Determine which dataset to show
  const getActiveData = () => {
    switch(activeTab) {
      case 'Pending Review': return pendingResults;
      case 'Reviewed': return reviewedResults;
      case 'Validated': return validatedResults;
      default: return [];
    }
  };

  const getActionButtonText = () => {
    switch(activeTab) {
      case 'Pending Review': return 'Review';
      case 'Reviewed': return 'Validate';
      case 'Validated': return 'Submit';
      default: return 'Action';
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold">Results</h1>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        
        {/* Horizontal Navigation Menu */}
        <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800">
           {tabs.map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`pb-4 font-bold text-sm transition-colors relative ${
                 activeTab === tab 
                   ? 'text-[#055b38]' 
                   : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
               }`}
             >
               {tab}
               {/* Active Indicator Line */}
               {activeTab === tab && (
                 <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#055b38] rounded-t-full"></div>
               )}
             </button>
           ))}
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
            <input 
              type="text" 
              placeholder="Search by Patient name or the test..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-[#055b38] outline-none text-sm"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 text-slate-500 font-medium text-sm whitespace-nowrap">
              <FilterList fontSize="small" />
            </div>
            <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-[#055b38] outline-none text-sm w-full md:w-auto min-w-[150px]">
              <option value="last-hour">Last hour</option>
              <option value="last-3-hours">Last 3 hours</option>
              <option value="last-24-hours">Last 24 hrs</option>
              <option value="last-week">Last week</option>
            </select>
          </div>
        </div>

        {/* Results Table */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto">
           <table className="w-full text-left text-sm min-w-[800px]">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                 <tr>
                    <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Patient ID</th>
                    <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Patient Name</th>
                    <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Test</th>
                    <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Date and Time</th>
                    <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 text-right">Action</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                 {getActiveData().map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                       <td className="px-4 py-4 font-mono text-slate-500 text-xs">
                          {row.id}
                       </td>
                       <td className="px-4 py-4 font-bold text-slate-800 dark:text-slate-100">
                          {row.name}
                       </td>
                       <td className="px-4 py-4 font-medium text-slate-700 dark:text-slate-300">
                          {row.test}
                       </td>
                       <td className="px-4 py-4 text-slate-500 text-xs">
                          {row.dateTime}
                       </td>
                       <td className="px-4 py-4 text-right">
                           <button 
                             onClick={() => handleAction(row)}
                             className="text-emerald-700 dark:text-emerald-500 hover:bg-emerald-700 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-slate-900 font-semibold text-xs border border-emerald-700/30 dark:border-emerald-500/30 px-4 py-2 rounded transition-colors bg-emerald-700/5 dark:bg-emerald-500/5"
                           >
                             {getActionButtonText()}
                           </button>
                       </td>
                    </tr>
                 ))}
                 
                 {getActiveData().length === 0 && (
                   <tr>
                     <td colSpan="5" className="text-center py-8 text-slate-500">No records found for {activeTab}.</td>
                   </tr>
                 )}
              </tbody>
           </table>
        </div>

      </div>

      {/* Review Modal Placeholder */}
      {isReviewOpen && selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800 bg-[#055b38]/10 shrink-0">
                <h3 className="font-bold text-lg text-[#055b38]">Review Results: {selectedResult.test}</h3>
                <button onClick={() => { setIsReviewOpen(false); setSelectedResult(null); }} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <Close fontSize="small" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto">
                 <div className="mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <p className="text-sm font-bold">{selectedResult.name} <span className="font-mono text-slate-400 font-normal">({selectedResult.id})</span></p>
                    <p className="text-xs text-slate-500">Captured: {selectedResult.dateTime}</p>
                 </div>

                 <div className="text-center py-12 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg mb-6 bg-slate-50 dark:bg-slate-800/30">
                    <Biotech className="text-slate-400 mb-2" fontSize="large" />
                    <p className="text-sm font-medium text-slate-500">Lab Results Form Placeholder</p>
                    <p className="text-xs text-slate-400 mt-1">Detailed parameter inputs will be integrated here.</p>
                 </div>
              </div>
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-4 shrink-0 bg-slate-50 dark:bg-slate-800/50">
                <button onClick={() => { setIsReviewOpen(false); setSelectedResult(null); }} className="px-6 py-2 border border-slate-300 dark:border-slate-600 rounded-lg font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                   Cancel 
                </button>
                <button onClick={completeReview} className="px-6 py-2 bg-emerald-700 text-white rounded-lg font-bold hover:bg-emerald-800 transition-colors shadow-sm">
                   Mark as Reviewed
                </button>
              </div>
            </div>
        </div>
      )}

    </div>
  );
}
