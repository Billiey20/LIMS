import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search, PersonSearch, FilterList, Event, FolderShared, MoreVert,
  AssignmentInd, Publish, MedicalInformation, AccountCircle,
  Add, Biotech, Person, MonitorHeart, Assignment, FileOpen,
  Vaccines, WaterDrop, Science, HealthAndSafety, Close,
} from '@mui/icons-material';

// ─── Lab Test Catalogue ─────────────────────────────────────────────────────
const LAB_TESTS = [
  { id: 'ptinr',    short: 'PT/INR',            full: 'Prothrombin Time / International Normalised Ratio',                    samples: ['citrate'] },
  { id: 'aptt',    short: 'APTT',               full: 'Activated Partial Thromboplastin Time',                               samples: ['citrate'] },
  { id: 'inr',     short: 'INR',                full: 'International Normalised Ratio (Standalone)',                          samples: ['citrate'] },
  { id: 'coag',    short: 'Coagulation Profile', full: 'Coagulation Profile (PT, APTT, TT, Fibrinogen)',                     samples: ['citrate'] },
  { id: 'ddimer',  short: 'D-Dimer',            full: 'D-Dimer (Fibrin Degradation Product)',                               samples: ['citrate'] },
  { id: 'fhg',     short: 'FHG/CBC',            full: 'Full Haemogram / Complete Blood Count',                              samples: ['edta'] },
  { id: 'hb',      short: 'Hb',                 full: 'Haemoglobin Estimation (HemoCue)',                                   samples: ['edta'] },
  { id: 'pbf',     short: 'PBF',                full: 'Peripheral Blood Film (Blood Morphology)',                           samples: ['edta'] },
  { id: 'bsmp',    short: 'BS for MPs',         full: 'Blood Slide for Malaria Parasites (Thick & Thin Film)',              samples: ['edta'] },
  { id: 'malardt', short: 'Malaria RDT',        full: 'Malaria Rapid Diagnostic Test (PF/PAN)',                             samples: ['edta'] },
  { id: 'bg',      short: 'Blood Group',        full: 'ABO & Rh(D) Blood Grouping & Crossmatch',                           samples: ['edta'] },
  { id: 'hbele',   short: 'Hb Electrophoresis', full: 'Haemoglobin Electrophoresis',                                       samples: ['edta'] },
  { id: 'bruce',   short: 'Brucella',           full: 'Brucella Antibody Test (Rose Bengal / Brucella Agglutination)',      samples: ['edta'] },
  { id: 'lft',     short: 'LFTs',               full: 'Liver Function Tests (Hepatic Profile)',                             samples: ['serum'] },
  { id: 'rft',     short: 'RFTs',               full: 'Renal Function Tests',                                              samples: ['serum'] },
  { id: 'uec',     short: 'UECs',               full: 'Urea, Electrolytes & Creatinine (Renal Function Profile)',           samples: ['serum'] },
  { id: 'lipid',   short: 'Lipid Profile',      full: 'Fasting Lipid Profile (Total Cholesterol, LDL, HDL, Triglycerides)', samples: ['serum'] },
  { id: 'rbs',     short: 'RBS',                full: 'Random Blood Sugar (Glucose)',                                      samples: ['serum'] },
  { id: 'fbs',     short: 'FBS',                full: 'Fasting Blood Sugar (Glucose)',                                     samples: ['serum'] },
  { id: 'crp',     short: 'CRP',                full: 'C-Reactive Protein (Quantitative)',                                 samples: ['serum'] },
  { id: 'rf',      short: 'RF',                 full: 'Rheumatoid Factor (Semi-quantitative)',                             samples: ['serum'] },
  { id: 'vdrl',    short: 'VDRL',               full: 'Venereal Disease Research Laboratory Test (Syphilis)',              samples: ['serum'] },
  { id: 'hbsag',   short: 'HBsAg',              full: 'Hepatitis B Surface Antigen',                                       samples: ['serum'] },
  { id: 'hcv',     short: 'HCV',                full: 'Hepatitis C Virus Antibody Test',                                   samples: ['serum'] },
  { id: 'hiv',     short: 'HIV 1&2',            full: 'HIV 1 & 2 Antibody Test (Rapid Algorithm)',                         samples: ['serum'] },
  { id: 'hormone', short: 'Hormone Profile',    full: 'Reproductive Hormone Profile (FSH, LH, Estradiol, Testosterone, Prolactin)', samples: ['serum'] },
  { id: 'pdtser',  short: 'PDT (Serum)',        full: 'Pregnancy Diagnostic Test – Serum bHCG (Quantitative)',             samples: ['serum'] },
  { id: 'igeall',  short: 'Total IgE',          full: 'Total Immunoglobulin E (Allergy Screening)',                        samples: ['serum'] },
  { id: 'widal',   short: 'SAT/Salmonella',     full: 'Salmonella Antibody Test (Widal Test)',                             samples: ['serum'] },
  { id: 'ua',      short: 'UA',                 full: 'Urinalysis (Urine Full Report)',                                    samples: ['urine'] },
  { id: 'ucs',     short: 'Urine C&S',          full: 'Urine Culture & Sensitivity',                                      samples: ['urine'] },
  { id: 'pdtpos',  short: 'PDT (Urine)',        full: 'Pregnancy Diagnostic Test – Urine bHCG',                            samples: ['urine'] },
  { id: 'tblam',   short: 'TB LAM',             full: 'Urinary Lipoarabinomannan Antigen (TB-LAM)',                        samples: ['urine'] },
  { id: 'toxu',    short: 'Toxicology (Urine)', full: 'Urine Drug Screen (Multi-Panel Toxicology)',                        samples: ['urine'] },
  { id: 'toxb',    short: 'Toxicology (Blood)', full: 'Blood Drug Screen (Quantitative Toxicology)',                       samples: ['serum'] },
  { id: 'stool',   short: 'Stool Analysis',     full: 'Stool Microscopy & General Examination',                            samples: ['stool'] },
  { id: 'hpyl',    short: 'H. pylori',          full: 'Helicobacter pylori Antigen Test (Stool)',                          samples: ['stool'] },
  { id: 'rota',    short: 'Rota/Adeno',         full: 'Rotavirus & Adenovirus Antigen Detection',                          samples: ['stool'] },
  { id: 'hvs',     short: 'HVS',                full: 'High Vaginal Swab Culture & Sensitivity',                           samples: ['hvs'] },
  { id: 'tv',      short: 'T.V.',               full: 'Trichomonas vaginalis Detection',                                   samples: ['hvs'] },
  { id: 'semen',   short: 'Semen Analysis',     full: 'Semen Analysis (Seminogram)',                                       samples: ['semen'] },
  { id: 'tbgx',    short: 'TB GeneXpert',       full: 'Mycobacterium tuberculosis – GeneXpert MTB/RIF',                    samples: ['sputum'] },
  { id: 'zntb',    short: 'ZN for TB',          full: 'Ziehl-Neelsen Smear for Acid-Fast Bacilli (AFB)',                   samples: ['sputum'] },
  { id: 'bcs',     short: 'Blood C&S',          full: 'Blood Culture & Sensitivity',                                       samples: ['culture_bottle'] },
  { id: 'dna',     short: 'DNA Paternity',      full: 'DNA Paternity Analysis',                                            samples: ['buccal', 'edta'] },
  { id: 'anc',     short: 'ANC Profile',        full: 'Antenatal Care Profile (Blood Group, Hb, VDRL, HIV, UA, HBsAg)',   samples: ['edta', 'serum', 'urine'] },
  { id: 'sti',     short: 'STI Panel',          full: 'STI Screening Panel (HIV 1&2, VDRL, UA, HBsAg, Gonorrhoea NAAT, Chlamydia NAAT)', samples: ['serum', 'urine', 'hvs'] },
  { id: 'sem',     short: 'Semen Analysis',     full: 'Semen Analysis (Seminogram)',                                       samples: ['semen'] },
];

