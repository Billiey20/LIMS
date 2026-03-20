// ============================================================
// Central Test Definitions for Biopassion Diagnostics LIMS
// Each test has: id, label, aliases[], rows[]
// Row types: 'category' | 'row' | 'subrow'
// refType: 'exact' | 'range' | 'none'
// inputType: 'select' | 'text' | 'number' | 'textarea' | 'readonly'
// ============================================================

const A = 'Absent';
const NEG = 'Negative';
const POS = 'Positive';

// Helper
const cat = (label) => ({ type: 'category', label });
const row = (test, defaultValue, inputType, options, units, refType, ref) => ({
  type: 'row', test, defaultValue, inputType,
  options: options || [],
  units: units || '',
  refType,
  refValues: refType === 'exact' ? (Array.isArray(ref) ? ref : [ref]) : [],
  refMin: refType === 'range' ? ref[0] : null,
  refMax: refType === 'range' ? ref[1] : null,
  refLabel: refType === 'range' ? `${ref[0]} – ${ref[1]}` : refType === 'exact' ? (Array.isArray(ref) ? ref[0] : ref) : '—',
});
const sub = (test, defaultValue, inputType, options, units, refType, ref) => ({
  ...row(test, defaultValue, inputType, options, units, refType, ref),
  type: 'subrow',
});
const txt = (test, def, units, refType, ref) => row(test, def, 'text', [], units, refType, ref);
const num = (test, def, units, min, max) => row(test, def, 'number', [], units, 'range', [min, max]);
const sel = (test, def, opts, units, refType, ref) => row(test, def, 'select', opts, units, refType, ref);
const neg = (test) => sel(test, NEG, [NEG, POS], '', 'exact', NEG);
const abs = (test) => sel(test, A, [A, 'Present'], '', 'exact', A);
const free = (test, def='', units='') => row(test, def, 'text', [], units, 'none', null);

