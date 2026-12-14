// ─── Federal Tax Brackets 2026 ───────────────────────────────────────────────
// Source: IRS Rev. Proc. 2025-32 (IR-2025-103), tax year 2026, incl. OBBBA changes.
// Format: [upperBound, rateForThisBracket]
// The bracket applies to income from the previous upper bound up to this upper bound.

export const TAX_YEAR = 2026;

export const FEDERAL_BRACKETS = {
  single: [
    [12400,   0.10],
    [50400,   0.12],
    [105700,  0.22],
    [201775,  0.24],
    [256225,  0.32],
    [640600,  0.35],
    [Infinity, 0.37],
  ],
  married: [
    [24800,   0.10],
    [100800,  0.12],
    [211400,  0.22],
    [403550,  0.24],
    [512450,  0.32],
    [768700,  0.35],
    [Infinity, 0.37],
  ],
};

export const FEDERAL_STANDARD_DEDUCTION = {
  single:  16100,
  married: 32200,
};

// Child Tax Credit: $2,200 per qualifying child under 17 (OBBBA, 2025+)
export const CHILD_TAX_CREDIT = 2200;

// ─── FICA ────────────────────────────────────────────────────────────────────
export const SS_RATE      = 0.062;
export const SS_WAGE_BASE = 184500; // 2026 Social Security wage base (SSA)
export const MEDICARE_RATE               = 0.0145;
export const ADDITIONAL_MEDICARE_RATE    = 0.009;
export const ADDITIONAL_MEDICARE_THRESHOLD = { single: 200000, married: 250000 };

// ─── State Tax Data — tax year 2026 ─────────────────────────────────────────
// Base: Tax Foundation, "State Individual Income Tax Rates and Brackets, 2026"
// (rates as of Jan 1, 2026), updated for laws enacted during 2026 that apply
// retroactively to Jan 1, 2026: GA HB 463 (4.99%, $15k/$30k std. deduction),
// AR HB 1001/SB 1 (top 3.7%), SC H.4216 / Act 110 (1.99% / 5.21%),
// UT SB 60 (4.45%), WV SB 392 (rates cut ~5%).
// type: 'none' | 'flat' | 'brackets'; brackets are [upperBound, rate].
// deduction = state standard deduction + personal exemptions that work as deductions.
// credit = personal exemption/standard credits subtracted from the computed tax.
// Not modeled: local income taxes, dependent exemptions, income-based phaseouts
// other than CT's exemption and UT's taxpayer credit, deduction for federal tax (AL, OR).
export const STATE_DATA_YEAR = 2026;