// Deduplicate by id
const TESTS = Array.from(new Map(LAB_TESTS.map(t => [t.id, t])).values());

// ─── Sample Type Config ──────────────────────────────────────────────────────
const SAMPLE_CONFIG = {
  citrate:        { label: 'Citrate Plasma',       sublabel: 'Blue-top tube',       color: 'bg-blue-100 text-blue-700',    icon: '🔵' },
  edta:           { label: 'EDTA Whole Blood',      sublabel: 'Purple-top tube',     color: 'bg-purple-100 text-purple-700', icon: '🟣' },
  serum:          { label: 'Serum / SST',           sublabel: 'Plain / Gold tube',   color: 'bg-yellow-100 text-yellow-700', icon: '🟡' },
  urine:          { label: 'Midstream Urine',       sublabel: 'Urine container',     color: 'bg-amber-100 text-amber-700',  icon: '🟠' },
  stool:          { label: 'Stool Specimen',        sublabel: 'Stool container',     color: 'bg-orange-100 text-orange-700', icon: '🟤' },
  hvs:            { label: 'High Vaginal Swab',     sublabel: 'Charcoal swab',       color: 'bg-pink-100 text-pink-700',    icon: '🩷' },
  semen:          { label: 'Semen Specimen',        sublabel: 'Sterile container',   color: 'bg-slate-100 text-slate-600',  icon: '⚪' },
  sputum:         { label: 'Sputum Specimen',       sublabel: 'Sputum container',    color: 'bg-green-100 text-green-700',  icon: '🟢' },
  culture_bottle: { label: 'Blood Culture Bottle',  sublabel: 'Aerobic/Anaerobic',  color: 'bg-red-100 text-red-700',      icon: '🔴' },
  buccal:         { label: 'Buccal Swab',           sublabel: 'DNA collection',      color: 'bg-teal-100 text-teal-700',    icon: '🩵' },
};