export const TEST_DEFINITIONS = {

  // ─── STOOL ANALYSIS ──────────────────────────────────────────────────────
  stool: {
    label: 'Stool Analysis',
    aliases: ['Stool Analysis', 'Stool Microscopy & General Examination'],
    rows: [
      cat('Macroscopic Examination'),
      sel('Colour', 'Brown', ['Brown','Yellow','Green','Black','Red','Grey','White','Pale'], '', 'exact', 'Brown'),
      sel('Consistency', 'Formed', ['Formed','Soft','Loose','Watery','Hard','Mucoid'], '', 'exact', ['Formed','Soft']),
      sel('Frank Blood', A, [A,'Present'], '', 'exact', A),
      sel('Mucus', A, [A,'Present'], '', 'exact', A),
      sel('Parasites (Macroscopic)', A, [A,'Present'], '', 'exact', A),
      sel('Undigested Food Particles', A, [A,'Present'], '', 'exact', A),
      cat('Microscopic Examination'),
      sel('Red Blood Cells (RBCs)', A, [A,'Rare','1-2','2-5','5-10','>10'], '/HPF', 'exact', A),
      sel('Pus Cells', A, [A,'Rare','1-2','2-5','5-10','>10'], '/HPF', 'exact', ['Absent','Rare','1-2']),
      sel('Ova', A, [A,'Present'], '/LPF', 'exact', A),
      sel('Cysts', A, [A,'Present'], '/LPF', 'exact', A),
      sel('Trophozoites', A, [A,'Present'], '/HPF', 'exact', A),
      sel('Fat Globules', A, [A,'Rare','Moderate','Many'], '/HPF', 'exact', A),
      sel('Crystals', A, [A,'Present'], '/HPF', 'exact', A),
      free('Others / Comment'),
    ],
  },

  // ─── URINALYSIS ──────────────────────────────────────────────────────────
  ua: {
    label: 'Urinalysis (Urine Full Report)',
    aliases: ['Urinalysis','UA','Urine Full Report'],
    rows: [
      cat('Macroscopic Examination'),
      sel('Colour', 'Pale Yellow', ['Pale Yellow','Yellow','Dark Yellow','Amber','Orange','Red','Brown','Colourless'], '', 'exact', ['Pale Yellow','Yellow']),
      sel('Appearance', 'Clear', ['Clear','Slightly Turbid','Turbid','Hazy'], '', 'exact', 'Clear'),
      cat('Biochemical Examination'),
      num('Specific Gravity (SG)', '1.020', '', 1.005, 1.030),
      sel('Leucocytes (Leu)', NEG, [NEG,'Trace','1+','2+','3+'], 'Leu/µL', 'exact', NEG),
      sel('Nitrite (Nit)', NEG, [NEG,POS], '', 'exact', NEG),
      num('pH', '6.0', '', 5.0, 7.5),
      sel('Glucose (Glu)', NEG, [NEG,'Trace','1+','2+','3+'], 'mmol/L', 'exact', NEG),
      sel('Ketones (Ket)', NEG, [NEG,'Trace','1+','2+','3+'], 'mmol/L', 'exact', NEG),
      sel('Urobilinogen (Uro)', NEG, [NEG,'Normal','1+','2+','3+'], 'µmol/L', 'exact', [NEG,'Normal']),
      sel('Bilirubin (Bil)', NEG, [NEG,'Trace','1+','2+','3+'], 'µmol/L', 'exact', NEG),
      sel('Blood', NEG, [NEG,'Trace','1+','2+','3+'], 'Ery/µL', 'exact', NEG),
      sel('Protein', NEG, [NEG,'Trace','1+','2+','3+'], 'g/L', 'exact', NEG),
      cat('Microscopic Examination'),
      sel('Pus Cells', '0-5', ['0','0-2','0-5','5-10','10-20','>20','Numerous'], '/HPF', 'exact', ['0','0-2','0-5']),
      sel('Red Blood Cells', '0-2', ['0','0-2','2-5','5-10','>10','Numerous'], '/HPF', 'exact', ['0','0-2']),
      sel('Epithelial Cells', '0-5', ['0','0-5','5-10','>10'], '/HPF', 'exact', ['0','0-5']),
      sel('Bacteria', NEG, [NEG,'Few','+','++','+++'], '/HPF', 'exact', [NEG,'Few']),
      sel('Casts', NEG, [NEG,'Hyaline casts','Granular casts','RBC casts','WBC casts'], '/LPF', 'exact', NEG),
      sel('Crystals', NEG, [NEG,'Oxalate','Urate','Triple phosphate','Calcium phosphate'], '/HPF', 'exact', NEG),
      sel('Yeast Cells', NEG, [NEG,'Few','+','++'], '/HPF', 'exact', NEG),
      sel('Trichomonas vaginalis (TV)', NEG, [NEG,POS], '', 'exact', NEG),
      free('Comment'),
    ],
  },

  // ─── SEMEN ANALYSIS ──────────────────────────────────────────────────────
  semen: {
    label: 'Semen Analysis (Seminogram)',
    aliases: ['Semen Analysis','Seminogram'],
    rows: [
      cat('Initial Examination'),
      num('Time from Collection to Analysis', '', 'mins', 0, 60),
      num('Abstinence Period', '', 'days', 3, 5),
      num('Semen Volume', '', 'mL', 1.5, 5.0),
      sel('Colour', 'Creamy White', ['Creamy White','White','Grey','Yellow','Clear','Pink-Red'], '', 'exact', 'Creamy White'),
      sel('Viscosity', 'Normal', ['Normal','Increased','Highly Viscous'], '', 'exact', 'Normal'),
      num('Liquefaction Time', '', 'mins', 0, 60),
      cat('Biochemical Parameters'),
      num('pH', '', '', 7.2, 8.0),
      sel('Fructose', POS, [POS, NEG], 'mmol/L', 'exact', POS),
      cat('Microscopic Examination'),
      num('Sperm Concentration', '', '×10⁶/mL', 16, 300),
      num('Total Sperm Count', '', '×10⁶/ejaculate', 39, 1000),
      sel('Total Motility (PR+NP)', '', ['', '0-10','10-20','20-30','30-40','40-50','50-60','60-70','70-80','80-90','90-100'], '%', 'range', [40, 100]),
      sub('— Rapid Progressive Motility (PR)', '', 'select', ['','0-10','10-15','15-20','20-25','25-30','30-40','40-50','>50'], '%', 'range', [25, 100]),
      sub('— Progressive Motility (PR+SP)', '', 'select', ['','0-10','10-20','20-30','32-40','40-60','60-80','>80'], '%', 'range', [32, 100]),
      sub('— Non-Progressive Motility (NP)', '', 'select', ['','0','1-5','5-10','10-15','>15'], '%', 'none', null),
      sub('— Immotile (IM)', '', 'select', ['','0-10','10-20','20-30','30-40','40-50','>50'], '%', 'none', null),
      num('Vitality / Viability', '', '%', 54, 100),
      num('Morphology (Normal forms)', '', '%', 4, 100),
      sub('— Abnormal Head', '', 'number', [], '%', 'none', null),
      sub('— Abnormal Mid-piece', '', 'number', [], '%', 'none', null),
      sub('— Abnormal Tail', '', 'number', [], '%', 'none', null),
      sel('Agglutination', A, [A,'1+','2+','3+','4+'], '', 'exact', A),
      sel('Non-specific Aggregation', A, [A,'Present'], '', 'exact', A),
      sel('Trichomonas vaginalis (TV)', A, [A,POS], '', 'exact', A),
      sel('Crystals', A, [A,'Present'], '', 'exact', A),
      num('Immature Sperms', '', '×10⁶/mL', 0, 1),
      cat('Other Findings'),
      free('Round Cells'),
      free('Other Findings / Comment'),
    ],
  },

  // ─── UECs / RFTs ─────────────────────────────────────────────────────────
  uecs: {
    label: 'Urea, Electrolytes & Creatinine (Renal Function Profile)',
    aliases: ['UECs','Urea, Electrolytes & Creatinine','Renal Function Tests','RFTs'],
    rows: [
      cat('Renal Function Panel'),
      num('Urea', '', 'mmol/L', 2.5, 7.5),
      num('Creatinine', '', 'µmol/L', 44, 106),
      num('Sodium (Na⁺)', '', 'mmol/L', 136, 145),
      num('Potassium (K⁺)', '', 'mmol/L', 3.5, 5.0),
      num('Chloride (Cl⁻)', '', 'mmol/L', 98, 107),
      num('Bicarbonate (HCO₃⁻)', '', 'mmol/L', 22, 29),
      txt('eGFR', '', 'mL/min/1.73m²', 'none', null),
      free('Comment'),
    ],
  },

  // ─── LFTs ────────────────────────────────────────────────────────────────
  lft: {
    label: 'Liver Function Tests (Hepatic Profile)',
    aliases: ['LFTs','Liver Function Tests','Hepatic Profile'],
    rows: [
      cat('Hepatic Profile'),
      num('Total Bilirubin', '', 'µmol/L', 3.4, 17.1),
      num('Direct Bilirubin', '', 'µmol/L', 0, 5.1),
      num('Indirect Bilirubin', '', 'µmol/L', 1.7, 12.0),
      num('Alanine Aminotransferase (ALT)', '', 'U/L', 7, 56),
      num('Aspartate Aminotransferase (AST)', '', 'U/L', 10, 40),
      num('Alkaline Phosphatase (ALP)', '', 'U/L', 44, 147),
      num('Gamma-GT (GGT)', '', 'U/L', 5, 61),
      num('Total Protein', '', 'g/L', 60, 80),
      num('Albumin', '', 'g/L', 35, 52),
      num('Globulin', '', 'g/L', 20, 35),
      txt('A/G Ratio', '', '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── TFTs ────────────────────────────────────────────────────────────────
  tft: {
    label: 'Thyroid Function Tests',
    aliases: ['TFTs','Thyroid Function Tests','Thyroid Panel'],
    rows: [
      cat('Thyroid Profile'),
      num('TSH', '', 'mIU/L', 0.27, 4.20),
      num('Free T3 (fT3)', '', 'pmol/L', 3.1, 6.8),
      num('Free T4 (fT4)', '', 'pmol/L', 12.0, 22.0),
      free('Comment'),
    ],
  },

  // ─── CBC / FHG ───────────────────────────────────────────────────────────
  cbc: {
    label: 'Full Haemogram / Complete Blood Count',
    aliases: ['CBC','FHG','FHG/CBC','Full Haemogram','Complete Blood Count'],
    rows: [
      cat('White Cell Series'),
      num('WBC (Total Leucocytes)', '', '×10⁹/L', 4.0, 11.0),
      num('Neutrophils', '', '×10⁹/L', 1.8, 7.7),
      num('Neutrophils %', '', '%', 40, 75),
      num('Lymphocytes', '', '×10⁹/L', 1.0, 4.8),
      num('Lymphocytes %', '', '%', 20, 45),
      num('Monocytes', '', '×10⁹/L', 0.2, 0.8),
      num('Monocytes %', '', '%', 2, 10),
      num('Eosinophils', '', '×10⁹/L', 0.0, 0.4),
      num('Eosinophils %', '', '%', 1, 6),
      num('Basophils', '', '×10⁹/L', 0.0, 0.1),
      num('Basophils %', '', '%', 0, 1),
      cat('Red Cell Series'),
      num('RBC', '', '×10¹²/L', 3.8, 5.5),
      num('Haemoglobin (Hb)', '', 'g/dL', 11.5, 17.5),
      num('Haematocrit (HCT)', '', '%', 36, 52),
      num('MCV', '', 'fL', 83, 101),
      num('MCH', '', 'pg', 27, 34),
      num('MCHC', '', 'g/dL', 31.5, 36.0),
      num('RDW', '', '%', 12.0, 15.0),
      cat('Platelet Series'),
      num('Platelet Count', '', '×10⁹/L', 150, 400),
      num('MPV', '', 'fL', 7.5, 12.5),
      free('Blood Film Comment'),
    ],
  },

  // ─── PBF ─────────────────────────────────────────────────────────────────
  pbf: {
    label: 'Peripheral Blood Film (Blood Morphology)',
    aliases: ['PBF','Peripheral Blood Film','Blood Morphology'],
    rows: [
      cat('Red Cell Morphology'),
      sel('RBC Morphology', 'Normocytic Normochromic', ['Normocytic Normochromic','Microcytic Hypochromic','Macrocytic','Normocytic Hypochromic','Dimorphic'], '', 'exact', 'Normocytic Normochromic'),
      sel('Anisocytosis', A, [A,'Mild','Moderate','Marked'], '', 'exact', A),
      sel('Poikilocytosis', A, [A,'Mild','Moderate','Marked'], '', 'exact', A),
      sel('Target Cells', A, [A,'Present'], '', 'exact', A),
      sel('Sickle Cells', A, [A,'Present'], '', 'exact', A),
      sel('Nucleated RBCs', A, [A,'Present'], '', 'exact', A),
      cat('White Cell Morphology'),
      sel('WBC Morphology', 'Normal', ['Normal','Toxic granulation','Left shift','Blast cells seen','Atypical lymphocytes'], '', 'exact', 'Normal'),
      cat('Platelet Morphology'),
      sel('Platelet Morphology', 'Normal', ['Normal','Clumping','Giant platelets','Few'], '', 'exact', 'Normal'),
      cat('Parasites'),
      sel('Malaria Parasites', A, [A,'P. falciparum','P. vivax','P. malariae','P. ovale'], '', 'exact', A),
      free('Conclusion / Comment'),
    ],
  },

  // ─── COAGULATION PROFILE ─────────────────────────────────────────────────
  coag: {
    label: 'Coagulation Profile',
    aliases: ['Coagulation Profile','Coag Profile'],
    rows: [
      cat('Coagulation Studies'),
      num('Prothrombin Time (PT)', '', 'seconds', 11, 13.5),
      num('INR', '', '', 0.9, 1.1),
      num('Activated Partial Thromboplastin Time (APTT)', '', 'seconds', 25, 35),
      num('Thrombin Time (TT)', '', 'seconds', 14, 21),
      num('Fibrinogen', '', 'g/L', 2.0, 4.0),
      free('Comment'),
    ],
  },

  inr: {
    label: 'International Normalised Ratio (Standalone)',
    aliases: ['INR'],
    rows: [
      cat('Result'),
      num('INR', '', '', 0.9, 1.1),
      free('Comment'),
    ],
  },

  aptt: {
    label: 'Activated Partial Thromboplastin Time',
    aliases: ['APTT'],
    rows: [
      cat('Result'),
      num('APTT', '', 'seconds', 25, 35),
      free('Comment'),
    ],
  },

  ddimer: {
    label: 'D-Dimer (Fibrin Degradation Product)',
    aliases: ['D-Dimer'],
    rows: [
      cat('Result'),
      num('D-Dimer', '', 'µg/L FEU', 0, 500),
      free('Comment'),
    ],
  },

  // ─── GLUCOSE ─────────────────────────────────────────────────────────────
  rbs: {
    label: 'Random Blood Sugar',
    aliases: ['RBS','Random Blood Sugar','Random Blood Glucose'],
    rows: [
      cat('Result'),
      num('Random Blood Glucose', '', 'mmol/L', 4.0, 7.8),
      free('Comment'),
    ],
  },

  fbs: {
    label: 'Fasting Blood Sugar',
    aliases: ['FBS','Fasting Blood Sugar','Fasting Blood Glucose'],
    rows: [
      cat('Result'),
      num('Fasting Blood Glucose', '', 'mmol/L', 3.9, 6.1),
      free('Comment'),
    ],
  },

  // ─── HORMONAL PROFILE ────────────────────────────────────────────────────
  hormone: {
    label: 'Reproductive Hormone Profile',
    aliases: ['Hormonal Profile','Hormone Profile','Reproductive Hormone Profile'],
    rows: [
      cat('Reproductive Hormones'),
      num('FSH (Follicle Stimulating Hormone)', '', 'IU/L', 1.5, 12.5),
      num('LH (Luteinising Hormone)', '', 'IU/L', 1.7, 12.6),
      num('Oestradiol (E2)', '', 'pmol/L', 46, 607),
      num('Progesterone', '', 'nmol/L', 0.6, 88.9),
      num('Testosterone', '', 'nmol/L', 0.22, 27.8),
      num('Prolactin', '', 'ng/mL', 4.6, 40.0),
      num('DHEA-S', '', 'µmol/L', 0.44, 13.4),
      free('Comment'),
    ],
  },

  // ─── LIPID PROFILE ───────────────────────────────────────────────────────
  lipid: {
    label: 'Fasting Lipid Profile',
    aliases: ['Lipid Profile','Fasting Lipid Profile','Lipid Panel'],
    rows: [
      cat('Lipid Profile'),
      num('Total Cholesterol', '', 'mmol/L', 0, 5.2),
      num('LDL Cholesterol', '', 'mmol/L', 0, 3.0),
      num('HDL Cholesterol', '', 'mmol/L', 1.0, 10.0),
      num('VLDL Cholesterol', '', 'mmol/L', 0.26, 1.04),
      num('Triglycerides', '', 'mmol/L', 0, 1.7),
      txt('TC/HDL Ratio', '', '', 'none', null),
      free('Comment / Interpretation'),
    ],
  },

  // ─── HB ELECTROPHORESIS ──────────────────────────────────────────────────
  hbele: {
    label: 'Haemoglobin Electrophoresis',
    aliases: ['Hb Electrophoresis','Haemoglobin Electrophoresis','HB Electrophoresis'],
    rows: [
      cat('Haemoglobin Fractions'),
      num('HbA', '', '%', 95.0, 98.0),
      num('HbA2', '', '%', 1.5, 3.5),
      num('HbF', '', '%', 0.0, 2.0),
      num('HbS', '', '%', 0.0, 0.0),
      num('HbC', '', '%', 0.0, 0.0),
      sel('Interpretation', 'Normal pattern', ['Normal pattern','HbAS (Sickle cell trait)','HbSS (Sickle cell disease)','HbSC disease','Beta-thalassaemia trait','Beta-thalassaemia major','Other abnormal pattern'], '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── HVS ─────────────────────────────────────────────────────────────────
  hvs: {
    label: 'High Vaginal Swab Culture & Sensitivity',
    aliases: ['HVS','High Vaginal Swab'],
    rows: [
      cat('Macroscopic'),
      sel('Colour', 'White', ['White','Yellow','Green','Grey','Clear','Brown'], '', 'none', null),
      sel('Consistency', 'Mucoid', ['Mucoid','Purulent','Watery','Curdy'], '', 'none', null),
      sel('Odour', 'No offensive odour', ['No offensive odour','Offensive/fishy odour'], '', 'none', null),
      cat('Microscopic Examination'),
      sel('Pus Cells', A, [A,'Rare','1-5','5-10','10-20','>20'], '/HPF', 'none', null),
      sel('Red Blood Cells', A, [A,'Rare','1-5','5-10','>10'], '/HPF', 'none', null),
      sel('Clue Cells', A, [A,'Present'], '', 'exact', A),
      sel('Trichomonas vaginalis', A, [A,POS], '', 'exact', A),
      sel('Candida spp.', A, [A,'Yeast cells','Pseudohyphae'], '', 'exact', A),
      sel('Gram Stain', 'Normal flora', ['Normal flora','Gram +ve cocci','Gram -ve diplococci','Gram -ve rods','Gram +ve rods','Absent'], '', 'none', null),
      cat('Culture'),
      sel('Culture Result', 'No growth', ['No growth','Growth after 24h','Growth after 48h'], '', 'none', null),
      txt('Organism Isolated', 'No growth', '', 'none', null),
      num('Colony Count', '', 'CFU/mL', 0, 1000),
      cat('Sensitivity Panel'),
      sel('Amoxicillin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Metronidazole', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ciprofloxacin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Clindamycin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Azithromycin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ceftriaxone', '—', ['S','I','R','—'], '', 'none', null),
      sel('Augmentin (Co-amoxiclav)', '—', ['S','I','R','—'], '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── URINE C&S ───────────────────────────────────────────────────────────
  ucs: {
    label: 'Urine Culture & Sensitivity',
    aliases: ['Urine C&S','Urine Culture','Urine Culture & Sensitivity'],
    rows: [
      cat('Macroscopic / Dipstick'),
      sel('Appearance', 'Clear', ['Clear','Turbid','Hazy','Cloudy'], '', 'none', null),
      sel('Leucocytes', NEG, [NEG,'Trace','1+','2+','3+'], 'Leu/µL', 'none', null),
      sel('Nitrite', NEG, [NEG,POS], '', 'none', null),
      cat('Culture Result'),
      sel('Culture', 'No significant growth', ['No significant growth','Significant growth','Contaminated specimen'], '', 'none', null),
      txt('Organism Isolated', '', '', 'none', null),
      sel('Colony Count', '<10³', ['<10³','10³–10⁴','10⁴–10⁵','>10⁵'], 'CFU/mL', 'none', null),
      cat('Antibiotic Sensitivity (S=Sensitive, I=Intermediate, R=Resistant)'),
      sel('Amoxicillin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Co-trimoxazole', '—', ['S','I','R','—'], '', 'none', null),
      sel('Nitrofurantoin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ciprofloxacin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Gentamicin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ceftriaxone', '—', ['S','I','R','—'], '', 'none', null),
      sel('Augmentin (Co-amoxiclav)', '—', ['S','I','R','—'], '', 'none', null),
      sel('Norfloxacin', '—', ['S','I','R','—'], '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── BLOOD C&S ───────────────────────────────────────────────────────────
  bcs: {
    label: 'Blood Culture & Sensitivity',
    aliases: ['Blood C&S','Blood Culture & Sensitivity'],
    rows: [
      cat('Culture Result'),
      sel('Culture Result', 'No growth after 5 days', ['No growth after 5 days','Growth after 24h','Growth after 48h','Growth after 72h','Growth after 96h'], '', 'none', null),
      txt('Organism Isolated', '', '', 'none', null),
      sel('Gram Stain of Growth', '—', ['—','Gram +ve cocci','Gram -ve cocci','Gram +ve rods','Gram -ve rods','Yeast'], '', 'none', null),
      cat('Antibiotic Sensitivity'),
      sel('Amoxicillin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ampicillin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Cloxacillin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ceftriaxone', '—', ['S','I','R','—'], '', 'none', null),
      sel('Ciprofloxacin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Gentamicin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Chloramphenicol', '—', ['S','I','R','—'], '', 'none', null),
      sel('Vancomycin', '—', ['S','I','R','—'], '', 'none', null),
      sel('Meropenem', '—', ['S','I','R','—'], '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── ANC PROFILE ─────────────────────────────────────────────────────────
  anc: {
    label: 'Antenatal Care (ANC) Profile',
    aliases: ['ANC Profile','Antenatal Care Profile'],
    rows: [
      cat('ANC Profile'),
      sel('Blood Group (ABO)', '—', ['—','A','B','AB','O'], '', 'none', null),
      sel('Rhesus Factor', '—', ['—','Positive (+)','Negative (−)'], '', 'none', null),
      num('Haemoglobin (Hb)', '', 'g/dL', 11.0, 17.5),
      sel('VDRL (Syphilis)', NEG, [NEG,'Reactive','Weakly Reactive'], '', 'exact', NEG),
      sel('HIV 1&2 (1st Line)', NEG, [NEG, POS], '', 'exact', NEG),
      sel('HIV 1&2 (2nd Line)', '—', ['—', NEG, POS], '', 'none', null),
      sel('HIV Final Interpretation', NEG, [NEG, POS, 'Inconclusive'], '', 'exact', NEG),
      sel('HBsAg', NEG, [NEG, POS], '', 'exact', NEG),
      sel('Urinalysis Strip (Protein)', NEG, [NEG,'Trace','1+','2+','3+'], '', 'exact', NEG),
      sel('Urinalysis Strip (Glucose)', NEG, [NEG,'Trace','1+','2+','3+'], '', 'exact', NEG),
      sel('Sickle Cell Screening', NEG, [NEG,POS,'Inconclusive'], '', 'exact', NEG),
      free('Comment'),
    ],
  },

  // ─── BLOOD GROUP ─────────────────────────────────────────────────────────
  bg: {
    label: 'ABO & Rh(D) Blood Grouping',
    aliases: ['Blood Group','ABO & Rh(D) Blood Grouping'],
    rows: [
      cat('Blood Grouping'),
      sel('ABO Group (Cell Grouping)', '—', ['—','A','B','AB','O'], '', 'none', null),
      sel('ABO Group (Serum Grouping)', '—', ['—','A','B','AB','O'], '', 'none', null),
      sel('ABO Group (Final)', '—', ['—','A','B','AB','O'], '', 'none', null),
      sel('Rhesus (D) Factor', '—', ['—','Positive (+)','Negative (−)','Weak D positive'], '', 'none', null),
      sel('Crossmatch', '—', ['—','Compatible','Incompatible','Not done'], '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── AFB ─────────────────────────────────────────────────────────────────
  afb: {
    label: 'Ziehl-Neelsen Smear for AFB (TB)',
    aliases: ['AFB','ZN for TB','Ziehl-Neelsen','ZN Smear'],
    rows: [
      cat('ZN Stain for Acid-Fast Bacilli'),
      sel('Smear Result', NEG, [NEG, POS], '', 'exact', NEG),
      sel('AFB Grading', 'Not applicable', ['Not applicable','0 (No AFB/100 fields)','Scanty (1-9 AFB/100 fields)','1+ (10-99 AFB/100 fields)','2+ (1-10 AFB/field)','3+ (>10 AFB/field)'], '', 'none', null),
      free('Comment'),
    ],
  },

  // ─── STI PANEL ───────────────────────────────────────────────────────────
  sti: {
    label: 'STI Screening Panel',
    aliases: ['STI Panel','STI Screening Panel'],
    rows: [
      cat('STI Screening Panel'),
      sel('HIV 1&2 (1st Line)', NEG, [NEG,POS], '', 'exact', NEG),
      sel('HIV 1&2 (2nd Line)', '—', ['—',NEG,POS], '', 'none', null),
      sel('HIV Final', NEG, [NEG,POS,'Inconclusive'], '', 'exact', NEG),
      sel('VDRL (Syphilis)', 'Non-Reactive', ['Non-Reactive','Reactive','Weakly Reactive'], '', 'exact', 'Non-Reactive'),
      sel('VDRL Titre (if reactive)', '—', ['—','1:1','1:2','1:4','1:8','1:16','1:32','>1:32'], '', 'none', null),
      sel('HBsAg', NEG, [NEG,POS], '', 'exact', NEG),
      { ...sel('Urinalysis (Leucocytes)', NEG, [NEG,'Trace','1+','2+','3+'], 'Leu/µL', 'exact', NEG) },
      sel('Gonorrhoea NAAT', NEG, [NEG,POS,'Invalid'], '', 'exact', NEG),
      sel('Chlamydia NAAT', NEG, [NEG,POS,'Invalid'], '', 'exact', NEG),
      free('Comment'),
    ],
  },

  // ─── URINE TOXICOLOGY ────────────────────────────────────────────────────
  toxu: {
    label: 'Urine Drug Screen (Multi-Panel Toxicology)',
    aliases: ['Urine Toxicology','Toxicology (Urine)','Urine Drug Screen'],
    rows: [
      cat('Drug Screen Results'),
      neg('Amphetamines (AMP)'),
      neg('Benzodiazepines (BZO)'),
      neg('Cannabis / THC'),
      neg('Cocaine (COC)'),
      neg('Opiates (OPI)'),
      neg('MDMA / Ecstasy'),
      neg('Methadone (MTD)'),
      neg('Barbiturates (BAR)'),
      neg('PCP (Phencyclidine)'),
      neg('Buprenorphine (BUP)'),
      neg('Tricyclics (TCA)'),
      free('Comment'),
    ],
  },

  // ─── RAPID / QUALITATIVE TESTS ───────────────────────────────────────────
  bsmp: {
    label: 'Blood Slide for Malaria Parasites',
    aliases: ['BS for MPs','Blood Slide for Malaria Parasites','Malaria Parasites'],
    rows: [
      cat('Malaria Slide'),
      neg('Malaria Parasites'),
      sel('Species (if positive)', '—', ['—','Plasmodium falciparum','Plasmodium vivax','Plasmodium malariae','Plasmodium ovale','Mixed infection'], '', 'none', null),
      sel('Parasite Density', '—', ['—','+','++','+++','++++'], '', 'none', null),
      sel('Stage', '—', ['—','Ring forms','Trophozoites','Schizonts','Gametocytes'], '', 'none', null),
      free('Comment'),
    ],
  },

  malardt: {
    label: 'Malaria Rapid Diagnostic Test (PF/PAN)',
    aliases: ['Malaria RDT'],
    rows: [
      cat('Malaria RDT'),
      neg('Malaria RDT Result (P. falciparum)'),
      neg('Malaria RDT Result (Pan-antigen)'),
      free('Comment'),
    ],
  },

  widal: {
    label: 'Salmonella Antibody Test (Widal Test)',
    aliases: ['SAT','Salmonella','Salmonella Antibody Test','Widal Test'],
    rows: [
      cat('Widal Test Results'),
      sel('Salmonella typhi O', '<1:20', ['<1:20','1:20','1:40','1:80','1:160','1:320','>1:320'], '', 'none', null),
      sel('Salmonella typhi H', '<1:20', ['<1:20','1:20','1:40','1:80','1:160','1:320','>1:320'], '', 'none', null),
      sel('Salmonella paratyphi AH', '<1:20', ['<1:20','1:20','1:40','1:80','1:160','>1:160'], '', 'none', null),
      sel('Salmonella paratyphi BH', '<1:20', ['<1:20','1:20','1:40','1:80','1:160','>1:160'], '', 'none', null),
      sel('Clinical Significance', '—', ['—','Significant (≥1:160)','Borderline (1:80)','Not significant (<1:80)'], '', 'none', null),
      free('Comment'),
    ],
  },

  hpyl: {
    label: 'Helicobacter pylori Antigen Test (Stool)',
    aliases: ['H. pylori','H pylori','Helicobacter pylori'],
    rows: [cat('H. pylori Stool Antigen'), neg('H. pylori Antigen'), free('Comment')],
  },

  tblam: {
    label: 'Urinary Lipoarabinomannan Antigen (TB-LAM)',
    aliases: ['TB LAM','TB-LAM'],
    rows: [
      cat('TB LAM Ag Test'),
      neg('TB LAM Result'),
      sel('Band Intensity (if positive)', '—', ['—','Grade 1 (faint)','Grade 2','Grade 3','Grade 4 (strong)'], '', 'none', null),
      free('Comment'),
    ],
  },

  tbgx: {
    label: 'GeneXpert MTB/RIF',
    aliases: ['TB GeneXpert','GeneXpert'],
    rows: [
      cat('GeneXpert MTB/RIF'),
      sel('MTB Detected', NEG, ['Not Detected', 'Detected', 'Invalid', 'Error'], '', 'exact', 'Not Detected'),
      sel('Rifampicin Resistance', '—', ['—','Not Detected','Detected','Indeterminate'], '', 'none', null),
      sel('Quantity of MTB', '—', ['—','Very Low','Low','Medium','High'], '', 'none', null),
      free('Comment'),
    ],
  },

  pdtu: {
    label: 'Pregnancy Diagnostic Test – Urine bHCG',
    aliases: ['PDT (Urine)','Pregnancy Test Urine','PDT Urine'],
    rows: [cat('Urine PDT'), neg('bHCG (Urine)'), free('Comment')],
  },

  pdts: {
    label: 'Pregnancy Diagnostic Test – Serum bHCG (Quantitative)',
    aliases: ['PDT (Serum)','Pregnancy Test Serum','PDT Serum'],
    rows: [
      cat('Serum bHCG'),
      neg('bHCG (Qualitative)'),
      num('bHCG Quantitative', '', 'mIU/mL', 0, 5),
      free('Comment / Gestational Age Correlation'),
    ],
  },

  rf: {
    label: 'Rheumatoid Factor (Semi-quantitative)',
    aliases: ['RF','Rheumatoid Factor'],
    rows: [
      cat('RF Test'),
      neg('RF Result'),
      sel('RF Titre (if positive)', '—', ['—','1:20','1:40','1:80','1:160','>1:160'], 'IU/mL', 'none', null),
      free('Comment'),
    ],
  },

  asot: {
    label: 'Antistreptolysin O Titre (ASOT)',
    aliases: ['ASOT','Antistreptolysin O'],
    rows: [
      cat('ASOT'),
      sel('ASOT Result', NEG, [NEG, POS], '', 'exact', NEG),
      sel('Titre', '—', ['—','< 200 IU/mL','200 IU/mL','400 IU/mL','800 IU/mL','>800 IU/mL'], 'IU/mL', 'none', null),
      free('Comment'),
    ],
  },

  hiv: {
    label: 'HIV 1 & 2 Antibody Test (Rapid Algorithm)',
    aliases: ['HIV 1&2','HIV','HIV Test'],
    rows: [
      cat('HIV Rapid Testing'),
      neg('1st Line Test (Determine/Stat-Pak)'),
      sel('2nd Line Test (if 1st line +ve)', '—', ['—',NEG,POS], '', 'none', null),
      sel('Final Interpretation', NEG, [NEG,POS,'Inconclusive — Repeat'], '', 'exact', NEG),
      free('Comment'),
    ],
  },

  rota: {
    label: 'Rotavirus & Adenovirus Antigen Detection',
    aliases: ['Rota/Adeno','Rotavirus','Adenovirus','Rota'],
    rows: [
      cat('Viral Antigen Detection'),
      neg('Rotavirus Ag'),
      neg('Adenovirus Ag'),
      free('Comment'),
    ],
  },

  vdrl: {
    label: 'VDRL / Syphilis Test',
    aliases: ['VDRL','Syphilis','VDRL Test'],
    rows: [
      cat('VDRL Result'),
      sel('VDRL', 'Non-Reactive', ['Non-Reactive','Reactive','Weakly Reactive'], '', 'exact', 'Non-Reactive'),
      sel('Titre (if reactive)', '—', ['—','1:1','1:2','1:4','1:8','1:16','1:32','>1:32'], '', 'none', null),
      free('Comment'),
    ],
  },

  hbsag: {
    label: 'Hepatitis B Surface Antigen',
    aliases: ['HBsAg','Hepatitis B','HBsAg Test'],
    rows: [cat('HBsAg'), neg('HBsAg Result'), free('Comment')],
  },

  hcv: {
    label: 'Hepatitis C Virus Antibody Test',
    aliases: ['HCV','Hepatitis C','HCV Test'],
    rows: [cat('HCV Antibody'), neg('HCV Ab Result'), free('Comment')],
  },

  bruce: {
    label: 'Brucella Antibody Test',
    aliases: ['Brucella','Brucella Test','Brucella Agglutination'],
    rows: [
      cat('Brucella Serology'),
      neg('Rose Bengal Test (RBT)'),
      sel('SAT/Brucella Agglutination Titre', '—', ['—','<1:20','1:20','1:40','1:80','1:160','>1:160'], '', 'none', null),
      sel('Significance', '—', ['—','Not significant','Borderline','Significant (≥1:80)'], '', 'none', null),
      free('Comment'),
    ],
  },

  crp: {
    label: 'C-Reactive Protein (Quantitative)',
    aliases: ['CRP','C-Reactive Protein'],
    rows: [
      cat('CRP'),
      num('CRP', '', 'mg/L', 0, 10),
      free('Interpretation / Comment'),
    ],
  },
};

// ─── Lookup helper: find test definition by display name / alias ──────────
export function findTestDef(testName) {
  if (!testName) return null;
  const q = testName.toLowerCase().trim();
  for (const def of Object.values(TEST_DEFINITIONS)) {
    if (def.label.toLowerCase() === q) return def;
    if (def.aliases?.some(a => a.toLowerCase() === q)) return def;
    // partial match fallback
    if (def.aliases?.some(a => q.includes(a.toLowerCase()) || a.toLowerCase().includes(q))) return def;
    if (def.label.toLowerCase().includes(q) || q.includes(def.label.toLowerCase())) return def;
  }
  return null;
}

export default TEST_DEFINITIONS;