export const STATE_TAX = {
  AL: { name: 'Alabama', type: 'brackets',
    single:  { deduction: 4500, credit: 0, brackets: [[500, 0.02], [3000, 0.04], [Infinity, 0.05]] },
    married: { deduction: 11500, credit: 0, brackets: [[1000, 0.02], [6000, 0.04], [Infinity, 0.05]] }, },

  AK: { name: 'Alaska', type: 'none' },

  AZ: { name: 'Arizona', type: 'flat', rate: 0.025,
    single:  { deduction: 8350, credit: 0 },
    married: { deduction: 16700, credit: 0 }, },

  AR: { name: 'Arkansas', type: 'brackets',
    single:  { deduction: 2470, credit: 29, brackets: [[4600, 0.02], [Infinity, 0.037]] },
    married: { deduction: 4940, credit: 58, brackets: [[4600, 0.02], [Infinity, 0.037]] }, },

  CA: { name: 'California', type: 'brackets',
    single:  { deduction: 5540, credit: 153, brackets: [[11079, 0.01], [26264, 0.02], [41452, 0.04], [57542, 0.06], [72724, 0.08], [371479, 0.093], [445771, 0.103], [742953, 0.113], [1000000, 0.123], [Infinity, 0.133]] },
    married: { deduction: 11080, credit: 306, brackets: [[22158, 0.01], [52528, 0.02], [82904, 0.04], [115084, 0.06], [145448, 0.08], [742958, 0.093], [891542, 0.103], [1000000, 0.113], [1485906, 0.123], [Infinity, 0.133]] }, },

  CO: { name: 'Colorado', type: 'flat', rate: 0.044,
    single:  { deduction: 16100, credit: 0 },
    married: { deduction: 32200, credit: 0 }, },

  CT: { name: 'Connecticut', type: 'brackets',
    single:  { deduction: 15000, credit: 0, brackets: [[10000, 0.02], [50000, 0.045], [100000, 0.055], [200000, 0.06], [250000, 0.065], [500000, 0.069], [Infinity, 0.0699]] },
    married: { deduction: 24000, credit: 0, brackets: [[20000, 0.02], [100000, 0.045], [200000, 0.055], [400000, 0.06], [500000, 0.065], [1000000, 0.069], [Infinity, 0.0699]] },
    // Personal exemption shrinks $1 per $1 of income above $30,000 single / $48,000 joint
    deductionPhaseout: { single: { start: 30000, rate: 1 }, married: { start: 48000, rate: 1 } }, },

  DE: { name: 'Delaware', type: 'brackets',
    single:  { deduction: 3250, credit: 110, brackets: [[2000, 0], [5000, 0.022], [10000, 0.039], [20000, 0.048], [25000, 0.052], [60000, 0.0555], [Infinity, 0.066]] },
    married: { deduction: 6500, credit: 220, brackets: [[2000, 0], [5000, 0.022], [10000, 0.039], [20000, 0.048], [25000, 0.052], [60000, 0.0555], [Infinity, 0.066]] }, },

  FL: { name: 'Florida', type: 'none' },

  GA: { name: 'Georgia', type: 'flat', rate: 0.0499,
    single:  { deduction: 15000, credit: 0 },
    married: { deduction: 30000, credit: 0 }, },

  HI: { name: 'Hawaii', type: 'brackets',
    single:  { deduction: 5544, credit: 0, brackets: [[9600, 0.014], [14400, 0.032], [19200, 0.055], [24000, 0.064], [36000, 0.068], [48000, 0.072], [125000, 0.076], [175000, 0.079], [225000, 0.0825], [275000, 0.09], [325000, 0.1], [Infinity, 0.11]] },
    married: { deduction: 11088, credit: 0, brackets: [[19200, 0.014], [28800, 0.032], [38400, 0.055], [48000, 0.064], [72000, 0.068], [96000, 0.072], [250000, 0.076], [350000, 0.079], [450000, 0.0825], [550000, 0.09], [650000, 0.1], [Infinity, 0.11]] }, },

  ID: { name: 'Idaho', type: 'brackets',
    single:  { deduction: 16100, credit: 0, brackets: [[4811, 0], [Infinity, 0.053]] },
    married: { deduction: 32200, credit: 0, brackets: [[9622, 0], [Infinity, 0.053]] }, },

  IL: { name: 'Illinois', type: 'flat', rate: 0.0495,
    single:  { deduction: 2925, credit: 0 },
    married: { deduction: 5850, credit: 0 }, },

  IN: { name: 'Indiana', type: 'flat', rate: 0.0295,
    single:  { deduction: 1000, credit: 0 },
    married: { deduction: 2000, credit: 0 }, },

  IA: { name: 'Iowa', type: 'flat', rate: 0.038,
    single:  { deduction: 16100, credit: 40 },
    married: { deduction: 32200, credit: 80 }, },

  KS: { name: 'Kansas', type: 'brackets',
    single:  { deduction: 12765, credit: 0, brackets: [[23000, 0.052], [Infinity, 0.0558]] },
    married: { deduction: 26560, credit: 0, brackets: [[46000, 0.052], [Infinity, 0.0558]] }, },

  KY: { name: 'Kentucky', type: 'flat', rate: 0.035,
    single:  { deduction: 3360, credit: 0 },
    married: { deduction: 3360, credit: 0 }, },

  LA: { name: 'Louisiana', type: 'flat', rate: 0.03,
    single:  { deduction: 12875, credit: 0 },
    married: { deduction: 25750, credit: 0 }, },

  ME: { name: 'Maine', type: 'brackets',
    single:  { deduction: 13650, credit: 0, brackets: [[27399, 0.058], [64849, 0.0675], [Infinity, 0.0715]] },
    married: { deduction: 27300, credit: 0, brackets: [[54849, 0.058], [129749, 0.0675], [Infinity, 0.0715]] }, },

  MD: { name: 'Maryland', type: 'brackets',
    single:  { deduction: 6550, credit: 0, brackets: [[1000, 0.02], [2000, 0.03], [3000, 0.04], [100000, 0.0475], [125000, 0.05], [150000, 0.0525], [250000, 0.055], [500000, 0.0575], [1000000, 0.0625], [Infinity, 0.065]] },
    married: { deduction: 13100, credit: 0, brackets: [[1000, 0.02], [2000, 0.03], [3000, 0.04], [150000, 0.0475], [175000, 0.05], [225000, 0.0525], [300000, 0.055], [600000, 0.0575], [1200000, 0.0625], [Infinity, 0.065]] }, },

  MA: { name: 'Massachusetts', type: 'brackets',
    single:  { deduction: 4400, credit: 0, brackets: [[1083150, 0.05], [Infinity, 0.09]] },
    married: { deduction: 8800, credit: 0, brackets: [[1083150, 0.05], [Infinity, 0.09]] }, },

  MI: { name: 'Michigan', type: 'flat', rate: 0.0425,
    single:  { deduction: 5900, credit: 0 },
    married: { deduction: 11800, credit: 0 }, },

  MN: { name: 'Minnesota', type: 'brackets',
    single:  { deduction: 15300, credit: 0, brackets: [[33310, 0.0535], [109430, 0.068], [203150, 0.0785], [Infinity, 0.0985]] },
    married: { deduction: 30600, credit: 0, brackets: [[48700, 0.0535], [193480, 0.068], [337930, 0.0785], [Infinity, 0.0985]] }, },

  MS: { name: 'Mississippi', type: 'brackets',
    single:  { deduction: 8300, credit: 0, brackets: [[10000, 0], [Infinity, 0.04]] },
    married: { deduction: 16600, credit: 0, brackets: [[10000, 0], [Infinity, 0.04]] }, },

  MO: { name: 'Missouri', type: 'brackets',
    single:  { deduction: 16100, credit: 0, brackets: [[1348, 0], [2696, 0.02], [4044, 0.025], [5392, 0.03], [6740, 0.035], [8088, 0.04], [9436, 0.045], [Infinity, 0.047]] },
    married: { deduction: 32200, credit: 0, brackets: [[1348, 0], [2696, 0.02], [4044, 0.025], [5392, 0.03], [6740, 0.035], [8088, 0.04], [9436, 0.045], [Infinity, 0.047]] }, },

  MT: { name: 'Montana', type: 'brackets',
    single:  { deduction: 16100, credit: 0, brackets: [[47500, 0.047], [Infinity, 0.0565]] },
    married: { deduction: 32200, credit: 0, brackets: [[95000, 0.047], [Infinity, 0.0565]] }, },

  NE: { name: 'Nebraska', type: 'brackets',
    single:  { deduction: 8850, credit: 176, brackets: [[4130, 0.0246], [24760, 0.0351], [Infinity, 0.0455]] },
    married: { deduction: 17700, credit: 352, brackets: [[8250, 0.0246], [49530, 0.0351], [Infinity, 0.0455]] }, },

  NV: { name: 'Nevada', type: 'none' },

  NH: { name: 'New Hampshire', type: 'none' },

  NJ: { name: 'New Jersey', type: 'brackets',
    single:  { deduction: 1000, credit: 0, brackets: [[20000, 0.014], [35000, 0.0175], [40000, 0.035], [75000, 0.0553], [500000, 0.0637], [1000000, 0.0897], [Infinity, 0.1075]] },
    married: { deduction: 2000, credit: 0, brackets: [[20000, 0.014], [50000, 0.0175], [70000, 0.0245], [80000, 0.035], [150000, 0.0553], [500000, 0.0637], [1000000, 0.0897], [Infinity, 0.1075]] }, },

  NM: { name: 'New Mexico', type: 'brackets',
    single:  { deduction: 16100, credit: 0, brackets: [[5500, 0.015], [16500, 0.032], [33500, 0.043], [66500, 0.047], [210000, 0.049], [Infinity, 0.059]] },
    married: { deduction: 32200, credit: 0, brackets: [[8000, 0.015], [25000, 0.032], [50000, 0.043], [100000, 0.047], [315000, 0.049], [Infinity, 0.059]] }, },

  NY: { name: 'New York', type: 'brackets',
    single:  { deduction: 8000, credit: 0, brackets: [[8500, 0.039], [11700, 0.044], [13900, 0.0515], [80650, 0.054], [215400, 0.059], [1077550, 0.0685], [5000000, 0.0965], [25000000, 0.103], [Infinity, 0.109]] },
    married: { deduction: 16050, credit: 0, brackets: [[17150, 0.039], [23600, 0.044], [27900, 0.0515], [161550, 0.054], [323200, 0.059], [2155350, 0.0685], [5000000, 0.0965], [25000000, 0.103], [Infinity, 0.109]] }, },

  NC: { name: 'North Carolina', type: 'flat', rate: 0.0399,
    single:  { deduction: 12750, credit: 0 },
    married: { deduction: 25500, credit: 0 }, },

  ND: { name: 'North Dakota', type: 'brackets',
    single:  { deduction: 16100, credit: 0, brackets: [[48475, 0], [244825, 0.0195], [Infinity, 0.025]] },
    married: { deduction: 32200, credit: 0, brackets: [[80975, 0], [298075, 0.0195], [Infinity, 0.025]] }, },

  OH: { name: 'Ohio', type: 'brackets',
    single:  { deduction: 2400, credit: 0, brackets: [[26050, 0], [Infinity, 0.0275]] },
    married: { deduction: 4800, credit: 0, brackets: [[26050, 0], [Infinity, 0.0275]] }, },

  OK: { name: 'Oklahoma', type: 'brackets',
    single:  { deduction: 7350, credit: 0, brackets: [[3750, 0], [4900, 0.025], [7200, 0.035], [Infinity, 0.045]] },
    married: { deduction: 14700, credit: 0, brackets: [[7500, 0], [9800, 0.025], [14400, 0.035], [Infinity, 0.045]] }, },

  OR: { name: 'Oregon', type: 'brackets',
    single:  { deduction: 2910, credit: 256, brackets: [[4550, 0.0475], [11400, 0.0675], [125000, 0.0875], [Infinity, 0.099]] },
    married: { deduction: 5820, credit: 512, brackets: [[9100, 0.0475], [22800, 0.0675], [250000, 0.0875], [Infinity, 0.099]] }, },

  PA: { name: 'Pennsylvania', type: 'flat', rate: 0.0307,
    single:  { deduction: 0, credit: 0 },
    married: { deduction: 0, credit: 0 }, },

  RI: { name: 'Rhode Island', type: 'brackets',
    single:  { deduction: 16450, credit: 0, brackets: [[82050, 0.0375], [186450, 0.0475], [Infinity, 0.0599]] },
    married: { deduction: 32900, credit: 0, brackets: [[82050, 0.0375], [186450, 0.0475], [Infinity, 0.0599]] }, },

  SC: { name: 'South Carolina', type: 'brackets',
    single:  { deduction: 0, credit: 0, brackets: [[30000, 0.0199], [Infinity, 0.0521]] },
    married: { deduction: 0, credit: 0, brackets: [[30000, 0.0199], [Infinity, 0.0521]] }, },

  SD: { name: 'South Dakota', type: 'none' },

  TN: { name: 'Tennessee', type: 'none' },

  TX: { name: 'Texas', type: 'none' },

  UT: { name: 'Utah', type: 'flat', rate: 0.0445,
    single:  { deduction: 0, credit: 966 },
    married: { deduction: 0, credit: 1932 },
    // Taxpayer credit (6% of federal std. deduction) shrinks by 1.3% of income above the threshold
    creditPhaseout: { single: { start: 18213, rate: 0.013 }, married: { start: 36426, rate: 0.013 } }, },

  VT: { name: 'Vermont', type: 'brackets',
    single:  { deduction: 12950, credit: 0, brackets: [[49400, 0.0335], [119700, 0.066], [249700, 0.076], [Infinity, 0.0875]] },
    married: { deduction: 25900, credit: 0, brackets: [[82500, 0.0335], [199450, 0.066], [304000, 0.076], [Infinity, 0.0875]] }, },

  VA: { name: 'Virginia', type: 'brackets',
    single:  { deduction: 9680, credit: 0, brackets: [[3000, 0.02], [5000, 0.03], [17000, 0.05], [Infinity, 0.0575]] },
    married: { deduction: 19360, credit: 0, brackets: [[3000, 0.02], [5000, 0.03], [17000, 0.05], [Infinity, 0.0575]] }, },

  WA: { name: 'Washington', type: 'none' },

  WV: { name: 'West Virginia', type: 'brackets',
    single:  { deduction: 2000, credit: 0, brackets: [[10000, 0.0211], [25000, 0.0281], [40000, 0.0316], [60000, 0.0422], [Infinity, 0.0458]] },
    married: { deduction: 4000, credit: 0, brackets: [[10000, 0.0211], [25000, 0.0281], [40000, 0.0316], [60000, 0.0422], [Infinity, 0.0458]] }, },

  WI: { name: 'Wisconsin', type: 'brackets',
    single:  { deduction: 14660, credit: 0, brackets: [[15110, 0.035], [51950, 0.044], [332720, 0.053], [Infinity, 0.0765]] },
    married: { deduction: 27240, credit: 0, brackets: [[20150, 0.035], [69260, 0.044], [443630, 0.053], [Infinity, 0.0765]] }, },

  WY: { name: 'Wyoming', type: 'none' },
};

