// ============================================================
// Central Stock Data Store for Biopassion Diagnostics LIMS
// ============================================================
// In a real backend integration this would be replaced by API calls.
// The usagePerPatient field drives the depletion algorithm:
//   estimatedDaysLeft = currentQty / (usagePerPatient * avgDailyPatients)
// ============================================================

export const CATEGORIES = [
  'PPE & Consumables',
  'Collection Tubes',
  'Stains & Slides',
  'Rapid Tests',
  'Serology',
  'Blood Group',
  'Urinalysis',
  'Stool & Other Containers',
  'Printing & Packaging',
  'Other',
];

// avgDailyPatients used for depletion estimates (can be overridden in settings)
export const AVG_DAILY_PATIENTS = 40;

let _nextId = 1;
function mkId() { return _nextId++; }

export const STOCK_ITEMS = [
  // ─── PPE & Consumables ──────────────────────────────────────
  {
    id: mkId(), name: 'Gloves (Latex, M)', category: 'PPE & Consumables',
    unit: 'Pair', currentQty: 500, minQty: 100, usagePerPatient: 2,
    expiryDate: '2027-06-30', supplier: 'MedSupply Co.', lotNumber: 'GL-2401',
    unitCost: 5, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Gloves (Nitrile, L)', category: 'PPE & Consumables',
    unit: 'Pair', currentQty: 300, minQty: 100, usagePerPatient: 2,
    expiryDate: '2027-06-30', supplier: 'MedSupply Co.', lotNumber: 'GN-2401',
    unitCost: 7, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Gauze (Sterile 4x4)', category: 'PPE & Consumables',
    unit: 'Piece', currentQty: 2000, minQty: 300, usagePerPatient: 2,
    expiryDate: '2028-01-01', supplier: 'LabCare Ltd.', lotNumber: 'GZ-0124',
    unitCost: 3, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Syringes (5ml)', category: 'PPE & Consumables',
    unit: 'Piece', currentQty: 800, minQty: 150, usagePerPatient: 1,
    expiryDate: '2028-03-31', supplier: 'LabCare Ltd.', lotNumber: 'SY5-0124',
    unitCost: 12, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Syringes (2ml)', category: 'PPE & Consumables',
    unit: 'Piece', currentQty: 600, minQty: 100, usagePerPatient: 1,
    expiryDate: '2028-03-31', supplier: 'LabCare Ltd.', lotNumber: 'SY2-0124',
    unitCost: 10, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Needles (21G)', category: 'PPE & Consumables',
    unit: 'Piece', currentQty: 700, minQty: 150, usagePerPatient: 1,
    expiryDate: '2028-03-31', supplier: 'LabCare Ltd.', lotNumber: 'ND21-0124',
    unitCost: 4, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Needles (23G)', category: 'PPE & Consumables',
    unit: 'Piece', currentQty: 500, minQty: 100, usagePerPatient: 1,
    expiryDate: '2028-03-31', supplier: 'LabCare Ltd.', lotNumber: 'ND23-0124',
    unitCost: 4, unitCostCurrency: 'KES',
  },

  // ─── Collection Tubes ────────────────────────────────────────
  {
    id: mkId(), name: 'Vacutainer Tubes (EDTA, 3ml)', category: 'Collection Tubes',
    unit: 'Piece', currentQty: 1200, minQty: 200, usagePerPatient: 1,
    expiryDate: '2026-12-31', supplier: 'BD Kenya', lotNumber: 'VT-ED3-001',
    unitCost: 18, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Vacutainer Tubes (Plain, 5ml)', category: 'Collection Tubes',
    unit: 'Piece', currentQty: 900, minQty: 150, usagePerPatient: 1,
    expiryDate: '2026-12-31', supplier: 'BD Kenya', lotNumber: 'VT-PL5-001',
    unitCost: 18, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'HVS Tubes (Charcoal Swab)', category: 'Collection Tubes',
    unit: 'Piece', currentQty: 80, minQty: 30, usagePerPatient: 1,
    expiryDate: '2026-09-30', supplier: 'Oxoid Ltd.', lotNumber: 'HVS-C-2401',
    unitCost: 45, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Urine Containers (60ml)', category: 'Collection Tubes',
    unit: 'Piece', currentQty: 500, minQty: 100, usagePerPatient: 1,
    expiryDate: '2028-01-01', supplier: 'LabCare Ltd.', lotNumber: 'UC-60-0123',
    unitCost: 8, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Stool Containers (30ml)', category: 'Stool & Other Containers',
    unit: 'Piece', currentQty: 300, minQty: 60, usagePerPatient: 1,
    expiryDate: '2028-01-01', supplier: 'LabCare Ltd.', lotNumber: 'SC-30-0123',
    unitCost: 8, unitCostCurrency: 'KES',
  },

  // ─── Stains & Slides ─────────────────────────────────────────
  {
    id: mkId(), name: 'Leishman Stain Solution', category: 'Stains & Slides',
    unit: 'Bottle (500ml)', currentQty: 6, minQty: 2, usagePerPatient: 0.1,
    expiryDate: '2026-11-30', supplier: 'Bioanalytical Ltd.', lotNumber: 'LS-2309',
    unitCost: 1200, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Gram Stain Kit', category: 'Stains & Slides',
    unit: 'Kit', currentQty: 4, minQty: 1, usagePerPatient: 0.05,
    expiryDate: '2026-10-31', supplier: 'Bioanalytical Ltd.', lotNumber: 'GS-2310',
    unitCost: 2500, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Ziehl-Neelsen Stain Kit', category: 'Stains & Slides',
    unit: 'Kit', currentQty: 3, minQty: 1, usagePerPatient: 0.05,
    expiryDate: '2026-10-31', supplier: 'Bioanalytical Ltd.', lotNumber: 'ZN-2310',
    unitCost: 3000, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Microscope Slides (Plain)', category: 'Stains & Slides',
    unit: 'Box (72 pcs)', currentQty: 15, minQty: 3, usagePerPatient: 1,
    expiryDate: null, supplier: 'LabCare Ltd.', lotNumber: 'SL-PL-0124',
    unitCost: 350, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Cover Slips (18x18mm)', category: 'Stains & Slides',
    unit: 'Box (200 pcs)', currentQty: 8, minQty: 2, usagePerPatient: 1,
    expiryDate: null, supplier: 'LabCare Ltd.', lotNumber: 'CS-18-0124',
    unitCost: 280, unitCostCurrency: 'KES',
  },

  // ─── Rapid Tests ─────────────────────────────────────────────
  {
    id: mkId(), name: 'Malaria RDT Kit (PF/PAN)', category: 'Rapid Tests',
    unit: 'Test', currentQty: 150, minQty: 40, usagePerPatient: 1,
    expiryDate: '2026-08-31', supplier: 'SD Biosensor', lotNumber: 'MR-P-2407',
    unitCost: 90, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'bHCG PDT (Urine)', category: 'Rapid Tests',
    unit: 'Test', currentQty: 120, minQty: 30, usagePerPatient: 1,
    expiryDate: '2026-10-31', supplier: 'SD Biosensor', lotNumber: 'BHCG-U-2310',
    unitCost: 55, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'bHCG PDT (Serum)', category: 'Rapid Tests',
    unit: 'Test', currentQty: 80, minQty: 20, usagePerPatient: 1,
    expiryDate: '2026-10-31', supplier: 'SD Biosensor', lotNumber: 'BHCG-S-2310',
    unitCost: 130, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'HCV Rapid Test', category: 'Rapid Tests',
    unit: 'Test', currentQty: 60, minQty: 15, usagePerPatient: 1,
    expiryDate: '2026-09-30', supplier: 'SD Biosensor', lotNumber: 'HCV-2309',
    unitCost: 120, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'HBsAg Rapid Test', category: 'Rapid Tests',
    unit: 'Test', currentQty: 70, minQty: 20, usagePerPatient: 1,
    expiryDate: '2026-09-30', supplier: 'InTec', lotNumber: 'HBS-2309',
    unitCost: 100, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'VDRL Rapid Test', category: 'Rapid Tests',
    unit: 'Test', currentQty: 50, minQty: 15, usagePerPatient: 1,
    expiryDate: '2026-07-31', supplier: 'InTec', lotNumber: 'VDRL-2307',
    unitCost: 80, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'H. pylori Ag Test', category: 'Rapid Tests',
    unit: 'Test', currentQty: 45, minQty: 15, usagePerPatient: 1,
    expiryDate: '2026-07-31', supplier: 'InTec', lotNumber: 'HP-AG-2307',
    unitCost: 90, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Rota Virus Ag Test', category: 'Rapid Tests',
    unit: 'Test', currentQty: 30, minQty: 10, usagePerPatient: 1,
    expiryDate: '2026-06-30', supplier: 'SD Biosensor', lotNumber: 'RV-2306',
    unitCost: 110, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'HIV Rapid Test (Stat-Pak)', category: 'Rapid Tests',
    unit: 'Test', currentQty: 200, minQty: 50, usagePerPatient: 1,
    expiryDate: '2026-12-31', supplier: 'Chembio', lotNumber: 'HIV-SP-2312',
    unitCost: 150, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'HIV Rapid Test (Determine)', category: 'Rapid Tests',
    unit: 'Test', currentQty: 180, minQty: 50, usagePerPatient: 1,
    expiryDate: '2026-12-31', supplier: 'Abbott', lotNumber: 'HIV-DT-2312',
    unitCost: 160, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'RF Rapid Strip', category: 'Rapid Tests',
    unit: 'Test', currentQty: 40, minQty: 10, usagePerPatient: 1,
    expiryDate: '2026-08-31', supplier: 'InTec', lotNumber: 'RF-2308',
    unitCost: 75, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Drug Profile Cassette (8-panel)', category: 'Rapid Tests',
    unit: 'Test', currentQty: 25, minQty: 10, usagePerPatient: 1,
    expiryDate: '2026-06-30', supplier: 'Confirm BioSciences', lotNumber: 'DP8-2306',
    unitCost: 850, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'TB LAM Ag Test', category: 'Rapid Tests',
    unit: 'Test', currentQty: 20, minQty: 8, usagePerPatient: 1,
    expiryDate: '2026-05-31', supplier: 'Alere', lotNumber: 'TBLAM-2305',
    unitCost: 480, unitCostCurrency: 'KES',
  },

  // ─── Serology ────────────────────────────────────────────────
  {
    id: mkId(), name: 'VDRL Antigen (Serology, 10ml)', category: 'Serology',
    unit: 'Bottle', currentQty: 5, minQty: 2, usagePerPatient: 0.05,
    expiryDate: '2026-09-30', supplier: 'Biophan', lotNumber: 'VDRL-SER-0124',
    unitCost: 1800, unitCostCurrency: 'KES',
  },

  // ─── Blood Group ──────────────────────────────────────────────
  {
    id: mkId(), name: 'Antisera Anti-A', category: 'Blood Group',
    unit: 'Bottle (10ml)', currentQty: 8, minQty: 2, usagePerPatient: 0.05,
    expiryDate: '2026-07-31', supplier: 'Tulip Diagnostics', lotNumber: 'AA-0124',
    unitCost: 2200, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Antisera Anti-B', category: 'Blood Group',
    unit: 'Bottle (10ml)', currentQty: 8, minQty: 2, usagePerPatient: 0.05,
    expiryDate: '2026-07-31', supplier: 'Tulip Diagnostics', lotNumber: 'AB-0124',
    unitCost: 2200, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Antisera Anti-D (Rh)', category: 'Blood Group',
    unit: 'Bottle (10ml)', currentQty: 6, minQty: 2, usagePerPatient: 0.05,
    expiryDate: '2026-07-31', supplier: 'Tulip Diagnostics', lotNumber: 'AD-0124',
    unitCost: 2500, unitCostCurrency: 'KES',
  },

  // ─── Urinalysis ───────────────────────────────────────────────
  {
    id: mkId(), name: 'Uristrip (10 parameters)', category: 'Urinalysis',
    unit: 'Strip', currentQty: 500, minQty: 80, usagePerPatient: 1,
    expiryDate: '2026-10-31', supplier: 'Erba Mannheim', lotNumber: 'US10-2310',
    unitCost: 22, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'RBS Strips (Accu-Chek)', category: 'Urinalysis',
    unit: 'Strip', currentQty: 200, minQty: 50, usagePerPatient: 1,
    expiryDate: '2026-08-31', supplier: 'Roche', lotNumber: 'AC-G-2308',
    unitCost: 35, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Hb Strips (HemoCue)', category: 'Urinalysis',
    unit: 'Strip', currentQty: 100, minQty: 25, usagePerPatient: 1,
    expiryDate: '2026-07-31', supplier: 'HemoCue AB', lotNumber: 'HC-HB-2307',
    unitCost: 60, unitCostCurrency: 'KES',
  },

  // ─── Printing & Packaging ────────────────────────────────────
  {
    id: mkId(), name: 'Printing Papers A4 (80gsm)', category: 'Printing & Packaging',
    unit: 'Ream (500 sheets)', currentQty: 20, minQty: 5, usagePerPatient: 0.05,
    expiryDate: null, supplier: 'Office Depot', lotNumber: 'PP-A4-0124',
    unitCost: 550, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Envelopes (C5)', category: 'Printing & Packaging',
    unit: 'Pack (50 pcs)', currentQty: 10, minQty: 3, usagePerPatient: 0.05,
    expiryDate: null, supplier: 'Office Depot', lotNumber: 'ENV-C5-0124',
    unitCost: 200, unitCostCurrency: 'KES',
  },
  {
    id: mkId(), name: 'Sample Packages (Biohazard bags)', category: 'Printing & Packaging',
    unit: 'Pack (100 pcs)', currentQty: 15, minQty: 4, usagePerPatient: 0.1,
    expiryDate: null, supplier: 'LabCare Ltd.', lotNumber: 'BHZ-BAG-0124',
    unitCost: 400, unitCostCurrency: 'KES',
  },
];

