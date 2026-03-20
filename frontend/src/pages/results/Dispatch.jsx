import React, { useState } from 'react';
import { 
  CheckCircle, 
  Search, 
  Visibility, 
  Close
} from '@mui/icons-material';
import logo from '../../assets/logo.jpeg';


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

      {/* Preview Modal */}
      {isPreviewOpen && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-5xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800 flex flex-col max-h-[95vh]">
              <div className="flex justify-between items-center p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800 bg-[#055b38]/10 shrink-0">
                <h3 className="font-bold text-lg text-[#055b38]">Preview Results: {selectedPatient.name}</h3>
                <button onClick={() => setIsPreviewOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <Close fontSize="small" />
                </button>
              </div>
              <div className="p-4 sm:p-8 overflow-y-auto bg-slate-200 dark:bg-slate-950 flex flex-col items-center">
                  
                  {/* Mock Report Sheet Container (A4 Proportions) */}
                  <div className="w-full max-w-[210mm] bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 min-h-[297mm] flex flex-col relative text-slate-800 dark:text-slate-200" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
                      
                      {/* --- Header Section --- */}
                      <div className="px-8 pt-10 pb-4 flex justify-between items-start">
                         <div className="flex items-center">
                            <img src={logo} alt="Biopassion Logo" className="w-[120px] h-[120px] object-contain block" />
                         </div>
                         <div className="text-right flex flex-col items-end">
                            <h2 className="text-3xl font-bold" style={{ color: '#1e3a8a' }}>Biopassion Diagnostics</h2>
                            <p className="text-[14px]">Nairobi, Kenya</p>
                            <p className="text-[14px]">P.O Box 58651-00200 City Square</p>
                            <p className="text-[14px]">TEL: <span className="font-bold">0202 150 555 / 0704 150 555</span></p>
                            <p className="text-[14px] text-blue-800 dark:text-blue-400">Email: info@biopassiondiagnostics.co.ke</p>
                            <p className="text-[14px] text-blue-800 dark:text-blue-400">Website: www.biopassiondiagnostics.com</p>
                            <p className="text-[13px] font-bold text-red-600 mt-1 italic">Where Quality Meets Accuracy, On Time - Every Time</p>
                         </div>
                      </div>

                      {/* Line Separator */}
                      <div className="h-[2px] w-full bg-[#1e40af] dark:bg-[#3b82f6] opacity-30 mt-2 mb-1"></div>
                      <div className="h-[1px] w-full bg-[#1e40af] dark:bg-[#3b82f6] opacity-30 mb-4"></div>

                      {/* --- Information Section --- */}
                      <div className="px-8 grid grid-cols-3 gap-4 text-[12px] pb-4">
                         
                         {/* Patient Info */}
                         <div>
                            <h4 className="font-bold uppercase mb-2">Patient Information</h4>
                            <div className="grid grid-cols-[100px_1fr] gap-x-2 gap-y-1">
                               <span>Patient</span> <span className="uppercase whitespace-nowrap">: {selectedPatient.name}</span>
                               <span>Age</span> <span className="uppercase">: {selectedPatient.age} YEARS</span>
                               <span>Gender</span> <span className="uppercase">: MALE</span>
                               <span>Lab Number</span> <span>: BDD391</span>
                               <span>Telephone Number</span> <span>: {selectedPatient.phone || '-'}</span>
                            </div>
                         </div>

                         {/* Test Info (Renamed from Sample Info as requested) */}
                         <div>
                            <h4 className="font-bold uppercase mb-2">Test Information</h4>
                            <div className="grid grid-cols-[120px_1fr] gap-x-2 gap-y-1">
                               <span>Accession Number</span> <span>: H403</span>
                               <span>Registered</span> <span>: Wed, 11 March 2026 18:00</span>
                               <span>Collected</span> <span>: Wed, 11 March 2026 19:00</span>
                               <span>Received</span> <span>: Wed, 11 March 2026 20:00</span>
                               <span>Reported</span> <span>: Wed, 11 March 2026 22:00</span>
                            </div>
                         </div>

                         {/* Referral Info */}
                         <div>
                            <h4 className="font-bold uppercase mb-2">Referral Information</h4>
                            <div className="grid grid-cols-[120px_1fr] gap-x-2 gap-y-1">
                               <span>Referring Facility</span> <span className="uppercase">: LIFEWAY HOUSE</span>
                               <span>Facility Contact</span> <span>: -</span>
                               <span>Referring Physician</span> <span className="uppercase">: -</span>
                               <span>Physician Contact</span> <span>: -</span>
                            </div>
                         </div>
                      </div>

                      {/* Line Separator */}
                      <div className="h-[1px] w-full bg-[#1e40af] dark:bg-[#3b82f6] opacity-30 mt-1 mb-2"></div>

                      {/* --- Department Banner --- */}
                      <div className="px-8 mb-4">
                         <div className="w-full bg-emerald-700/10 border-2 border-emerald-700 dark:border-emerald-500 py-1 flex items-center justify-center">
                            <span className="font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wide">Department of Biochemistry</span>
                         </div>
                      </div>

                      {/* --- Results Table --- */}
                      <div className="px-8 flex-grow">
                         <table className="w-full text-[12px]">
                            <thead>
                               <tr className="border-b border-[#1e40af]/30 dark:border-[#3b82f6]/30 font-bold">
                                  <th className="text-left py-2 font-bold w-[45%]">Test</th>
                                  <th className="text-left py-2 font-bold">Result</th>
                                  <th className="text-left py-2 font-bold">Units</th>
                                  <th className="text-left py-2 font-bold">Flag</th>
                                  <th className="text-left py-2 font-bold">Biological Reference Interval</th>
                               </tr>
                            </thead>
                            <tbody>
                               {/* Group Header */}
                               <tr>
                                  <td colSpan={5} className="py-2 font-bold">LIVER FUNCTION TESTS (LFTS)</td>
                               </tr>
                               <tr>
                                  <td colSpan={5} className="py-1 pl-4 font-bold">PROTEINS, SERUM</td>
                               </tr>
                               {/* Data Rows */}
                               <tr>
                                  <td className="py-1 pl-8">TOTAL PROTEIN, SERUM</td>
                                  <td className="py-1">68.9</td>
                                  <td className="py-1">g/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">60-83</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">ALBUMIN, SERUM</td>
                                  <td className="py-1">42.3</td>
                                  <td className="py-1">g/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">35-52</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">GLOBULIN</td>
                                  <td className="py-1">26.2</td>
                                  <td className="py-1">g/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">18-37</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">ALBUMIN / GLOBULIN (A/G) RATIO</td>
                                  <td className="py-1">1.6</td>
                                  <td className="py-1"></td>
                                  <td className="py-1"></td>
                                  <td className="py-1">0.9-2.7:1</td>
                               </tr>
                               
                               <tr>
                                  <td colSpan={5} className="py-2 pl-4 font-bold pt-4">BILIRUBIN</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">TOTAL BILIRUBIN</td>
                                  <td className="py-1">12.5</td>
                                  <td className="py-1">umol/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">&lt;21</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">DIRECT BILIRUBIN</td>
                                  <td className="py-1">2.58</td>
                                  <td className="py-1">umol/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">&lt;5.1</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">INDIRECT BILIRUBIN</td>
                                  <td className="py-1">9.92</td>
                                  <td className="py-1">umol/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">&lt;12.4</td>
                               </tr>
                               
                               <tr>
                                  <td colSpan={5} className="py-2 pl-4 font-bold pt-4">ENZYMES</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">ASPARTATE AMINO TRANSFERASE (AST)</td>
                                  <td className="py-1">2.96</td>
                                  <td className="py-1">U/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">&lt;31</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">ALANINE TRANSFERASE (ALT)</td>
                                  <td className="py-1">4.2</td>
                                  <td className="py-1">U/L</td>
                                  <td className="py-1"></td>
                                  <td className="py-1">&lt;34</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">AST:ALT</td>
                                  <td className="py-1">0.7</td>
                                  <td className="py-1"></td>
                                  <td className="py-1"></td>
                                  <td className="py-1">&lt;1</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">ALKALINE PHOSPHATASE (ALP)</td>
                                  <td className="py-1">77.4</td>
                                  <td className="py-1">U/L</td>
                                  <td className="py-1 font-bold text-red-600">L</td>
                                  <td className="py-1">90-306</td>
                               </tr>
                               <tr>
                                  <td className="py-1 pl-8">GAMMA GT (GGT)</td>
                                  <td className="py-1">9.1</td>
                                  <td className="py-1">U/L</td>
                                  <td className="py-1 font-bold text-red-600">L</td>
                                  <td className="py-1">11-50</td>
                               </tr>
                            </tbody>
                         </table>
                         
                      </div>

                      <div className="mt-8 px-8">
                         <div className="font-bold text-[13px] border-b border-[#1e40af]/30 dark:border-[#3b82f6]/30 pb-1 mb-2">
                             FLAG KEY: <span className="font-normal italic">L= Low; H= High; */Bold= Abnormal; != Critical result</span>
                         </div>
                      </div>

                      {/* --- Footer Signature Area --- */}
                      <div className="px-8 mt-4 pt-4 relative">                         
                         <div className="text-center font-bold text-[12px] mb-8">
                            ******END OF REPORT******
                         </div>
                         
                         <div className="flex justify-between items-end mb-8 relative">
                            <div className="text-[12px]">
                               <p className="font-bold">Laboratory Technologist</p>
                               <p>Erick Masiga</p>
                               {/* Mock signature */}
                               <div className="mt-2 text-xl font-signature text-blue-900/60" style={{ fontFamily: 'cursive' }}>
                                  E. Masiga
                               </div>
                            </div>
                            
                            {/* Mock Stamp */}
                            <div className="absolute right-10 bottom-0 text-blue-900/40 w-[120px] h-[120px] border-[3px] border-blue-900/30 rounded-full flex items-center justify-center flex-col transform rotate-[-15deg] pointer-events-none">
                               <p className="text-[10px] uppercase font-bold text-center leading-tight">Biopassion Diagnostics</p>
                               <p className="text-[12px] font-bold mt-1">11 Mar 2026</p>
                               <p className="text-[8px] mt-1 text-center">Quality. Accurate. Timely.</p>
                            </div>
                         </div>
                      </div>

                      {/* --- Page Bottom Footer --- */}
                      <div className="w-full mt-auto">
                         <div className="bg-[#4b5563] text-white text-center py-2 text-[11px] font-bold tracking-wide">
                            Test Performed At Biopassion Diagnostic Laboratory. Reproduction of Reports Is Strictly Prohibited.
                         </div>
                         <div className="bg-[#055b38] text-white text-center py-1.5 text-[12px] font-bold italic w-full flex items-center justify-center">
                            Our Motto: Honesty is our moral compass, integrity is our DNA
                         </div>
                      </div>

                  </div>
              </div>
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-4 shrink-0 bg-white dark:bg-slate-900 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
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
