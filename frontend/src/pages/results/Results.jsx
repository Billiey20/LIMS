import React, { useState } from 'react';
import { Search, FilterList, Close, Biotech } from '@mui/icons-material';
import ResultEntryTable from '../../components/ResultEntryTable';
import { findTestDef } from '../../data/testDefinitions';

import api from '../../lib/api';

export default function Results() {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('lims_results_tab') || 'Awaiting Results';
  });

  React.useEffect(() => {
    localStorage.setItem('lims_results_tab', activeTab);
  }, [activeTab]);

  const [pendingResults, setPendingResults] = useState([]);
  const [reviewedResults, setReviewedResults] = useState([]);
  const [validatedResults, setValidatedResults] = useState([]);

  React.useEffect(() => {
    fetchResultsQueue();
  }, []);

  const fetchResultsQueue = async () => {
    try {
      const { data } = await api.get('/lab/requests');
      
      const pending = [];
      const reviewed = [];
      const validated = [];

      data.forEach(req => {
        req.tests.forEach(rt => {
           // Skip tests that aren't in a results-oriented status
           if (!['awaiting_results', 'awaiting_review', 'awaiting_validation'].includes(rt.status)) return;

           const item = {
             id: rt.id, // requested_test_id
             patientId: req.patient?.patient_id || 'Unknown',
             name: `${req.patient?.first_name || ''} ${req.patient?.last_name || ''}`,
             test: rt.test?.name || 'Unknown Test',
             dateTime: new Date(req.created_at).toLocaleString(),
             status: rt.status
           };

           if (rt.status === 'awaiting_results') pending.push(item);
           if (rt.status === 'awaiting_review') reviewed.push(item);
           if (rt.status === 'awaiting_validation') validated.push(item);
        });
      });

      setPendingResults(pending);
      setReviewedResults(reviewed);
      setValidatedResults(validated);
    } catch (err) {
      console.error('Failed to fetch results queue', err);
    }
  };

  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = ['Awaiting Results', 'Awaiting Review', 'Awaiting Validation'];

  const handleAction = async (item) => {
    try {
      if (activeTab === 'Awaiting Results') {
        setSelectedResult(item);
        setIsReviewOpen(true);
      } else if (activeTab === 'Awaiting Review') {
        await api.post(`/lab/results/${item.id}/review`);
        setReviewedResults(reviewedResults.filter(r => r.id !== item.id));
        setValidatedResults([...validatedResults, { ...item, status: 'awaiting_validation' }]);
      } else if (activeTab === 'Awaiting Validation') {
        await api.post(`/lab/results/${item.id}/validate`);
        setValidatedResults(validatedResults.filter(r => r.id !== item.id));
      }
    } catch (err) {
      console.error('Failed to change status in backend', err);
      alert('Failed action.');
    }
  };

  const completeReview = async (resultsObj) => {
    try {
      // resultsObj is { testName: { value, units, flag }, ... } from ResultEntryTable
      if (resultsObj && Object.keys(resultsObj).length > 0) {
        const mappedResults = Object.entries(resultsObj).map(([testName, r]) => ({
          parameter_name: testName,
          value: r.value,
          units: r.units || '',
          flag: r.flag || 'normal',
        }));
        await api.post(`/lab/results/${selectedResult.id}`, { results: mappedResults });
      }
      setPendingResults(pendingResults.filter(r => r.id !== selectedResult.id));
      setReviewedResults([...reviewedResults, { ...selectedResult, status: 'awaiting_review' }]);
      setIsReviewOpen(false);
      setSelectedResult(null);
    } catch (err) {
      console.error('Failed to submit results', err);
      alert('Failed to submit results. Check console.');
    }
  };

  const getActiveData = () => {
    let data;
    switch (activeTab) {
      case 'Awaiting Results': data = pendingResults; break;
      case 'Awaiting Review': data = reviewedResults; break;
      case 'Awaiting Validation': data = validatedResults; break;
      default: data = [];
    }
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();
    return data.filter(r =>
      (r.name || '').toLowerCase().includes(q) ||
      (r.test || '').toLowerCase().includes(q) ||
      String(r.id || '').toLowerCase().includes(q)
    );
  };

  const getActionButtonText = () => {
    switch (activeTab) {
      case 'Awaiting Results': return 'Enter Results';
      case 'Awaiting Review': return 'Validate';
      case 'Awaiting Validation': return 'Submit Report';
      default: return 'Action';
    }
  };

  const testDef = selectedResult ? findTestDef(selectedResult.test) : null;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold">Results Entry</h1>
        <div className="flex gap-2 text-xs text-slate-500">
          <span className="px-2 py-1 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 font-semibold">{pendingResults.length} Pending</span>
          <span className="px-2 py-1 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 font-semibold">{reviewedResults.length} Reviewed</span>
          <span className="px-2 py-1 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 font-semibold">{validatedResults.length} Validated</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">

        {/* Tabs */}
        <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`pb-4 font-bold text-sm transition-colors relative ${activeTab === tab ? 'text-[#055b38]' : 'text-slate-500 hover:text-slate-700'}`}>
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#055b38] rounded-t-full" />}
            </button>
          ))}
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by patient name, test, or ID…"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-[#055b38] outline-none text-sm" />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <FilterList fontSize="small" className="text-slate-500" />
            <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-[#055b38] outline-none text-sm min-w-[150px]">
              <option>Last hour</option>
              <option>Last 3 hours</option>
              <option>Last 24 hrs</option>
              <option>Last week</option>
            </select>
          </div>
        </div>

        {/* Queue Table */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Patient ID</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Patient Name</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Test Ordered</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Date & Time</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {getActiveData().map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-4 font-mono text-slate-500 text-xs">{row.id}</td>
                  <td className="px-4 py-4 font-bold text-slate-800 dark:text-slate-100">{row.name}</td>
                  <td className="px-4 py-4 font-medium text-slate-700 dark:text-slate-300">{row.test}</td>
                  <td className="px-4 py-4 text-slate-500 text-xs">{row.dateTime}</td>
                  <td className="px-4 py-4 text-right">
                    <button onClick={() => handleAction(row)}
                      className="text-emerald-700 dark:text-emerald-500 hover:bg-emerald-700 hover:text-white font-semibold text-xs border border-emerald-700/30 px-4 py-2 rounded-lg transition-colors bg-emerald-700/5">
                      {getActionButtonText()}
                    </button>
                  </td>
                </tr>
              ))}
              {getActiveData().length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-slate-400">
                    <Biotech className="mb-2 text-slate-300" fontSize="large" />
                    <p>No records found for {activeTab}.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Results Entry Modal ── */}
      {isReviewOpen && selectedResult && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-5xl my-4 border border-slate-200 dark:border-slate-800 flex flex-col animate-in zoom-in-95 duration-200">

            {/* Modal header */}
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-800 bg-[#055b38]/5 rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-black text-lg text-[#055b38]">{selectedResult.test}</h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedResult.name}</span>
                  <span className="font-mono text-slate-400 ml-2">({selectedResult.id})</span>
                  <span className="ml-4 text-xs">{selectedResult.dateTime}</span>
                </p>
              </div>
              <button onClick={() => { setIsReviewOpen(false); setSelectedResult(null); }}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors">
                <Close fontSize="small" />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-5 overflow-y-auto max-h-[75vh]">
              {testDef ? (
                <ResultEntryTable
                  testDef={testDef}
                  onSave={completeReview}
                  onCancel={() => { setIsReviewOpen(false); setSelectedResult(null); }}
                />
              ) : (
                /* Fallback for tests not yet in registry */
                <div className="space-y-4">
                  <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-xl text-sm text-amber-700">
                    No template found for "<strong>{selectedResult.test}</strong>". Enter free-text results below.
                  </div>
                  <textarea rows={8}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-[#055b38]/40 outline-none"
                    placeholder="Enter results here…" />
                  <div className="flex justify-end gap-3">
                    <button onClick={() => { setIsReviewOpen(false); setSelectedResult(null); }}
                      className="px-5 py-2 border border-slate-300 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                      Cancel
                    </button>
                    <button onClick={() => completeReview({})}
                      className="px-6 py-2 bg-[#055b38] text-white rounded-xl text-sm font-bold hover:bg-[#044a2e] transition-colors">
                      Mark as Reviewed
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
