import {
  ConfidenceBand,
  Generation,
  KbBundle,
  KbEntry,
  KmVerdict,
  MatchMethod,
  MatchTraceStep,
  MatcherResult,
  Powertrain,
  UserData,
  ValuationBenchmark,
  Vehicle
} from '../types/extension';

export function norm(text: string): string {
  return (' ' + String(text || '').toLowerCase() + ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function padded(text: string): string {
  return ' ' + norm(text) + ' ';
}

function hasTok(p: string, token: string): boolean {
  return p.indexOf(' ' + token + ' ') !== -1;
}

export function extractSlugText(urlOrSlug?: string): string {
  if (!urlOrSlug) return '';
  const m = String(urlOrSlug).match(/\/item\/([^/?#]+)/i);
  const raw = m ? m[1] : String(urlOrSlug);
  const stripped = raw.replace(/-?iid-\d+$/i, '');
  return norm(stripped);
}

export function formatINRShort(inr: number | null | undefined): string {
  const n = Number(inr);
  if (!Number.isFinite(n) || n <= 0) return '';
  if (n >= 100000) {
    const lakh = Math.round((n / 100000) * 100) / 100;
    return 'Rs ' + lakh.toString().replace(/\.?0+$/, '') + ' lakh';
  }
  if (n >= 1000) return 'Rs ' + Math.round(n / 1000) + 'k';
  return 'Rs ' + n;
}

export function fmtNum(v: number | string | null | undefined): string {
  if (v == null || v === '') return '';
  const n = Number(v);
  if (!Number.isFinite(n)) return String(v);
  return (Math.round(n * 10) / 10).toString().replace(/\.0$/, '');
}

function unitText(unit: string | null | undefined): string {
  if (unit === 'KM_PER_L') return 'km/l';
  if (unit === 'KM_PER_KG') return 'km/kg';
  if (unit === 'KM_PER_CHARGE') return 'km/charge';
  return String(unit || '').toLowerCase();
}

export function parseAskingInr(text: string): number | null {
  const s = String(text || '');
  const lakhMatch = s.match(/(?:rs\.?|₹|inr)\s*([\d]+(?:\.[\d]+)?)\s*(?:lakh|lac|l\b)/i);
  if (lakhMatch) {
    const val = parseFloat(lakhMatch[1]);
    if (Number.isFinite(val) && val > 0.4 && val < 200) return Math.round(val * 100000);
  }
  const numMatch = s.match(/(?:rs\.?|₹|inr)\s*([\d,]{5,10})/i);
  if (numMatch) {
    const val = parseInt(numMatch[1].replace(/,/g, ''), 10);
    if (Number.isFinite(val) && val >= 40000 && val <= 30000000) return val;
  }
  return null;
}

export function parseStats(text: string): { year: number; km: number | null } {
  const s = String(text || '');
  let km: number | null = null;
  const kmMatch = s.match(/([\d,]{2,9})\s*km\b/i);
  if (kmMatch) {
    const val = parseInt(kmMatch[1].replace(/,/g, ''), 10);
    if (Number.isFinite(val) && val >= 0 && val <= 999999) km = val;
  }
  const lineYear = s.match(/\b(20[0-2]\d|199\d)\s*[-–·/]\s*[\d,]+\s*km/i);
  if (lineYear) {
    return { year: parseInt(lineYear[1], 10), km };
  }
  const plainYear = s.match(/\b(20[0-2]\d|199\d)\b/);
  return { year: plainYear ? parseInt(plainYear[1], 10) : 0, km };
}

export function computeKmVerdict(
  stats: { year: number; km: number | null },
  isEV: boolean
): KmVerdict | null {
  if (stats.km == null) return null;
  const currentYear = new Date().getFullYear();
  const age = stats.year > 0 ? Math.max(1, currentYear - stats.year) : null;
  const kmPerYear = age ? Math.round(stats.km / age) : null;
  const kmFmt = stats.km.toLocaleString('en-IN');
  const kpyFmt = kmPerYear != null ? kmPerYear.toLocaleString('en-IN') : null;

  if (stats.km >= 80000) {
    return {
      level: 'bad',
      title: 'Red flag km',
      detail: `${kmFmt} km overall${kpyFmt ? `, about ${kpyFmt} km/year` : ''}. High wear risk; verify complete service invoices.`,
      kmPerYear
    };
  }
  if (isEV && stats.km > 60000) {
    return {
      level: 'warn',
      title: 'Check battery SOH',
      detail: `${kmFmt} km on an EV${kpyFmt ? ` (~${kpyFmt} km/year)` : ''}. Require OEM battery health report before making an offer.`,
      kmPerYear
    };
  }
  if (stats.km > 60000 || (kmPerYear != null && kmPerYear >= 28000)) {
    return {
      level: 'warn',
      title: 'Check carefully',
      detail: `${kmFmt} km overall${kpyFmt ? `, about ${kpyFmt} km/year` : ''}. Higher running; inspect clutch, suspension, and records.`,
      kmPerYear
    };
  }
  if (stats.km <= 30000 && (kmPerYear == null || kmPerYear <= 20000)) {
    return {
      level: 'good',
      title: 'Good buy zone',
      detail: `${kmFmt} km overall${kpyFmt ? `, about ${kpyFmt} km/year` : ''}. Low running — confirm odometer authenticity.`,
      kmPerYear
    };
  }
  return {
    level: 'ok',
    title: 'Reasonable km',
    detail: `${kmFmt} km overall${kpyFmt ? `, about ${kpyFmt} km/year` : ''}. Normal for this age - do check the service record.`,
    kmPerYear
  };
}

export function budgetText(askingInr: number | null, ud: UserData): string {
  if (!ud?.buyer || askingInr == null || askingInr <= 0) return '';
  const b = ud.buyer;
  const askTxt = formatINRShort(askingInr);
  if (b.preferredMaxInr && askingInr <= b.preferredMaxInr) {
    return `${askTxt} - inside your preferred budget (${formatINRShort(b.preferredMinInr)}-${formatINRShort(b.preferredMaxInr)})`;
  }
  if (b.maxBudgetInr && askingInr <= b.maxBudgetInr) {
    return `${askTxt} - within your max budget ${formatINRShort(b.maxBudgetInr)} (above preferred band)`;
  }
  if (b.maxBudgetInr) {
    return `${askTxt} - above your max budget ${formatINRShort(b.maxBudgetInr)}`;
  }
  return '';
}

export function findBenchmark(
  ud: UserData,
  vehicleId: string | null,
  generationId: string | null,
  fuel: string | null,
  year: number,
  km: number | null
): ValuationBenchmark | null {
  if (!ud?.benchmarks?.length || !vehicleId) return null;
  let best: ValuationBenchmark | null = null;
  let bestScore = -1;
  for (const b of ud.benchmarks) {
    if (b.vehicle_id && b.vehicle_id !== vehicleId) continue;
    const fv = b.fair_value_inr || {};
    if (fv.low == null && fv.mid == null && fv.high == null) continue;
    let score = 0;
    if (b.generation_id && generationId) {
      score += b.generation_id === generationId ? 3 : -2;
    }
    if (b.fuel_type && fuel) {
      score += b.fuel_type === fuel ? 2 : -2;
    }
    if (year && b.model_year) {
      const d = Math.abs(year - b.model_year);
      if (d === 0) score += 2;
      else if (d <= 1) score += 1;
    }
    const band = b.odometer_band_km || {};
    if (km != null && band.min != null && band.max != null) {
      score += km >= band.min && km <= band.max ? 2 : -1;
    }
    if (score > bestScore) {
      best = b;
      bestScore = score;
    }
  }
  return best;
}

export function formatPowertrainSummary(gen: Generation | null): string {
  if (!gen || !gen.powertrains?.length) return '';
  const parts: string[] = [];
  for (const pt of gen.powertrains) {
    const label =
      pt.fuel === 'ELECTRIC'
        ? 'EV'
        : pt.fuel.charAt(0) + pt.fuel.slice(1).toLowerCase();
    if (pt.real?.value != null) {
      parts.push(`${label} ~${fmtNum(pt.real.value)} ${unitText(pt.real.unit)}`);
    } else if (pt.battery?.claimedRangeKm?.length) {
      parts.push(`${label} ${pt.battery.claimedRangeKm.map(fmtNum).join('/')} km claimed`);
    } else if (pt.claimed?.value != null) {
      parts.push(`${label} ${fmtNum(pt.claimed.value)} ${unitText(pt.claimed.unit)} claimed`);
    } else {
      parts.push(label);
    }
  }
  return Array.from(new Set(parts)).join(' · ');
}

function vehicleNames(v: Vehicle): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (s?: string) => {
    const n = norm(s || '');
    if (n && !seen.has(n)) {
      seen.add(n);
      out.push(n);
    }
  };
  (v.aliases || []).forEach(add);
  if (v.make && v.model) add(`${v.make} ${v.model}`);
  if (v.model) add(v.model);
  return out;
}

function selectKbEntry(kb: KbBundle, text: string): KbEntry | null {
  const t = padded(text);
  const yearMatch = t.match(/\b(20\d{2}|19\d{2})\b/);
  const year = yearMatch ? parseInt(yearMatch[1], 10) : 0;
  const byId = (id: string) => kb.entries.find((e) => e.id === id) || null;

  if (t.indexOf(' nexon ev') !== -1) {
    if (hasTok(t, 'max')) return byId('nexon-ev-max');
    if (t.indexOf(' ev 45 ') !== -1 || t.indexOf('45kwh') !== -1 || t.indexOf('45 kwh') !== -1) {
      return byId('nexon-ev-45');
    }
    if (year >= 2023) return byId('nexon-ev-facelift');
    if (year > 0 && year <= 2022) return byId('nexon-ev-gen1');
  }
  if (t.indexOf(' nexon') !== -1 && t.indexOf(' nexon ev') === -1) {
    const isFl =
      t.indexOf(' facelift') !== -1 ||
      t.indexOf(' fearless') !== -1 ||
      t.indexOf(' creative') !== -1 ||
      year >= 2023;
    const isPre = t.indexOf(' pre facelift') !== -1 || (year > 0 && year <= 2022);
    if (t.indexOf(' cng') !== -1) return byId('nexon-cng');
    if (t.indexOf(' diesel') !== -1) return byId(isFl && !isPre ? 'nexon-diesel-facelift' : 'nexon-diesel');
    if (t.indexOf(' petrol') !== -1) return byId(isFl && !isPre ? 'nexon-petrol-facelift' : 'nexon-petrol');
    return byId('nexon-generic');
  }

  let best: KbEntry | null = null;
  let bestLen = -1;
  for (const e of kb.entries) {
    for (const alias of e.aliases || []) {
      const a = norm(alias);
      if (a && t.indexOf(a) !== -1 && a.length > bestLen) {
        best = e;
        bestLen = a.length;
      }
    }
  }
  return best;
}

// =========================================================================
// 1. OLD MATCHER (Faithful port of repo's ud-match.js)
// =========================================================================

export function runOldMatcher(cardText: string, ud: UserData, kb: KbBundle): MatcherResult {
  const p = padded(cardText);
  const trace: MatchTraceStep[] = [];
  trace.push({
    stage: 'Normalize',
    detail: 'Strip punctuation from card text only (ignores URL slug).',
    result: norm(cardText).slice(0, 80) || '(empty)'
  });

  // Exact boundary/phrase match
  let vehicle: Vehicle | null = null;
  let matchedAlias: string | null = null;
  let bestScore = -1;
  let method: MatchMethod = 'none';

  for (const v of ud.vehicles) {
    for (const name of vehicleNames(v)) {
      const hit =
        p.indexOf(' ' + name + ' ') !== -1 ||
        (name.indexOf(' ') !== -1 && p.indexOf(name) !== -1);
      if (hit && name.length > bestScore) {
        vehicle = v;
        matchedAlias = name;
        bestScore = name.length;
        method = 'exact_phrase';
      }
    }
  }

  // Strict all-token fallback
  if (!vehicle) {
    const tokenSet = new Set(norm(p).split(' ').filter(Boolean));
    for (const v of ud.vehicles) {
      for (const name of vehicleNames(v)) {
        const toks = name.split(' ').filter((w) => w.length >= 2);
        if (!toks.length) continue;
        let all = true;
        let score = 0;
        for (const tok of toks) {
          score += tok.length;
          if (!tokenSet.has(tok)) {
            all = false;
            break;
          }
        }
        if (all && score > bestScore) {
          vehicle = v;
          matchedAlias = name;
          bestScore = score;
          method = 'token_all';
        }
      }
    }
  }

  trace.push({
    stage: 'Vehicle Match',
    detail: vehicle
      ? `Matched via ${method === 'exact_phrase' ? 'exact phrase' : 'all-token fallback'}`
      : 'No exact phrase or all-token match found in user-data.js.',
    result: vehicle ? `${vehicle.make} ${vehicle.model} ("${matchedAlias}")` : 'MISS'
  });

  // Old detectYear grabs the FIRST 4-digit year anywhere
  const ym = p.match(/\b(20\d{2}|19\d{2})\b/);
  const year = ym ? parseInt(ym[1], 10) : 0;

  // Old detectFuel checks only exact words
  let fuel: string | null = null;
  if (hasTok(p, 'ev') || hasTok(p, 'electric')) fuel = 'ELECTRIC';
  else if (hasTok(p, 'hybrid')) fuel = 'HYBRID';
  else if (hasTok(p, 'cng')) fuel = 'CNG';
  else if (hasTok(p, 'diesel')) fuel = 'DIESEL';
  else if (hasTok(p, 'petrol')) fuel = 'PETROL';

  trace.push({
    stage: 'Year / Fuel',
    detail: 'Old regex grabs first 4-digit year & literal fuel keyword only.',
    result: `Year: ${year || 'none'} · Fuel: ${fuel || 'not shown'}`
  });

  let generation: Generation | null = null;
  if (vehicle && vehicle.generations?.length) {
    const scored = vehicle.generations.map((g) => {
      let score = 0;
      const inRange =
        !year || (year >= (g.yearStart || 0) && (g.yearEnd == null || year <= g.yearEnd));
      if (inRange) score += 10;
      if (fuel) {
        const hasFuel = (g.powertrains || []).some((pt) => pt.fuel === fuel);
        score += hasFuel ? 8 : -8;
      }
      const idLabel = norm((g.id || '') + ' ' + (g.label || ''));
      if (
        p.indexOf('facelift') !== -1 &&
        idLabel.indexOf('facelift') !== -1 &&
        idLabel.indexOf('pre facelift') === -1
      ) {
        score += 6;
      }
      if (year && g.yearStart && g.yearStart <= year) {
        score += Math.min(4, (g.yearStart - 2000) / 10);
      }
      return { g, score };
    });
    scored.sort((a, b) => b.score - a.score);
    generation = scored[0].g;
  }

  let powertrain: Powertrain | null = null;
  if (generation && fuel) {
    const pool = (generation.powertrains || []).filter((pt) => pt.fuel === fuel);
    powertrain = pool[0] || null;
  }

  const kbEntry = selectKbEntry(kb, cardText);
  const stats = parseStats(cardText);
  const askingInr = parseAskingInr(cardText);
  const isEV =
    fuel === 'ELECTRIC' || Boolean(kbEntry && /ev|electric/i.test(kbEntry.id));
  const benchmark = findBenchmark(
    ud,
    vehicle?.id || null,
    generation?.id || null,
    fuel,
    year || stats.year,
    stats.km
  );

  return {
    engine: 'old',
    vehicle,
    kbEntry,
    generation,
    powertrain,
    fuel,
    fuelSource: fuel ? 'literal keyword' : null,
    year,
    yearSource: year ? 'first 4-digit match' : null,
    km: stats.km,
    askingInr,
    gearboxHint: null,
    trimHint: null,
    method,
    matchedAlias,
    matchedScore: bestScore > 0 ? bestScore : 0,
    editDistance: vehicle ? 0 : null,
    confidence: vehicle ? 'exact' : 'none',
    slugExtracted: '',
    powertrainSummary: '',
    onRoadText: kbEntry ? kb.onRoad[kbEntry.id] || '' : '',
    benchmark,
    budgetMessage: budgetText(askingInr, ud),
    verdict: computeKmVerdict({ year: year || stats.year, km: stats.km }, isEV),
    trace,
    candidates: []
  };
}

// =========================================================================
// 2. NEW FUZZY MATCHER (Multi-stage upgraded engine)
// =========================================================================

function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function collapseCompound(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

const ENGINE_FUEL_CLUES: Array<{ pattern: RegExp; fuel: string; label: string }> = [
  { pattern: /\b(ev|bev|electric|kwh|pmsm|empowered)\b|\.ev\b/i, fuel: 'ELECTRIC', label: 'EV/battery keyword' },
  { pattern: /\b(i[\s-]?cng|s[\s-]?cng|hy[\s-]?cng|cng|twin[\s-]?cylinder)\b/i, fuel: 'CNG', label: 'CNG badge' },
  { pattern: /\b(strong\s+hybrid|mild\s+hybrid|e[\s-]?cvt|e:?hev|smart\s+hybrid|neodrive|hybrid)\b/i, fuel: 'HYBRID', label: 'Hybrid keyword' },
  { pattern: /\b(diesel|dsl|revotorq|kryojet|kryotec|crdi|tdci|dci|i[\s-]?dtec|ddis|multijet|tdi|mjd|m[\s-]?hawk)\b/i, fuel: 'DIESEL', label: 'Diesel engine code' },
  { pattern: /\b(petrol|revotron|hyperion|i[\s-]?vtec|vtec|kappa|tgdi|tsi|mpi|k12|k15|smartstream|dualjet|boosterjet|ecoboost|m[\s-]?stallion|vti|dsg|dca)\b/i, fuel: 'PETROL', label: 'Petrol engine code' }
];

const GEARBOX_CLUES: Array<{ pattern: RegExp; label: string; codes: string[] }> = [
  { pattern: /\b(dca|dct|dsg)\b/i, label: 'DCA / DCT / DSG', codes: ['DCA', 'DCT'] },
  { pattern: /\b(cvt|e[\s-]?cvt|ivt)\b/i, label: 'CVT / iVT', codes: ['CVT'] },
  { pattern: /\b(amt|ags|ez[\s-]?shift|easy[\s-]?r)\b/i, label: 'AMT', codes: ['AMT'] },
  { pattern: /\b(imt)\b/i, label: 'iMT', codes: ['IMT'] },
  { pattern: /\b(at|automatic|tc|torque\s+converter)\b/i, label: 'Automatic', codes: ['AT', 'CVT', 'DCT', 'DCA', 'AMT'] },
  { pattern: /\b(mt|manual)\b/i, label: 'Manual', codes: ['MT'] }
];

const TRIM_GEN_HINTS: Record<string, Array<{ tokens: string[]; genMatch: string; label: string }>> = {
  TATA_NEXON: [
    { tokens: ['fearless', 'creative', 'pure', 'smart', 'dca'], genMatch: 'GEN2', label: 'Gen 2 facelift trim' },
    { tokens: ['xz', 'xz+', 'xzplus', 'xza', 'xm', 'xma', 'xe', 'kaziranga', 'dark'], genMatch: 'GEN1_FACELIFT', label: 'Gen 1 trim' }
  ],
  MARUTI_BALENO: [
    { tokens: ['cng', 'scng', '360', 'hud'], genMatch: 'GEN2', label: 'Gen 2 feature/fuel' }
  ],
  MARUTI_BREZZA: [
    { tokens: ['vitara', 'zdi', 'vdi', 'ldi', 'ddis'], genMatch: 'GEN1', label: 'Gen 1 Vitara Brezza' },
    { tokens: ['zxi', 'vxi', 'lxi', 'cng'], genMatch: 'GEN2', label: 'Gen 2 Brezza' }
  ],
  HYUNDAI_I20: [
    { tokens: ['elite', 'active', 'crdi', '1 4'], genMatch: 'ELITE', label: 'Elite i20 clue' },
    { tokens: ['n line', 'nline', 'ivt', 'dct', 'bose'], genMatch: 'GEN3', label: 'Gen 3 i20 clue' }
  ]
};

const STOP_WORDS = new Set([
  'maruti', 'suzuki', 'maruthi', 'tata', 'hyundai', 'honda', 'mahindra',
  'ford', 'renault', 'nissan', 'kia', 'mg', 'toyota', 'skoda', 'volkswagen',
  'vw', 'nexa', 'for', 'sale', 'rs', 'inr', 'km', 'kms', 'owner', 'first',
  'second', 'single', 'good', 'condition', 'excellent', 'model', 'car', 'well',
  'maintained', 'bengaluru', 'bangalore', 'yesterday', 'today', 'plus',
  'optional', 'turbo', 'dual', 'tone', 'luxury', 'lux', 'tech', 'manual',
  'automatic', 'petrol', 'diesel', 'cng', 'amt', 'cvt', 'dct', 'dca', 'dsg',
  'imt', 'ivt', 'vxi', 'zxi', 'lxi', 'alpha', 'zeta', 'delta', 'sigma', 'asta',
  'sportz', 'magna', 'era', 'titanium', 'trend', 'rxz', 'rxt', 'rxl', 'xv',
  'xl', 'xz', 'xm', 'xe', 'sx', 'htk', 'htx', 'gtx', 'hte', 'ax3', 'ax5',
  'ax7', 'w8', 'w6', 'w4', 'vx', 'zx', 'ex', 'gt', 's', 'e', 'o', 'at', 'mt',
  'ac', 'abs'
]);

const KNOWN_MAKE_SYNONYMS: Record<string, string> = {
  maruthi: 'maruti',
  hyndai: 'hyundai',
  hundai: 'hyundai',
  hyudai: 'hyundai',
  mahindhra: 'mahindra',
  tatta: 'tata',
  renaul: 'renault',
  volkswagon: 'volkswagen',
  skda: 'skoda',
  toyoto: 'toyota',
  nissan: 'nissan',
  hond: 'honda'
};

function detectYearSmart(rawCard: string, rawSlug: string): { year: number; source: string | null } {
  const combined = `${rawCard}\n${rawSlug}`;
  // 1. Prefer year directly paired with km (OLX card signature: "2023 - 39,000 km")
  const kmPaired = combined.match(/\b(20[0-2]\d|199\d)\s*[-–·/,\s]{1,6}[\d,]+\s*km\b/i);
  if (kmPaired) {
    return { year: parseInt(kmPaired[1], 10), source: 'card year + km pair' };
  }
  // 2. Ignore years next to "upgrading to", "looking for", "exchange", "next"
  const cleaned = combined.replace(
    /\b(?:upgrading\s+to|upgrade\s+to|buying|exchange\s+for|want\s+to\s+buy)\s+(?:a\s+)?(20[2-3]\d)/gi,
    ' '
  );
  const slugMatch = rawSlug.match(/\b(20[0-2]\d|199\d)\b/);
  const currentMax = new Date().getFullYear();
  const candidates = Array.from(cleaned.matchAll(/\b(20[0-2]\d|199\d)\b/g))
    .map((m) => parseInt(m[1], 10))
    .filter((y) => y >= 1998 && y <= currentMax);

  if (candidates.length > 0) {
    return { year: candidates[0], source: 'filtered listing year' };
  }
  if (slugMatch) {
    const sy = parseInt(slugMatch[1], 10);
    if (sy >= 1998 && sy <= currentMax) {
      return { year: sy, source: 'URL slug' };
    }
  }
  return { year: 0, source: null };
}

function detectFuelSmart(combinedText: string, cardOnly: string): { fuel: string | null; source: string | null } {
  // Check explicit card keywords first, then engine codes & URL slug
  for (const rule of ENGINE_FUEL_CLUES) {
    if (rule.pattern.test(cardOnly)) {
      return { fuel: rule.fuel, source: `${rule.label} (card)` };
    }
  }
  for (const rule of ENGINE_FUEL_CLUES) {
    if (rule.pattern.test(combinedText)) {
      return { fuel: rule.fuel, source: `${rule.label} (slug/context)` };
    }
  }
  return { fuel: null, source: null };
}

function detectGearbox(combinedText: string): { label: string | null; codes: string[] } {
  for (const g of GEARBOX_CLUES) {
    if (g.pattern.test(combinedText)) return { label: g.label, codes: g.codes };
  }
  return { label: null, codes: [] };
}

function normalizeWithSynonyms(s: string): string {
  return norm(s)
    .split(' ')
    .filter(Boolean)
    .map((tok) => KNOWN_MAKE_SYNONYMS[tok] || tok)
    .join(' ');
}

function isExcludedByTerms(v: Vehicle, p: string, compactText: string): boolean {
  if (!v.excludeTerms?.length) return false;
  for (const ex of v.excludeTerms) {
    const nex = norm(ex);
    if (nex && (p.indexOf(' ' + nex + ' ') !== -1 || compactText.indexOf(collapseCompound(ex)) !== -1)) {
      return true;
    }
  }
  return false;
}

export function runNewMatcher(
  cardText: string,
  urlSlug: string,
  ud: UserData,
  kb: KbBundle
): MatcherResult {
  const slugExtracted = extractSlugText(urlSlug);
  const rawCombined = [cardText, slugExtracted].filter(Boolean).join('\n');
  const normCard = normalizeWithSynonyms(cardText);
  const normCombined = normalizeWithSynonyms(rawCombined);
  const p = ' ' + normCombined + ' ';
  const pSlug = slugExtracted ? ' ' + normalizeWithSynonyms(slugExtracted) + ' ' : '';
  const compactCard = collapseCompound(normCard);
  const compactCombined = collapseCompound(normCombined);
  const tokens = normCombined.split(' ').filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  const rawTokens = normCombined.split(' ').filter(Boolean);

  // Detect fuel, EV presence, year, gearbox early (for disambiguation!)
  const fuelInfo = detectFuelSmart(rawCombined, cardText);
  const hasEvSignal = fuelInfo.fuel === 'ELECTRIC' || /\b(ev|bev|electric)\b|\.ev\b/i.test(rawCombined);
  const yearInfo = detectYearSmart(cardText, slugExtracted);
  const gbInfo = detectGearbox(rawCombined);

  const trace: MatchTraceStep[] = [];
  trace.push({
    stage: 'Normalize & Slug',
    detail: slugExtracted
      ? 'Extracted tokens from URL slug and merged with card text.'
      : 'Applied make-synonym fixes (e.g. Maruthi → Maruti) and punctuation strip.',
    result: (normCombined || '(empty)').slice(0, 96)
  });

  // Also check if user has TATA_NEXON_EV or similar dedicated EV model
  const candidates: Array<{
    vehicle: Vehicle;
    alias: string;
    score: number;
    method: MatchMethod;
    distance: number | null;
  }> = [];

  for (const v of ud.vehicles) {
    if (isExcludedByTerms(v, p, compactCombined)) continue;

    // Smart protection: avoid matching EV listings to generic ICE vehicle when EV keyword is present AND it's a pure ICE model
    const isPureEvVehicle = v.generations.every((g) =>
      g.powertrains.every((pt) => pt.fuel === 'ELECTRIC')
    );
    const hasEvPowertrain = v.generations.some((g) =>
      g.powertrains.some((pt) => pt.fuel === 'ELECTRIC')
    );
    const evBonus =
      hasEvSignal && isPureEvVehicle ? 18 : hasEvSignal && !hasEvPowertrain ? -14 : 0;

    const bestHolder: {
      current: {
        alias: string;
        score: number;
        method: MatchMethod;
        distance: number | null;
      } | null;
    } = { current: null };

    const consider = (
      alias: string,
      score: number,
      method: MatchMethod,
      distance: number | null
    ) => {
      const adj = score + evBonus;
      if (!bestHolder.current || adj > bestHolder.current.score) {
        bestHolder.current = { alias, score: adj, method, distance };
      }
    };

    const aliasList = vehicleNames(v);
    // Also add stripped model-name without punctuation for XUV 3XO / XUV300 etc.
    if (v.id === 'MAHINDRA_XUV300') {
      aliasList.push('xuv 300', 'xuv 3xo', 'xuv3xo');
    }

    for (const rawAlias of aliasList) {
      const alias = normalizeWithSynonyms(rawAlias);
      if (!alias) continue;
      const aCompact = collapseCompound(alias);
      const aTokens = alias.split(' ').filter((w) => w.length >= 2);
      const modelCoreTokens = norm(v.model)
        .split(' ')
        .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

      // Tier 1: Exact boundary phrase in card/combined
      if (p.indexOf(' ' + alias + ' ') !== -1) {
        const isSlugOnly =
          (' ' + normCard + ' ').indexOf(' ' + alias + ' ') === -1 &&
          pSlug.indexOf(' ' + alias + ' ') !== -1;
        consider(
          rawAlias,
          60 + Math.min(28, alias.length * 1.4),
          isSlugOnly ? 'slug_phrase' : 'exact_phrase',
          0
        );
        continue;
      }

      // Tier 2: Compound space/hyphen collapse (Eco Sport ↔ EcoSport, XUV 300 ↔ XUV300, i 20 ↔ i20)
      if (aCompact.length >= 3 && compactCombined.indexOf(aCompact) !== -1) {
        // Avoid short numeric/letter collisions (e.g. "i20" only ok if standalone or make present)
        const isTiny = aCompact.length <= 3;
        const makeNorm = normalizeWithSynonyms(v.make);
        const hasMake = rawTokens.some((t) => t === makeNorm || t === 'hyundai' && v.make === 'Hyundai');
        if (!isTiny || hasMake || new RegExp(`\\b${aCompact.split('').join('[\\s\\-]*')}\\b`).test(normCombined)) {
          const score =
            (compactCard.indexOf(aCompact) !== -1 ? 54 : 50) +
            Math.min(22, aCompact.length * 1.5);
          consider(rawAlias, score, 'compound_norm', 0);
          continue;
        }
      }

      // Tier 3: All tokens present (handles "Maruti Suzuki Swift", "Grand i 10 Nios")
      if (aTokens.length >= 2) {
        const tokenSet = new Set(rawTokens);
        const allPresent = aTokens.every(
          (tok) => tokenSet.has(tok) || compactCombined.indexOf(tok) !== -1
        );
        if (allPresent) {
          consider(rawAlias, 46 + aTokens.length * 6, 'token_all', 0);
          continue;
        }
      }

      // Tier 4: Fuzzy typo match on core model tokens (Damerau-Levenshtein)
      // Check against single tokens AND adjacent bigrams (e.g. "grnd i10" / "eco sport")
      const candidateWords = [...tokens];
      for (let i = 0; i < rawTokens.length - 1; i++) {
        candidateWords.push(rawTokens[i] + rawTokens[i + 1]);
      }

      // Match single-word model core (e.g., "breeza" -> "brezza", "balno" -> "baleno", "altrozz" -> "altroz")
      if (modelCoreTokens.length === 1 && modelCoreTokens[0].length >= 4) {
        const target = modelCoreTokens[0];
        const maxDist = target.length <= 5 ? 1 : target.length <= 8 ? 2 : 2;
        for (const word of candidateWords) {
          if (word.length < 3 || Math.abs(word.length - target.length) > maxDist) continue;
          const dist = damerauLevenshtein(word, target);
          if (dist > 0 && dist <= maxDist) {
            const sim = 1 - dist / Math.max(word.length, target.length);
            if (sim >= 0.68) {
              const makeBonus = rawTokens.includes(normalizeWithSynonyms(v.make)) ? 8 : 0;
              consider(rawAlias, Math.round(30 + sim * 22 + makeBonus), 'fuzzy_typo', dist);
            }
          }
        }
      } else if (aTokens.length >= 2) {
        // Multi-word fuzzy match (e.g. "Grnd i 10 Nioz" -> "Grand i10 Nios", "Vitara Breeza" -> "Vitara Brezza")
        let matchedCount = 0;
        let totalDist = 0;
        const allNormTokens = [...rawTokens];
        for (let i = 0; i < rawTokens.length - 1; i++) {
          allNormTokens.push(rawTokens[i] + rawTokens[i + 1]);
        }
        for (const at of aTokens) {
          if (allNormTokens.includes(at)) {
            matchedCount++;
            continue;
          }
          if (at.length >= 4) {
            let bestTokDist = 99;
            for (const rt of allNormTokens) {
              if (rt.length < 3 || Math.abs(rt.length - at.length) > 2) continue;
              const d = damerauLevenshtein(rt, at);
              if (d < bestTokDist) bestTokDist = d;
            }
            const allowed = at.length <= 5 ? 1 : 2;
            if (bestTokDist <= allowed) {
              matchedCount++;
              totalDist += bestTokDist;
            }
          }
        }
        if (matchedCount === aTokens.length && totalDist > 0) {
          consider(rawAlias, Math.max(26, 48 - totalDist * 5 + aTokens.length * 4), 'fuzzy_typo', totalDist);
        } else if (
          aTokens.length >= 3 &&
          matchedCount >= aTokens.length - 1 &&
          totalDist <= 2
        ) {
          consider(rawAlias, Math.max(24, 38 - totalDist * 4 + matchedCount * 4), 'fuzzy_typo', totalDist);
        }
      }
    }

    if (bestHolder.current) {
      candidates.push({
        vehicle: v,
        alias: bestHolder.current.alias,
        score: bestHolder.current.score,
        method: bestHolder.current.method,
        distance: bestHolder.current.distance
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  const top = candidates[0] || null;
  const vehicle = top && top.score >= 22 ? top.vehicle : null;

  // Determine confidence band
  let confidence: ConfidenceBand = 'none';
  if (vehicle && top) {
    if (top.method === 'exact_phrase') confidence = 'exact';
    else if (
      top.method === 'compound_norm' ||
      top.method === 'slug_phrase' ||
      top.method === 'token_all'
    ) {
      confidence = 'high';
    } else {
      confidence = 'fuzzy';
    }
  }

  trace.push({
    stage: 'Fuzzy Model Match',
    detail: vehicle && top
      ? `Matched via ${top.method.replace('_', ' ')}${top.distance ? ` (edit distance ${top.distance})` : ''}${hasEvSignal && vehicle.id.includes('_EV') ? ' with EV priority boost' : ''}.`
      : 'No candidate cleared fuzzy confidence threshold (≥ 22).',
    result: vehicle && top ? `${vehicle.make} ${vehicle.model} ("${top.alias}", score ${top.score})` : 'MISS'
  });

  // Generation selection using year + fuel + trim clues
  let generation: Generation | null = null;
  let trimHint: string | null = null;
  if (vehicle && vehicle.generations?.length) {
    const hints = TRIM_GEN_HINTS[vehicle.id] || [];
    let matchedHint: { genMatch: string; label: string } | null = null;
    for (const h of hints) {
      for (const tok of h.tokens) {
        if (
          p.indexOf(' ' + norm(tok) + ' ') !== -1 ||
          (tok.includes('+') && rawCombined.toLowerCase().includes(tok))
        ) {
          matchedHint = { genMatch: h.genMatch, label: `${tok.toUpperCase()} (${h.label})` };
          trimHint = matchedHint.label;
          break;
        }
      }
      if (matchedHint) break;
    }

    const scored = vehicle.generations.map((g) => {
      let score = 0;
      const inRange =
        !yearInfo.year ||
        (yearInfo.year >= (g.yearStart || 0) && (g.yearEnd == null || yearInfo.year <= g.yearEnd));
      if (inRange) score += 10;
      if (fuelInfo.fuel) {
        const hasFuel = (g.powertrains || []).some((pt) => pt.fuel === fuelInfo.fuel);
        score += hasFuel ? 9 : -8;
      }
      if (matchedHint && g.id.toUpperCase().includes(matchedHint.genMatch)) {
        score += 12;
      }
      const idLabel = norm((g.id || '') + ' ' + (g.label || ''));
      if (
        p.indexOf('facelift') !== -1 &&
        idLabel.indexOf('facelift') !== -1 &&
        idLabel.indexOf('pre facelift') === -1
      ) {
        score += 6;
      }
      if (yearInfo.year && g.yearStart && g.yearStart <= yearInfo.year) {
        score += Math.min(4, (g.yearStart - 2000) / 10);
      }
      return { g, score };
    });
    scored.sort((a, b) => b.score - a.score);
    generation = scored[0].g;
  }

  // Powertrain selection
  let powertrain: Powertrain | null = null;
  if (generation && fuelInfo.fuel) {
    const pool = (generation.powertrains || []).filter((pt) => pt.fuel === fuelInfo.fuel);
    if (pool.length === 1) {
      powertrain = pool[0];
    } else if (pool.length > 1) {
      let bestPt = pool[0];
      let bestPtScore = -1;
      for (const pt of pool) {
        let sc = 0;
        if (gbInfo.codes.length && pt.gearbox?.some((gb) => gbInfo.codes.includes(gb))) {
          sc += 4;
        }
        const engTokens = norm(pt.engine + ' ' + pt.code).split(' ').filter((w) => w.length >= 3);
        for (const et of engTokens) {
          if (hasTok(p, et)) sc += 3;
        }
        if (sc > bestPtScore) {
          bestPtScore = sc;
          bestPt = pt;
        }
      }
      powertrain = bestPt;
    }
  }

  trace.push({
    stage: 'Signals & Trim',
    detail: `Year: ${yearInfo.source || 'none'} · Fuel: ${fuelInfo.source || 'omitted in card & slug'}${gbInfo.label ? ` · Gearbox: ${gbInfo.label}` : ''}${trimHint ? ` · Trim clue: ${trimHint}` : ''}`,
    result: generation ? `${generation.label}${powertrain ? ` / ${powertrain.fuel}` : ' (fuel ambiguous)'}` : '—'
  });

  const kbEntry = selectKbEntry(kb, rawCombined);
  const stats = parseStats(cardText);
  const askingInr = parseAskingInr(cardText);
  const isEV =
    fuelInfo.fuel === 'ELECTRIC' || Boolean(vehicle && vehicle.id.includes('_EV'));
  const benchmark = findBenchmark(
    ud,
    vehicle?.id || null,
    generation?.id || null,
    fuelInfo.fuel,
    yearInfo.year || stats.year,
    stats.km
  );

  // Screenshot fix: if fuel is missing, show concise summary of ALL powertrains in this generation
  let powertrainSummary = '';
  if (!fuelInfo.fuel && generation) {
    powertrainSummary = formatPowertrainSummary(generation);
  }
  if (powertrainSummary && vehicle?.id === 'TATA_NEXON' && !hasEvSignal) {
    powertrainSummary += ' · Verify if EV (different battery model)';
  }

  trace.push({
    stage: 'Hover Card Fallback',
    detail: benchmark
      ? 'Matched custom valuation benchmark from your data.'
      : powertrainSummary
      ? 'Fuel omitted — showing multi-powertrain range summary instead of dead-end message.'
      : 'Full powertrain details resolved.',
    result: benchmark
      ? `${formatINRShort(benchmark.fair_value_inr.low)}–${formatINRShort(benchmark.fair_value_inr.high)}`
      : powertrainSummary || 'No benchmark yet'
  });

  // Prefer KB on-road text, else derive approx new on-road from vehicle histPrices (for ₹10–20L catalog models)
  let onRoadText = kbEntry ? kb.onRoad[kbEntry.id] || '' : '';
  if (!onRoadText && generation?.powertrains?.length) {
    const prices: number[] = [];
    for (const pt of powertrain ? [powertrain] : generation.powertrains) {
      for (const hp of pt.histPrices || []) {
        if (typeof hp === 'number' && hp > 0) prices.push(hp);
        else if (hp && typeof hp === 'object' && typeof hp.amount_inr === 'number') {
          prices.push(hp.amount_inr);
        }
      }
    }
    if (prices.length === 1) {
      onRoadText = `Approx ${formatINRShort(prices[0])} on-road when new`;
    } else if (prices.length > 1) {
      const lo = Math.min(...prices);
      const hi = Math.max(...prices);
      onRoadText =
        lo === hi
          ? `Approx ${formatINRShort(lo)} on-road when new`
          : `Approx ${formatINRShort(lo)}–${formatINRShort(hi).replace('Rs ', '')} on-road when new`;
    }
  }

  return {
    engine: 'new',
    vehicle,
    kbEntry,
    generation,
    powertrain,
    fuel: fuelInfo.fuel,
    fuelSource: fuelInfo.source,
    year: yearInfo.year,
    yearSource: yearInfo.source,
    km: stats.km,
    askingInr,
    gearboxHint: gbInfo.label,
    trimHint,
    method: top && vehicle ? top.method : 'none',
    matchedAlias: top && vehicle ? top.alias : null,
    matchedScore: top && vehicle ? top.score : 0,
    editDistance: top && vehicle ? top.distance : null,
    confidence,
    slugExtracted,
    powertrainSummary,
    onRoadText,
    benchmark,
    budgetMessage: budgetText(askingInr, ud),
    verdict: computeKmVerdict({ year: yearInfo.year || stats.year, km: stats.km }, isEV),
    trace,
    candidates: candidates.slice(0, 4)
  };
}