import api from '../../lib/api';

export default function PatientsCenter() {
  const [activeView, setActiveView] = useState('search'); // 'search', 'register', 'profile'
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patients, setPatients] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch patients on component mount or view change
  useEffect(() => {
    if (activeView === 'search') {
      fetchPatients();
    }
  }, [activeView]);

  const fetchPatients = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/patients');
      // Map API response to UI shape
      const formatted = response.data.map(pt => ({
        id: pt.patient_id,
        db_id: pt.id, // Supabase UUID
        name: `${pt.first_name} ${pt.last_name}`,
        initials: `${pt.first_name?.[0] || ''}${pt.last_name?.[0] || ''}`,
        dob: new Date(pt.dob).toLocaleDateString(),
        age: calculateAge(pt.dob),
        gender: pt.gender,
        phone: pt.phone,
        encounters: 0, // In real app, derived from lab_requests count
        lastVisit: new Date(pt.registered_at).toLocaleDateString(),
        bloodGroup: 'Pending', 
        physician: 'N/A',
        allergy: null,
        status: 'Active',
        bgColor: 'bg-slate-100 dark:bg-slate-800',
        textColor: 'text-slate-500'
      }));
      setPatients(formatted);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateAge = (dobString) => {
    const today = new Date();
    const birthDate = new Date(dobString);
    let ageParam = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      ageParam--;
    }
    return ageParam >= 18 ? 'Adult' : ageParam + 'yo';
  };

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

  /* -----------------------------------------------------------------------
     REGISTRATION VIEW — Full 7-section redesign
  -------------------------------------------------------------------------*/
  const renderRegistrationView = () => <RegistrationForm onBack={() => setActiveView('search')} />;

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

