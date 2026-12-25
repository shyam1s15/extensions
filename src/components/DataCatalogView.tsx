import { useMemo, useState } from 'react';
import { Check, Plus, Trash2, X } from 'lucide-react';
import { INDIA_CATALOG_10_20L } from '../data/indiaCatalog';
import { formatINRShort } from '../engine/matcher';
import { BuyerProfile, UserData, ValuationBenchmark, Vehicle } from '../types/extension';

interface DataCatalogViewProps {
  userData: UserData;
  initialSubTab?: 'models' | 'expand' | 'benchmarks';
  focusVehicleId?: string | null;
  onAddAlias: (vehicleId: string, alias: string) => void;
  onRemoveAlias: (vehicleId: string, alias: string) => void;
  onApplyRecommendedAliases: () => number;
  onImportVehicles: (vehicles: Vehicle[]) => number;
  onRemoveCustomVehicle: (vehicleId: string) => void;
  onAddBenchmark: (b: ValuationBenchmark) => void;
  onRemoveBenchmark: (index: number) => void;
  onUpdateBuyer: (buyer: BuyerProfile) => void;
}

export function DataCatalogView({
  userData,
  initialSubTab = 'models',
  focusVehicleId,
  onAddAlias,
  onRemoveAlias,
  onApplyRecommendedAliases,
  onImportVehicles,
  onRemoveCustomVehicle,
  onAddBenchmark,
  onRemoveBenchmark,
  onUpdateBuyer
}: DataCatalogViewProps) {
  const [subTab, setSubTab] = useState<'models' | 'expand' | 'benchmarks'>(initialSubTab);
  const [search, setSearch] = useState('');
  const [bracketFilter, setBracketFilter] = useState<'all' | '10_15l' | '15_20l'>('all');
  const [aliasDrafts, setAliasDrafts] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');

  // Benchmark form state
  const [bmVehicleId, setBmVehicleId] = useState(focusVehicleId || 'TATA_NEXON');
  const [bmFuel, setBmFuel] = useState('PETROL');
  const [bmYear, setBmYear] = useState('2023');
  const [bmKmMin, setBmKmMin] = useState('25000');
  const [bmKmMax, setBmKmMax] = useState('50000');
  const [bmLow, setBmLow] = useState('680000');
  const [bmMid, setBmMid] = useState('740000');
  const [bmHigh, setBmHigh] = useState('790000');
  const [bmMaxOffer, setBmMaxOffer] = useState('725000');
  const [bmConf, setBmConf] = useState('MEDIUM');

  // Buyer profile local state synced with inputs
  const [buyerDraft, setBuyerDraft] = useState<BuyerProfile>(userData.buyer);

  const existingIds = useMemo(
    () => new Set(userData.vehicles.map((v) => v.id)),
    [userData.vehicles]
  );

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3200);
  };

  const filteredActiveVehicles = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = userData.vehicles.filter((v) => {
      if (!q) return true;
      return `${v.make} ${v.model} ${v.id} ${v.aliases.join(' ')}`.toLowerCase().includes(q);
    });
    if (focusVehicleId) {
      return [...list].sort((a, b) => (a.id === focusVehicleId ? -1 : b.id === focusVehicleId ? 1 : 0));
    }
    return list;
  }, [userData.vehicles, search, focusVehicleId]);

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INDIA_CATALOG_10_20L.filter((c) => {
      if (bracketFilter !== 'all' && c.bracket !== bracketFilter) return false;
      if (!q) return true;
      return `${c.vehicle.make} ${c.vehicle.model} ${c.bodyType} ${c.newOnRoadLabel}`.toLowerCase().includes(q);
    });
  }, [bracketFilter, search]);

  const missing10to15 = INDIA_CATALOG_10_20L.filter(
    (c) => c.bracket === '10_15l' && !existingIds.has(c.vehicle.id)
  );
  const missing15to20 = INDIA_CATALOG_10_20L.filter(
    (c) => c.bracket === '15_20l' && !existingIds.has(c.vehicle.id)
  );
  const missingAll = INDIA_CATALOG_10_20L.filter((c) => !existingIds.has(c.vehicle.id));

  const handleCreateBenchmark = () => {
    const lo = Number(bmLow);
    const mid = Number(bmMid);
    const hi = Number(bmHigh);
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo <= 0 || hi <= 0) return;
    const veh = userData.vehicles.find((v) => v.id === bmVehicleId);
    const gen = veh?.generations.find(
      (g) =>
        (!g.yearStart || Number(bmYear) >= g.yearStart) &&
        (!g.yearEnd || Number(bmYear) <= g.yearEnd)
    );
    onAddBenchmark({
      id: `${bmVehicleId}_${bmYear}_${Date.now()}`,
      vehicle_id: bmVehicleId,
      generation_id: gen?.id,
      fuel_type: bmFuel || undefined,
      model_year: Number(bmYear) || undefined,
      odometer_band_km: {
        min: Number(bmKmMin) || 0,
        max: Number(bmKmMax) || 100000
      },
      fair_value_inr: { low: lo, mid: mid || Math.round((lo + hi) / 2), high: hi },
      max_recommended_offer_inr: Number(bmMaxOffer) || null,
      confidence: bmConf
    });
    flash(`Added fair-value benchmark for ${veh ? `${veh.make} ${veh.model}` : bmVehicleId}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Aliases & Car Data
          </h1>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            Manage model aliases, import ₹10–15L and ₹15–20L new-car data for Indian models, and add fair-value benchmarks so hover cards replace “Not computed yet”.
          </p>
        </div>
        {notice && (
          <div className="text-xs font-medium text-[#146356]">{notice}</div>
        )}
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setSubTab('models')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'models' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Active models ({userData.vehicles.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('expand')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'expand' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Expand ₹10–20L catalog ({missingAll.length} available)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('benchmarks')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'benchmarks' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Benchmarks & budget ({userData.benchmarks.length})
          </button>
        </div>

        {subTab !== 'benchmarks' && (
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by make, model, alias..."
            className="w-full sm:w-64 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
          />
        )}
      </div>

      {/* TAB 1: Active models & inline alias editor */}
      {subTab === 'models' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              17 base models loaded from your GitHub repo’s <code className="font-mono text-slate-700">user-data.js</code>.
            </span>
            <button
              type="button"
              onClick={() => {
                const count = onApplyRecommendedAliases();
                flash(count > 0 ? `Added ${count} recommended typo & split aliases.` : 'All recommended aliases are already present.');
              }}
              className="rounded-md bg-[#146356] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add recommended typo aliases
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-100">
            {filteredActiveVehicles.map((v) => {
              const draft = aliasDrafts[v.id] || '';
              const isFocused = v.id === focusVehicleId;
              return (
                <div
                  key={v.id}
                  className={`p-4 space-y-3 ${isFocused ? 'bg-[#eef6f3]/50' : ''}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <span className="font-semibold text-slate-900">
                        {v.make} {v.model}
                      </span>
                      <span className="ml-2 font-mono text-xs text-slate-500">{v.id}</span>
                      <span className="mx-2 text-slate-300">·</span>
                      <span className="text-xs text-slate-600">
                        Priority {userData.marketStatus[v.id]?.priority || v.priorityMaster}
                      </span>
                      {v.isCustom && (
                        <>
                          <span className="mx-2 text-slate-300">·</span>
                          <span className="text-xs text-[#146356] font-medium">Added from ₹10–20L catalog</span>
                        </>
                      )}
                    </div>

                    {v.isCustom && (
                      <button
                        type="button"
                        onClick={() => onRemoveCustomVehicle(v.id)}
                        className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    )}
                  </div>

                  {/* Aliases inline list */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {v.aliases.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-slate-700"
                      >
                        {a}
                        {v.aliases.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onRemoveAlias(v.id, a)}
                            className="text-slate-400 hover:text-red-700 cursor-pointer"
                            aria-label={`Remove alias ${a}`}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </span>
                    ))}

                    <div className="inline-flex items-center gap-1">
                      <input
                        type="text"
                        value={draft}
                        onChange={(e) =>
                          setAliasDrafts((prev) => ({ ...prev, [v.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && draft.trim()) {
                            onAddAlias(v.id, draft.trim());
                            setAliasDrafts((prev) => ({ ...prev, [v.id]: '' }));
                          }
                        }}
                        placeholder="+ Add alias"
                        className="w-32 rounded border border-slate-200 bg-white px-2 py-1 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#146356]"
                      />
                      {draft.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            onAddAlias(v.id, draft.trim());
                            setAliasDrafts((prev) => ({ ...prev, [v.id]: '' }));
                          }}
                          className="rounded bg-[#146356] p-1 text-white hover:bg-[#0f4e44] cursor-pointer"
                          aria-label="Save alias"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Expand ₹10–15L and ₹15–20L India catalog */}
      {subTab === 'expand' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: `All (${INDIA_CATALOG_10_20L.length})` },
                  { id: '10_15l', label: '₹10–15L new (11)' },
                  { id: '15_20l', label: '₹15–20L new (16)' }
                ] as const
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBracketFilter(b.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    bracketFilter === b.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {missing10to15.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const n = onImportVehicles(missing10to15.map((c) => c.vehicle));
                    flash(`Added ${n} models from ₹10–15 lakh bracket.`);
                  }}
                  className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Import ₹10–15L ({missing10to15.length})
                </button>
              )}
              {missing15to20.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const n = onImportVehicles(missing15to20.map((c) => c.vehicle));
                    flash(`Added ${n} models from ₹15–20 lakh bracket.`);
                  }}
                  className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Import ₹15–20L ({missing15to20.length})
                </button>
              )}
              {missingAll.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const n = onImportVehicles(missingAll.map((c) => c.vehicle));
                    flash(`Added all ${n} ₹10–20 lakh models to your extension data.`);
                  }}
                  className="rounded-md bg-[#146356] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] cursor-pointer whitespace-nowrap"
                >
                  Import all ({missingAll.length})
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-left text-xs text-slate-500">
                  <th className="py-2.5 px-4 font-medium">Model</th>
                  <th className="py-2.5 px-3 font-medium">Bracket</th>
                  <th className="py-2.5 px-3 font-medium">New on-road</th>
                  <th className="py-2.5 px-3 font-medium">Powertrains & real-world</th>
                  <th className="py-2.5 px-3 font-medium">Watch note</th>
                  <th className="py-2.5 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCatalog.map((item) => {
                  const v = item.vehicle;
                  const added = existingIds.has(v.id);
                  const pts = v.generations[0]?.powertrains || [];
                  return (
                    <tr key={v.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-medium text-slate-900">
                          {v.make} {v.model}
                        </div>
                        <div className="text-xs text-slate-500">{item.bodyType}</div>
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700 whitespace-nowrap tabular-nums">
                        {item.bracket === '10_15l' ? '₹10–15L' : '₹15–20L'}
                      </td>
                      <td className="py-3 px-3 text-xs font-mono text-slate-700 whitespace-nowrap tabular-nums">
                        {item.newOnRoadLabel}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700 max-w-[260px]">
                        {pts
                          .map((pt) => {
                            const f = pt.fuel === 'ELECTRIC' ? 'EV' : pt.fuel.charAt(0) + pt.fuel.slice(1).toLowerCase();
                            const u = pt.real?.unit === 'KM_PER_L' ? 'km/l' : pt.real?.unit === 'KM_PER_KG' ? 'km/kg' : 'km';
                            return `${f} ~${pt.real?.value ?? '—'} ${u}`;
                          })
                          .join(' · ')}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-600 max-w-[280px] leading-snug">
                        {v.generations[0]?.watch[0] || v.notes[0]}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {added ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#146356]">
                            <Check className="w-3.5 h-3.5" />
                            Added
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              onImportVehicles([v]);
                              flash(`Added ${v.make} ${v.model} to your active data.`);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:border-[#146356] hover:text-[#146356] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Fair value benchmarks & buyer budget */}
      {subTab === 'benchmarks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Add fair-value benchmark</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Replaces “Not computed yet - no benchmarks in your data (UNVERIFIED)” inside OLX hover cards.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="col-span-2 sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Vehicle</label>
                  <select
                    value={bmVehicleId}
                    onChange={(e) => setBmVehicleId(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm bg-white"
                  >
                    {userData.vehicles.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.make} {v.model}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Fuel</label>
                  <select
                    value={bmFuel}
                    onChange={(e) => setBmFuel(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm bg-white"
                  >
                    <option value="">Any fuel</option>
                    <option value="PETROL">Petrol</option>
                    <option value="DIESEL">Diesel</option>
                    <option value="CNG">CNG</option>
                    <option value="HYBRID">Hybrid</option>
                    <option value="ELECTRIC">Electric</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Model year</label>
                  <input
                    type="number"
                    value={bmYear}
                    onChange={(e) => setBmYear(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Km min</label>
                  <input
                    type="number"
                    value={bmKmMin}
                    onChange={(e) => setBmKmMin(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Km max</label>
                  <input
                    type="number"
                    value={bmKmMax}
                    onChange={(e) => setBmKmMax(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Fair low (INR)</label>
                  <input
                    type="number"
                    value={bmLow}
                    onChange={(e) => setBmLow(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Fair mid (INR)</label>
                  <input
                    type="number"
                    value={bmMid}
                    onChange={(e) => setBmMid(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Fair high (INR)</label>
                  <input
                    type="number"
                    value={bmHigh}
                    onChange={(e) => setBmHigh(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Max offer (INR)</label>
                  <input
                    type="number"
                    value={bmMaxOffer}
                    onChange={(e) => setBmMaxOffer(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Confidence</label>
                  <select
                    value={bmConf}
                    onChange={(e) => setBmConf(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-2 text-sm bg-white"
                  >
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCreateBenchmark}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#146356] px-4 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Save benchmark
              </button>
            </div>

            {/* Active benchmarks list */}
            <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 text-xs font-semibold text-slate-700">
                Saved valuation benchmarks ({userData.benchmarks.length})
              </div>
              {userData.benchmarks.length === 0 ? (
                <div className="p-6 text-sm text-slate-500">
                  No benchmarks yet — add your first row above (for example, Tata Nexon 2023) to test live fair-value output inside Match Lab.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {userData.benchmarks.map((b, idx) => (
                    <div key={b.id || idx} className="px-4 py-3 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <div className="font-medium text-slate-900">
                          {b.vehicle_id}
                          {b.model_year ? ` · ${b.model_year}` : ''}
                          {b.fuel_type ? ` · ${b.fuel_type}` : ''}
                        </div>
                        <div className="text-xs text-slate-600 font-mono tabular-nums mt-0.5">
                          {formatINRShort(b.fair_value_inr.low)}–{formatINRShort(b.fair_value_inr.high)}
                          {b.max_recommended_offer_inr ? ` · max offer ${formatINRShort(b.max_recommended_offer_inr)}` : ''}
                          {b.confidence ? ` · ${b.confidence}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveBenchmark(idx)}
                        className="text-slate-400 hover:text-red-700 cursor-pointer"
                        aria-label="Delete benchmark"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Buyer budget profile */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Buyer budget rules</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pre-filled from your repository’s Bengaluru profile. Adjust to test higher-bracket cars.
                </p>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Primary city</label>
                  <input
                    type="text"
                    value={buyerDraft.primaryCity}
                    onChange={(e) => setBuyerDraft({ ...buyerDraft, primaryCity: e.target.value })}
                    className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Preferred min (INR)</label>
                    <input
                      type="number"
                      value={buyerDraft.preferredMinInr}
                      onChange={(e) =>
                        setBuyerDraft({ ...buyerDraft, preferredMinInr: Number(e.target.value) })
                      }
                      className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Preferred max (INR)</label>
                    <input
                      type="number"
                      value={buyerDraft.preferredMaxInr}
                      onChange={(e) =>
                        setBuyerDraft({ ...buyerDraft, preferredMaxInr: Number(e.target.value) })
                      }
                      className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Max purchase budget (INR)</label>
                  <input
                    type="number"
                    value={buyerDraft.maxBudgetInr}
                    onChange={(e) =>
                      setBuyerDraft({
                        ...buyerDraft,
                        maxBudgetInr: Number(e.target.value),
                        maxListingPriceInr: Number(e.target.value)
                      })
                    }
                    className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                  <div className="text-xs text-slate-500 mt-1 tabular-nums">
                    Currently: {formatINRShort(buyerDraft.maxBudgetInr)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateBuyer(buyerDraft);
                    flash('Updated buyer budget rules.');
                  }}
                  className="w-full rounded-md bg-[#146356] px-4 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] cursor-pointer"
                >
                  Apply budget rules
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