// ─── Purchase Records ─────────────────────────────────────────────────────
export const PURCHASES = [
  {
    id: 'PO-001', date: '2026-03-01', itemId: 1, itemName: 'Gloves (Latex, M)',
    qtyReceived: 500, lotNumber: 'GL-2401', expiryDate: '2027-06-30',
    supplier: 'MedSupply Co.', unitCost: 5, totalCost: 2500, receivedBy: 'Admin',
  },
  {
    id: 'PO-002', date: '2026-03-01', itemId: 8, itemName: 'Vacutainer Tubes (EDTA, 3ml)',
    qtyReceived: 1200, lotNumber: 'VT-ED3-001', expiryDate: '2026-12-31',
    supplier: 'BD Kenya', unitCost: 18, totalCost: 21600, receivedBy: 'Admin',
  },
  {
    id: 'PO-003', date: '2026-03-05', itemId: 19, itemName: 'bHCG PDT (Urine)',
    qtyReceived: 120, lotNumber: 'BHCG-U-2310', expiryDate: '2026-10-31',
    supplier: 'SD Biosensor', unitCost: 55, totalCost: 6600, receivedBy: 'Admin',
  },
  {
    id: 'PO-004', date: '2026-03-10', itemId: 25, itemName: 'HIV Rapid Test (Stat-Pak)',
    qtyReceived: 200, lotNumber: 'HIV-SP-2312', expiryDate: '2026-12-31',
    supplier: 'Chembio', unitCost: 150, totalCost: 30000, receivedBy: 'Admin',
  },
];