// ─── Helper sub-components ────────────────────────────────────────────────────
function FormSection({ icon, title, children }) {
  return (
    <section>
      <h2 className="text-base font-bold mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 text-[#055b38]">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, required, children, hint }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5 tracking-wide">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

const INPUT = "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#055b38]/40 outline-none transition-all";
const SELECT = INPUT;

// ─── RegistrationForm ─────────────────────────────────────────────────────────
function RegistrationForm({ onBack }) {
  // Store dynamically fetched tests
  const [dbTests, setDbTests] = useState([]);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const { data } = await api.get('/tests');
        const formatted = data.map(t => ({
          id: t.id,
          short: t.code || t.name,
          full: t.name,
          samples: t.sample_type ? [t.sample_type.toLowerCase()] : ['edta']
        }));
        setDbTests(formatted);
      } catch (err) {
        console.error("Failed to load tests config:", err);
      }
    };
    fetchTests();
  }, []);

  // Section 1 – Basic Info
  const [firstName, setFirstName] = useState('');
  const [lastName,  setLastName]  = useState('');
  const [midName,   setMidName]   = useState('');

  // Section 2 – Demographics
  const [age,    setAge]    = useState('Adult');
  const [gender, setGender] = useState('');
  const [ageErr, setAgeErr] = useState('');

  // Section 3 – Contacts
  const [nationality, setNationality] = useState('Kenyan');
  const [nationalId,  setNationalId]  = useState('');
  const [phone,       setPhone]       = useState('');
  const [emailUser,   setEmailUser]   = useState('');
  const emailRef = useRef(null);

  // Section 4 – Other Details
  const [race,          setRace]          = useState('Black');
  const [religion,      setReligion]      = useState('Christian');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [occupation,    setOccupation]    = useState('');
  const [location,      setLocation]      = useState('');

  // Section 5 – Referral
  const [referral,    setReferral]    = useState('walkin');
  const [referredBy,  setReferredBy]  = useState('');

  // Section 6 – Diagnosis
  const [diagnosis, setDiagnosis] = useState('');

  // Section 7 – Lab Tests
  const [testSearch,    setTestSearch]    = useState('');
  const [selectedTests, setSelectedTests] = useState([]);
  const [showDropdown,  setShowDropdown]  = useState(false);
  const dropdownRef = useRef(null);

  // Auto-derive required sample types from selected tests
  const requiredSamples = useMemo(() => {
    const set = new Set();
    selectedTests.forEach(t => t.samples.forEach(s => set.add(s)));
    return [...set];
  }, [selectedTests]);

  // Filter tests for dropdown
  const filteredTests = useMemo(() => {
    const q = testSearch.toLowerCase();
    return dbTests.filter(t =>
      !selectedTests.find(s => s.id === t.id) &&
      (t.short.toLowerCase().includes(q) || t.full.toLowerCase().includes(q))
    );
  }, [testSearch, selectedTests, dbTests]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const addTest = (test) => {
    setSelectedTests(prev => [...prev, test]);
    setTestSearch('');
    setShowDropdown(false);
  };
  const removeTest = (id) => setSelectedTests(prev => prev.filter(t => t.id !== id));

  // Age validation
  const handleAgeChange = (v) => {
    setAge(v);
    const upper = v.trim().toLowerCase();
    if (upper === 'adult' || upper === 'child' || v === '') {
      setAgeErr('');
    } else if (isNaN(Number(v))) {
      setAgeErr('Enter "Adult", "Child", or a number');
    } else {
      setAgeErr('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const upper = age.trim().toLowerCase();
    if (upper !== 'adult' && upper !== 'child' && isNaN(Number(age))) {
      setAgeErr('Enter "Adult", "Child", or a numeric age');
      return;
    }
    
    // Fallback DOB calc if only age is provided
    let calculatedDob = new Date();
    if (!isNaN(Number(age))) {
      calculatedDob.setFullYear(calculatedDob.getFullYear() - Number(age));
    } else {
      calculatedDob.setFullYear(calculatedDob.getFullYear() - 30); // fallback for Adult
    }

    try {
      // 1. Create Patient
      const patientResponse = await api.post('/patients', {
        first_name: firstName,
        last_name: lastName,
        dob: calculatedDob.toISOString().split('T')[0],
        gender,
        phone,
        email: emailUser ? `${emailUser}@gmail.com` : null,
        address: location
      });

      const newPatient = patientResponse.data;

      // 1.5 Log the activity
      api.post('/dashboard/log', {
        activity_type: 'patient_registration',
        description: `Registered new patient: ${firstName} ${lastName}`,
        reference_id: newPatient.id
      }).catch(e => console.error('Failed to log activity:', e));

      // 2. If tests were selected, create Lab Request
      if (selectedTests.length > 0) {
        await api.post('/lab/requests', {
          patient_id: newPatient.id,
          priority: 'routine',
          clinical_notes: diagnosis,
          referring_physician: referredBy,
          tests: selectedTests.map(t => t.id)
        });
      }

      alert('Patient registered successfully!');
      onBack(); // Go back to search
    } catch (err) {
      console.error('Registration failed:', err);
      const backendError = err.response?.data?.error || err.message;
      alert(`Failed to register patient: ${backendError}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2 text-slate-800 dark:text-slate-100">
            <AssignmentInd className="text-[#055b38]" />
            New Patient Registration
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Fill in all required fields to create a patient record.</p>
        </div>
        <button onClick={onBack} className="text-slate-500 hover:text-[#055b38] transition-colors text-sm font-semibold">
          ← Back to Search
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* ── 1. Basic Information ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<AccountCircle fontSize="small" />} title="1. Basic Information">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field label="First Name" required>
                <input value={firstName} onChange={e => setFirstName(e.target.value)} required className={INPUT} placeholder="e.g. John" />
              </Field>
              <Field label="Last Name" required>
                <input value={lastName} onChange={e => setLastName(e.target.value)} required className={INPUT} placeholder="e.g. Kamau" />
              </Field>
              <Field label="Middle Name" hint="Optional">
                <input value={midName} onChange={e => setMidName(e.target.value)} className={INPUT} placeholder="e.g. Wanjiku" />
              </Field>
            </div>
          </FormSection>
        </div>

        {/* ── 2. Demographics ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<Person fontSize="small" />} title="2. Demographics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Age" required hint={ageErr || 'Accepts "Adult" (default), "Child", or a number'}>
                <input
                  value={age}
                  onChange={e => handleAgeChange(e.target.value)}
                  className={`${INPUT} ${ageErr ? 'border-red-400 ring-2 ring-red-200' : ''}`}
                  placeholder='Adult / Child / number'
                />
              </Field>
              <Field label="Gender" required>
                <select value={gender} onChange={e => setGender(e.target.value)} required className={SELECT}>
                  <option value="">— Select Gender —</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </Field>
            </div>
          </FormSection>
        </div>

        {/* ── 3. Contact Details ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<MedicalInformation fontSize="small" />} title="3. Contact Details">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Nationality selector */}
              <Field label="Nationality" required>
                <select value={nationality} onChange={e => setNationality(e.target.value)} className={SELECT}>
                  <option>Kenyan</option>
                  <option>Ugandan</option>
                  <option>Tanzanian</option>
                  <option>Ethiopian</option>
                  <option>Other</option>
                </select>
              </Field>
              {/* ID field label changes based on nationality */}
              <Field label={nationality === 'Kenyan' ? 'National ID' : 'Passport No.'}>
                <input value={nationalId} onChange={e => setNationalId(e.target.value)} className={INPUT}
                  placeholder={nationality === 'Kenyan' ? 'e.g. 12345678' : 'e.g. A12345678'} />
              </Field>
              <Field label="Phone Number" required>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required className={INPUT} placeholder="+254 7XX XXX XXX" />
              </Field>
              {/* Email — username-only entry, @gmail.com fixed */}
              <Field label="Email" hint="Only enter the username part — @gmail.com is pre-filled">
                <div className="flex w-full">
                  <input
                    ref={emailRef}
                    value={emailUser}
                    onChange={e => {
                      // strip any @ or domain the user might type
                      setEmailUser(e.target.value.replace(/@.*/, ''));
                    }}
                    className={`${INPUT} rounded-r-none border-r-0 flex-1`}
                    placeholder="username"
                    autoComplete="off"
                  />
                  <span className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-r-xl text-sm text-slate-500 font-medium whitespace-nowrap select-none">
                    @gmail.com
                  </span>
                </div>
              </Field>
            </div>
          </FormSection>
        </div>

        {/* ── 4. Other Details ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<HealthAndSafety fontSize="small" />} title="4. Other Details">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field label="Race">
                <select value={race} onChange={e => setRace(e.target.value)} className={SELECT}>
                  <option>Black</option>
                  <option>White</option>
                  <option>Asian</option>
                  <option>Arab</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Religion">
                <select value={religion} onChange={e => setReligion(e.target.value)} className={SELECT}>
                  <option>Christian</option>
                  <option>Muslim</option>
                  <option>Hindu</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Marital Status">
                <select value={maritalStatus} onChange={e => setMaritalStatus(e.target.value)} className={SELECT}>
                  <option value="">— Select —</option>
                  <option>Single</option>
                  <option>Married</option>
                  <option>Divorced</option>
                  <option>Widowed</option>
                </select>
              </Field>
              <Field label="Occupation" hint="Optional">
                <input value={occupation} onChange={e => setOccupation(e.target.value)} className={INPUT} placeholder="e.g. Teacher, Farmer…" />
              </Field>
              <Field label="Location / Town" hint="Optional">
                <input value={location} onChange={e => setLocation(e.target.value)} className={INPUT} placeholder="e.g. Nairobi, Kisumu…" />
              </Field>
            </div>
          </FormSection>
        </div>

        {/* ── 5. Referral Details ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<FolderShared fontSize="small" />} title="5. Referral Details">
            <div className="space-y-3">
              <div className="flex gap-4">
                {[
                  { val: 'walkin',   label: 'Walk-In' },
                  { val: 'referred', label: 'Referred' },
                ].map(opt => (
                  <label key={opt.val}
                    className={`flex items-center gap-2.5 cursor-pointer px-4 py-2.5 rounded-xl border transition-all text-sm font-medium
                      ${referral === opt.val
                        ? 'bg-[#055b38]/10 border-[#055b38]/40 text-[#055b38]'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600'}`}>
                    <input type="radio" name="referral" value={opt.val}
                      checked={referral === opt.val}
                      onChange={() => setReferral(opt.val)}
                      className="accent-[#055b38]" />
                    {opt.label}
                  </label>
                ))}
              </div>
              {referral === 'referred' && (
                <div className="animate-in fade-in duration-200">
                  <Field label="Referred By" hint="Name of doctor, clinic or facility">
                    <input value={referredBy} onChange={e => setReferredBy(e.target.value)}
                      className={INPUT} placeholder="e.g. Dr. Ochieng / Kenyatta Hospital" autoFocus />
                  </Field>
                </div>
              )}
            </div>
          </FormSection>
        </div>

        {/* ── 6. Provisional Diagnosis ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<Biotech fontSize="small" />} title="6. Provisional Diagnosis">
            <textarea
              value={diagnosis}
              onChange={e => setDiagnosis(e.target.value)}
              rows={3}
              className={`${INPUT} resize-none`}
              placeholder="e.g. ? Malaria, ? Typhoid, Hypertension follow-up…"
            />
          </FormSection>
        </div>

        {/* ── 7. Lab Request ── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <FormSection icon={<Science fontSize="small" />} title="7. Lab Request">
            <div className="space-y-4">

              {/* Search / filter input with dropdown */}
              <div ref={dropdownRef} className="relative">
                <div className="relative">
                  <Search fontSize="small" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={testSearch}
                    onChange={e => { setTestSearch(e.target.value); setShowDropdown(true); }}
                    onFocus={() => setShowDropdown(true)}
                    className={`${INPUT} pl-9`}
                    placeholder="Search tests… e.g. Malaria, FHG, HIV, LFTs"
                  />
                </div>

                {/* Dropdown list */}
                {showDropdown && filteredTests.length > 0 && (
                  <div className="absolute z-30 top-full mt-1.5 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl max-h-64 overflow-y-auto">
                    {filteredTests.map(test => (
                      <button
                        key={test.id}
                        type="button"
                        onMouseDown={() => addTest(test)}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#055b38]/5 dark:hover:bg-[#055b38]/10 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-none"
                      >
                        <span className="font-semibold text-[#055b38] text-sm">{test.short}</span>
                        <span className="text-slate-400 mx-1.5 text-xs">—</span>
                        <span className="text-slate-600 dark:text-slate-300 text-xs">{test.full}</span>
                      </button>
                    ))}
                  </div>
                )}
                {showDropdown && testSearch && filteredTests.length === 0 && (
                  <div className="absolute z-30 top-full mt-1.5 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl px-4 py-3 text-sm text-slate-400">
                    No matching tests found.
                  </div>
                )}
              </div>

              {/* Selected test pills */}
              {selectedTests.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Selected Tests ({selectedTests.length})</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTests.map(test => (
                      <span key={test.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#055b38]/10 text-[#055b38] border border-[#055b38]/20 rounded-full text-xs font-semibold">
                        {test.short}
                        <button type="button" onClick={() => removeTest(test.id)}
                          className="ml-0.5 hover:text-red-500 transition-colors">
                          <Close sx={{ fontSize: 13 }} />
                        </button>
                      </span>
                    ))}
                    <button type="button" onClick={() => setSelectedTests([])}
                      className="text-xs text-slate-400 hover:text-red-500 underline transition-colors ml-1">
                      Clear all
                    </button>
                  </div>
                </div>
              )}

              {/* Auto-matched samples */}
              {requiredSamples.length > 0 && (
                <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <WaterDrop sx={{ fontSize: 14 }} className="text-[#055b38]" />
                    Required Samples (Auto-matched)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {requiredSamples.map(sampleKey => {
                      const cfg = SAMPLE_CONFIG[sampleKey];
                      if (!cfg) return null;
                      return (
                        <div key={sampleKey}
                          className={`inline-flex flex-col items-start px-3 py-2 rounded-xl border ${cfg.color} border-current/20 text-[11px]`}>
                          <span className="font-bold text-xs">{cfg.icon} {cfg.label}</span>
                          <span className="opacity-70">{cfg.sublabel}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedTests.length === 0 && (
                <p className="text-xs text-slate-400 italic">No tests selected yet. Use the search box to add tests.</p>
              )}
            </div>
          </FormSection>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3 pt-2 pb-6">
          <button type="button" onClick={onBack}
            className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button type="submit"
            className="px-8 py-2.5 bg-[#055b38] text-white rounded-xl text-sm font-bold hover:bg-[#044a2e] transition-colors shadow-sm flex items-center gap-2">
            <Publish fontSize="small" />
            Register Patient
          </button>
        </div>
      </form>
    </div>
  );
}