// ─── Helpers (used by the client-side calculator script) ─────────────────────

/**
 * Calculate tax using progressive brackets.
 * @param {number} income - taxable income
 * @param {Array<[number, number]>} brackets - [upperBound, rate]
 */
export function calcBracketTax(income, brackets) {
  if (income <= 0) return 0;
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    if (income <= prev) break;
    const taxable = Math.min(income, limit) - prev;
    tax += taxable * rate;
    prev = limit;
  }
  return tax;
}

/**
 * Calculate federal income tax.
 */
export function calcFederalTax(gross, filingStatus, dependents) {
  const deduction = FEDERAL_STANDARD_DEDUCTION[filingStatus] ?? FEDERAL_STANDARD_DEDUCTION.single;
  const taxable = Math.max(0, gross - deduction);
  const brackets = FEDERAL_BRACKETS[filingStatus] ?? FEDERAL_BRACKETS.single;
  let tax = calcBracketTax(taxable, brackets);
  // Apply Child Tax Credit (up to $2,000 per dependent, cannot exceed tax liability)
  const ctc = Math.min(dependents * CHILD_TAX_CREDIT, tax);
  return Math.max(0, tax - ctc);
}

/**
 * Calculate state income tax.
 */
export function calcStateTax(gross, stateCode, filingStatus) {
  const state = STATE_TAX[stateCode];
  if (!state || state.type === 'none') return 0;

  const statusKey = filingStatus === 'married' ? 'married' : 'single';
  const cfg = state[statusKey] ?? state.single;
  let deduction = cfg?.deduction ?? 0;
  const dp = state.deductionPhaseout?.[statusKey];
  if (dp) deduction = Math.max(0, deduction - Math.max(0, gross - dp.start) * dp.rate);
  const taxable = Math.max(0, gross - deduction);

  let tax = 0;
  if (state.type === 'flat') tax = taxable * state.rate;
  else if (state.type === 'brackets') tax = calcBracketTax(taxable, cfg.brackets);

  let credit = cfg?.credit ?? 0;
  const cp = state.creditPhaseout?.[statusKey];
  if (cp) credit = Math.max(0, credit - Math.max(0, gross - cp.start) * cp.rate);
  return Math.max(0, tax - credit);
}

/**
 * Calculate FICA (Social Security + Medicare).
 */
export function calcFICA(gross, filingStatus) {
  const ss = Math.min(gross, SS_WAGE_BASE) * SS_RATE;
  const medicare = gross * MEDICARE_RATE;
  const addlMedicareThreshold = ADDITIONAL_MEDICARE_THRESHOLD[filingStatus] ?? ADDITIONAL_MEDICARE_THRESHOLD.single;
  const addlMedicare = Math.max(0, gross - addlMedicareThreshold) * ADDITIONAL_MEDICARE_RATE;
  return { ss, medicare: medicare + addlMedicare };
}

/**
 * Master calculation — returns all components as annual amounts.
 */
export function calculatePaycheck({ gross, stateCode, filingStatus, dependents }) {
  const federalTax  = calcFederalTax(gross, filingStatus, dependents);
  const stateTax    = calcStateTax(gross, stateCode, filingStatus);
  const { ss, medicare } = calcFICA(gross, filingStatus);
  const totalDeductions = federalTax + stateTax + ss + medicare;
  const netPay = gross - totalDeductions;
  return { gross, federalTax, stateTax, ss, medicare, totalDeductions, netPay };
}
