import React, { useState } from 'react';
import { 
  Search, PersonSearch, FilterList, Event, FolderShared, MoreVert,
  AssignmentInd, Publish, MedicalInformation, AccountCircle,
  Add, Biotech, Person, MonitorHeart, Assignment, FileOpen
} from '@mui/icons-material';

export default function PatientsCenter() {
  const [activeView, setActiveView] = useState('search'); // 'search', 'register', 'profile'
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Mock initial data
  const patients = [
    {
      id: 'PT-29401',
      name: 'John Doe',
      initials: 'JD',
      dob: '12 May 1978',
      age: '47yo',
      gender: 'Male',
      phone: '+1 (555) 019-2810',
      encounters: 14,
      lastVisit: '10 Mar 2026',
      bloodGroup: 'O+',
      physician: 'Dr. Sarah Chen',
      allergy: 'Penicillin',
      status: 'Verified',
      bgColor: 'bg-slate-100 dark:bg-slate-800',
      textColor: 'text-slate-500'
    },
    {
      id: 'PT-24119',
      name: 'Johnnie Smith',
      initials: 'JS',
      dob: '03 Nov 1982',
      age: '43yo',
      gender: 'Male',
      phone: '+1 (555) 001-9922',
      encounters: 2,
      lastVisit: '15 Jun 2024',
      status: 'Active',
      bgColor: 'bg-[#055b38]/10',
      textColor: 'text-[#055b38]'
    }
  ];

  /* -------------------------------
     SEARCH VIEW
  ---------------------------------*/
  const renderSearchView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-end pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <PersonSearch className="text-[#055b38]" />
            Search Patients
          </h1>
        </div>
        <button 
          onClick={() => setActiveView('register')}
          className="bg-[#055b38] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[#044a2d] transition-colors"
        >
          <Add fontSize="small" />
          New Patient
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fontSize="small" />
            <input 
              type="text" 
              placeholder="Search by Patient Name, ID, National ID, or Phone..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-[#055b38] outline-none text-sm"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 text-slate-500 font-medium text-sm whitespace-nowrap">
              <FilterList fontSize="small" />
            </div>
            <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-[#055b38] outline-none text-sm w-full md:w-auto">
              <option value="all">All (Time)</option>
              <option value="today">Today</option>
              <option value="week">This week</option>
              <option value="month">This month</option>
            </select>
            <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-3 focus:ring-2 focus:ring-[#055b38] outline-none text-sm w-full md:w-auto">
              <option value="all">All (Status)</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
            <button className="bg-[#055b38] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#044a2d] transition-colors shadow-sm text-sm whitespace-nowrap w-full md:w-auto">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
          <h3 className="font-semibold text-sm text-slate-600 dark:text-slate-300">{patients.length} Matches Found</h3>
        </div>
        
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {patients.map((pt, idx) => (
            <div key={idx} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex gap-4">
                <div className={`w-12 h-12 ${pt.bgColor} ${pt.textColor} rounded-full flex items-center justify-center font-bold text-xl uppercase shrink-0`}>
                  {pt.initials}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-lg font-bold">{pt.name}</h4>
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400 font-mono">{pt.id}</span>
                  </div>
                  <p className="text-sm text-slate-500 mb-2">DOB: {pt.dob} ({pt.age}) • {pt.gender} • {pt.phone}</p>
                  <div className="flex gap-3 text-xs">
                    <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400"><FolderShared fontSize="inherit" /> {pt.encounters} Encounters</span>
                    <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400"><Event fontSize="inherit" /> Last Visit: {pt.lastVisit}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 text-sm font-semibold self-end md:self-center">
                <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  Order Test
                </button>
                <button 
                  onClick={() => { setSelectedPatient(pt); setActiveView('profile'); }}
                  className="px-4 py-2 bg-[#055b38]/10 text-[#055b38] rounded-lg hover:bg-[#055b38]/20 transition-colors"
                >
                  View Profile
                </button>
                <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                  <MoreVert />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  /* -------------------------------
     REGISTRATION VIEW
  ---------------------------------*/
  const renderRegistrationView = () => (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <AssignmentInd className="text-[#055b38]" />
            Patient Registration
          </h1>
          <p className="text-slate-500 text-sm mt-1">Create a new comprehensive patient file.</p>
        </div>
        <button 
          onClick={() => setActiveView('search')}
          className="text-slate-500 hover:text-[#055b38] transition-colors text-sm font-semibold flex items-center gap-1"
        >
          ← Back to Search
        </button>
      </div>
      
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-8">
         <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 text-[#055b38]">
               <AccountCircle fontSize="small" />
               Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">First Name <span className="text-red-500">*</span></label>
                 <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" placeholder="Enter first name..." />
               </div>
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Last Name <span className="text-red-500">*</span></label>
                 <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" placeholder="Enter last name..." />
               </div>
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">National ID / Passport <span className="text-red-500">*</span></label>
                 <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" placeholder="Enter ID number..." />
               </div>
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Mobile Number <span className="text-red-500">*</span></label>
                 <input type="tel" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" placeholder="+1 (555) 000-0000" />
               </div>
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Date of Birth <span className="text-red-500">*</span></label>
                 <input type="date" required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" />
               </div>
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Gender <span className="text-red-500">*</span></label>
                 <select required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none">
                   <option value="">Select Gender</option>
                   <option value="male">Male</option>
                   <option value="female">Female</option>
                   <option value="other">Other</option>
                 </select>
               </div>
            </div>
         </section>
         
         <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 text-[#055b38]">
               <MedicalInformation fontSize="small" />
               Clinical Data
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Blood Group</label>
                 <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none">
                   <option>Select Type</option>
                   <option>A+</option><option>A-</option>
                   <option>B+</option><option>B-</option>
                   <option>AB+</option><option>AB-</option>
                   <option>O+</option><option>O-</option>
                 </select>
               </div>
               <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Known Allergies</label>
                 <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" placeholder="e.g. Penicillin, Peanuts..." />
               </div>
               <div className="col-span-full">
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Medical History / Notes</label>
                 <textarea rows="4" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#055b38] outline-none" placeholder="Enter relevant history..."></textarea>
               </div>
            </div>
         </section>
         
         <div className="flex justify-end pt-6 border-t border-slate-200 dark:border-slate-800">
           <button className="bg-[#055b38] text-white px-8 py-3 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-[#044a2d] transition-colors">
              <Publish fontSize="small" />
              Register Patient
           </button>
         </div>
      </div>
    </div>
  );

  /* -------------------------------
     PROFILE/ENTRY VIEW
  ---------------------------------*/
  const renderProfileView = () => {
    if (!selectedPatient) return null;
    return (
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Person className="text-[#055b38]" />
              Patient Profile & Clinical Info
            </h1>
          </div>
          <button 
            onClick={() => { setActiveView('search'); setSelectedPatient(null); }}
            className="text-slate-500 hover:text-[#055b38] transition-colors text-sm font-semibold flex items-center gap-1"
          >
            ← Back to Search
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500">Quick Actions</h3>
              <div className="space-y-2">
                  <button className="w-full text-left px-4 py-3 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors border-l-2 border-transparent hover:border-[#055b38]">
                    <Assignment fontSize="small" className="text-[#055b38]" />
                    Print Wristband / Barcode
                  </button>
                  <button className="w-full text-left px-4 py-3 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors border-l-2 border-transparent hover:border-[#055b38]">
                    <FileOpen fontSize="small" className="text-[#055b38]" />
                    Upload Documents
                  </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold">{selectedPatient.name}</h2>
                  <span className="px-3 py-1 bg-emerald-100 text-[#055b38] border border-[#055b38]/20 text-xs font-bold rounded-full uppercase">
                    {selectedPatient.status || 'Active'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 text-sm">
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Patient ID</p>
                    <p className="font-semibold">{selectedPatient.id}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Date of Birth</p>
                    <p className="font-semibold text-slate-700 dark:text-slate-300">{selectedPatient.dob}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Blood Group</p>
                    <p className="font-semibold text-red-500">{selectedPatient.bloodGroup || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Primary Physician</p>
                    <p className="font-semibold text-slate-700 dark:text-slate-300">{selectedPatient.physician || 'N/A'}</p>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="font-semibold mb-4 text-sm flex items-center gap-2">
                    <MonitorHeart fontSize="small" className="text-red-500" />
                    Clinical History & Notes
                  </h3>
                  {selectedPatient.allergy && (
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/50 rounded-lg text-sm text-amber-800 dark:text-amber-200 mb-4">
                      <strong>Allergy Alert:</strong> Patient is severely allergic to {selectedPatient.allergy}.
                    </div>
                  )}
                  <div className="space-y-4">
                    <div className="flex gap-4 p-4 border border-slate-100 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="mt-1">
                          <Biotech className="text-[#055b38]" />
                        </div>
                        <div className="w-full">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-semibold text-sm">Comprehensive Metabolic Panel</p>
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md text-slate-500">Requested</span>
                          </div>
                          <p className="text-xs text-slate-500 mb-2">Requested by: Dr. Sarah Chen (Internal Medicine)</p>
                          <p className="text-xs font-medium text-slate-400 bg-slate-50 dark:bg-slate-800/50 inline-block px-2 py-1 rounded">2 hours ago</p>
                        </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 relative">
      <div className="animate-in fade-in duration-300">
        {activeView === 'search' && renderSearchView()}
        {activeView === 'register' && renderRegistrationView()}
        {activeView === 'profile' && renderProfileView()}
      </div>
    </div>
  );
}