// ─── Returns Records ──────────────────────────────────────────────────────
export const RETURNS = [
  {
    id: 'RET-001', date: '2026-03-08', itemId: 14, itemName: 'Gram Stain Kit',
    qtyReturned: 1, reason: 'Damaged packaging on delivery', supplier: 'Bioanalytical Ltd.',
    creditAmount: 2500, returnedBy: 'Lab Tech',
  },
];

// ─── Helper: compute stock status ─────────────────────────────────────────
export function getStockStatus(item) {
  const ratio = item.currentQty / item.minQty;
  if (item.currentQty === 0) return 'depleted';
  if (ratio <= 1) return 'critical';
  if (ratio <= 2) return 'low';
  return 'ok';
}

// ─── Helper: days until expiry (null if no expiry date) ──────────────────
export function daysUntilExpiry(expiryDate) {
  if (!expiryDate) return null;
  const today = new Date();
  const exp = new Date(expiryDate);
  return Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
}

// ─── Helper: estimated days remaining based on usage ─────────────────────
export function estimatedDaysLeft(item, avgDailyPatients = AVG_DAILY_PATIENTS) {
  if (item.usagePerPatient === 0) return Infinity;
  const dailyUsage = item.usagePerPatient * avgDailyPatients;
  return Math.floor(item.currentQty / dailyUsage);
}
