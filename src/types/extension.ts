export interface EfficiencySpec {
  value: number | null;
  unit: string | null;
  basis?: string | null;
}

export interface BatterySpec {
  chemistry?: string | null;
  capacityKwh?: number[] | null;
  claimedRangeKm?: number[] | null;
  sohRequired?: boolean;
}

export interface Powertrain {
  fuel: string;
  engine: string;
  cc: number | null;
  code: string;
  gearbox: string[];
  claimed: EfficiencySpec | null;
  real: EfficiencySpec | null;
  battery: BatterySpec | null;
  histPrices: Array<number | Record<string, unknown>>;
  confidence?: string;
}

export interface Generation {
  id: string;
  label: string;
  yearStart: number | null;
  yearEnd: number | null;
  powertrains: Powertrain[];
  clues: string[];
  watch: string[];
  checklist: string[];
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  aliases: string[];
  excludeTerms?: string[];
  trimHints?: Record<string, string[]>;
  priorityMaster: string;
  budgetFit: string;
  notes: string[];
  generations: Generation[];
  isCustom?: boolean;
}

export interface BuyerProfile {
  primaryCity: string;
  maxBudgetInr: number;
  preferredMinInr: number;
  preferredMaxInr: number;
  reserveMinInr: number;
  reserveMaxInr: number;
  maxListingPriceInr: number;
  curvvPolicy?: string;
}

export interface MarketStatusEntry {
  priority: string;
  reason: string;
}

export interface ValuationBenchmark {
  id?: string;
  vehicle_id: string;
  generation_id?: string;
  fuel_type?: string;
  model_year?: number;
  odometer_band_km?: {
    min?: number | null;
    max?: number | null;
  };
  fair_value_inr: {
    low?: number | null;
    mid?: number | null;
    high?: number | null;
  };
  max_recommended_offer_inr?: number | null;
  confidence?: string;
  source_note?: string;
}

export interface UserData {
  meta: {
    vehicleSchema?: string;
    valuationSchema?: string;
    vehicleGeneratedAt?: string;
    valuationGeneratedAt?: string;
  };
  buyer: BuyerProfile;
  marketStatus: Record<string, MarketStatusEntry>;
  benchmarks: ValuationBenchmark[];
  vehicles: Vehicle[];
}

export interface KbEntry {
  id: string;
  name: string;
  aliases: string[];
  badge?: string;
  fields: Record<string, string>;
}

export interface KbBundle {
  entries: KbEntry[];
  onRoad: Record<string, string>;
}

export type MatchMethod =
  | 'exact_phrase'
  | 'compound_norm'
  | 'token_all'
  | 'slug_phrase'
  | 'fuzzy_typo'
  | 'none';

export type ConfidenceBand = 'exact' | 'high' | 'fuzzy' | 'none';

export interface MatchTraceStep {
  stage: string;
  detail: string;
  result: string;
}

export interface MatcherResult {
  engine: 'old' | 'new';
  vehicle: Vehicle | null;
  kbEntry: KbEntry | null;
  generation: Generation | null;
  powertrain: Powertrain | null;
  fuel: string | null;
  fuelSource: string | null;
  year: number;
  yearSource: string | null;
  km: number | null;
  askingInr: number | null;
  gearboxHint: string | null;
  trimHint: string | null;
  method: MatchMethod;
  matchedAlias: string | null;
  matchedScore: number;
  editDistance: number | null;
  confidence: ConfidenceBand;
  slugExtracted: string;
  powertrainSummary: string;
  onRoadText: string;
  benchmark: ValuationBenchmark | null;
  budgetMessage: string;
  verdict: KmVerdict | null;
  trace: MatchTraceStep[];
  candidates: Array<{
    vehicle: Vehicle;
    alias: string;
    score: number;
    method: MatchMethod;
    distance: number | null;
  }>;
}

export interface KmVerdict {
  level: 'good' | 'ok' | 'warn' | 'bad' | 'info';
  title: string;
  detail: string;
  kmPerYear: number | null;
}

export interface TestCase {
  id: string;
  label: string;
  cardText: string;
  urlSlug?: string;
  expectedVehicleId: string | null;
  category:
    | 'screenshot'
    | 'typo'
    | 'split_token'
    | 'ev_trap'
    | 'url_slug'
    | 'engine_clue'
    | 'missing_model'
    | 'trim_clue';
  note: string;
}

export type ActiveTab = 'lab' | 'audit' | 'data' | 'export';
