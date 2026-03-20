import React, { useState } from 'react';
import { Science, Biotech, Search, Healing, Close } from '@mui/icons-material';

import api from '../../lib/api';

export default function LabRequests() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const { data } = await api.get('/lab/requests');
      
      // Flatten the data: A single lab_request might have multiple requested_tests
      const formatted = [];
      data.forEach(req => {
        req.tests.forEach(rt => {
           formatted.push({
             id: rt.id, // using requested_test id for actions
             requestId: req.request_number,
             patientId: req.patient?.patient_id || 'Unknown',
             patient: `${req.patient?.first_name || ''} ${req.patient?.last_name || ''}`,
             test: rt.test?.name || 'Unknown Test',
             sample: rt.test?.sample_type || 'Unknown Sample',
             status: rt.status === 'pending' ? 'Waiting for Sample' 
                   : rt.status === 'processing' ? 'Testing' 
                   : rt.status === 'completed' ? 'Ready for review' : rt.status
           });
        });
      });
      setRequests(formatted);
    } catch (err) {
      console.error('Failed to fetch requests', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Modal states
  const [activeModal, setActiveModal] = useState(null); // 'sample-collection', 'reject-reason', 'enter-results'
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  const updateRequestStatus = async (id, newStatus) => {
    try {
      if (newStatus === 'Testing') {
         await api.post(`/lab/samples/${id}/collect`);
      }
      
      // Update UI optimistically
      setRequests(requests.map(req =>
        req.id === id ? { ...req, status: newStatus } : req
      ));
      closeModal();
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Failed to update status in backend.');
    }
  };

  const openModal = (type, req) => {
    setSelectedRequest(req);
    setActiveModal(type);
    setRejectReason(null);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedRequest(null);
    setRejectReason("");
  };

  const handleRejectSubmit = () => {
    if (!rejectReason) return;
    // For now, if rejected, it stays in 'Waiting for Sample' but you could transition to 'Rejected'
    alert(`Sample rejected. Reason: ${rejectReason}`);
    closeModal();
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Lab Requests
          </h1>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[800px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Patient ID</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Patient's Name</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">The test</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">Sample</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 text-center">Status</th>
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-4 font-mono text-slate-500 text-xs">
                    {req.patientId}
                  </td>
                  <td className="px-4 py-4 font-bold text-slate-800 dark:text-slate-100">
                    {req.patient}
                  </td>
                  <td className="px-4 py-4 font-medium text-slate-700 dark:text-slate-300">{req.test}</td>
                  <td className="px-4 py-4 flex items-center gap-2 mt-1">
                    <div className={`w-3 h-3 rounded-full border border-slate-300 ${req.sample.includes('Red') ? 'bg-red-600' : 'bg-purple-600'}`}></div>
                    {req.sample}
                  </td>
                  <td className="px-4 py-4 text-center">
                    {req.status === 'Waiting for Sample' && (
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        Waiting for Sample
                      </span>
                    )}
                    {req.status === 'Testing' && (
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        Testing
                      </span>
                    )}
                    {req.status === 'Ready for review' && (
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        Ready for review
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-right">
                    {req.status === 'Waiting for Sample' && (
                      <button
                        onClick={() => openModal('sample-collection', req)}
                        className="text-emerald-700 dark:text-emerald-500 hover:bg-emerald-700 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-slate-900 font-semibold text-xs border border-emerald-700/30 dark:border-emerald-500/30 px-3 py-1.5 rounded transition-colors bg-emerald-700/5 dark:bg-emerald-500/5"
                      >
                        Sample Collected
                      </button>
                    )}
                    {req.status === 'Testing' && (
                      <button
                        onClick={() => openModal('enter-results', req)}
                        className="text-emerald-700 dark:text-emerald-500 hover:bg-emerald-700 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-slate-900 font-semibold text-xs border border-emerald-700/30 dark:border-emerald-500/30 px-3 py-1.5 rounded transition-colors bg-emerald-700/5 dark:bg-emerald-500/5"
                      >
                        Test Completed
                      </button>
                    )}
                    {req.status === 'Ready for review' && (
                      <button
                        onClick={() => alert(`Submitting ${req.test} for review!`)}
                        className="text-emerald-700 dark:text-emerald-500 hover:bg-emerald-700 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-slate-900 font-semibold text-xs border border-emerald-700/30 dark:border-emerald-500/30 px-3 py-1.5 rounded transition-colors bg-emerald-700/5 dark:bg-emerald-500/5"
                      >
                        Submit for Review
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-slate-500">No lab requests currently in queue.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODALS OVERLAY */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">

          {/* 1. Sample Collection Decision Modal */}
          {activeModal === 'sample-collection' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <h3 className="font-bold text-lg text-[#055b38]">Sample Assessment</h3>
                <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <Close fontSize="small" />
                </button>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 font-medium">
                  Are you accepting the collected sample for <span className="font-bold text-slate-900 dark:text-white">{selectedRequest?.patient}'s</span> {selectedRequest?.test}?
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => openModal('reject-reason', selectedRequest)}
                    className="flex-1 py-2.5 border border-red-200 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-colors"
                  >
                    Reject Sample
                  </button>
                  <button
                    onClick={() => updateRequestStatus(selectedRequest.id, 'Testing')}
                    className="flex-1 py-2.5 bg-[#055b38] text-white font-bold rounded-lg hover:bg-[#044a2d] transition-colors shadow-sm"
                  >
                    Accept Sample
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 1b. Reject Reason Modal */}
          {activeModal === 'reject-reason' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in slide-in-from-right-4 duration-200 border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800 bg-red-50 dark:bg-red-900/20">
                <h3 className="font-bold text-lg text-red-600">Reject Sample</h3>
                <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <Close fontSize="small" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Reason for Rejection</label>
                  <select
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                  >
                    <option value="" disabled>Select a reason...</option>
                    <option value="Hemolyzed">Hemolyzed</option>
                    <option value="Insufficient Volume">Insufficient Volume</option>
                    <option value="Clotted">Clotted</option>
                    <option value="Wrong Tube Collected">Wrong Tube Collected</option>
                    <option value="Labeling Error">Labeling Error</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button onClick={closeModal} className="px-4 py-2 text-slate-500 hover:text-slate-700 font-medium text-sm">Cancel</button>
                  <button
                    onClick={handleRejectSubmit}
                    disabled={!rejectReason}
                    className="px-6 py-2 bg-red-600 disabled:bg-red-300 text-white font-bold rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                  >
                    Confirm Rejection
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. Enter Results Placeholder Modal */}
          {activeModal === 'enter-results' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
              <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800 bg-[#055b38]/10">
                <h3 className="font-bold text-lg text-[#055b38]">Enter Results</h3>
                <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <Close fontSize="small" />
                </button>
              </div>
              <div className="p-6">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 mb-6 border border-slate-200 dark:border-slate-700">
                  <p className="font-bold text-sm mb-1">{selectedRequest?.patient}</p>
                  <p className="text-xs text-slate-500">{selectedRequest?.test}</p>
                </div>

                <div className="text-center py-8">
                  <Biotech className="text-[#055b38] opacity-50 mb-3" sx={{ fontSize: 40 }} />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    (Dynamic results entry form goes here)
                  </p>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    onClick={() => updateRequestStatus(selectedRequest.id, 'Ready for review')}
                    className="px-6 py-2.5 bg-[#055b38] text-white font-bold rounded-lg hover:bg-[#044a2d] transition-colors shadow-sm w-full"
                  >
                    Save & Complete
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
