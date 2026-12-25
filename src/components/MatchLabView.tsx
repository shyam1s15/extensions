import { useMemo, useState } from 'react';
import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import { DEFAULT_TEST_CASES } from '../data/presets';
import { runNewMatcher, runOldMatcher } from '../engine/matcher';
import { KbBundle, TestCase, UserData } from '../types/extension';
import { HoverCardPreview } from './HoverCardPreview';

interface MatchLabViewProps {
  userData: UserData;
  kbBundle: KbBundle;
  cardText: string;
  urlSlug: string;
  onCardTextChange: (v: string) => void;
  onUrlSlugChange: (v: string) => void;
  onSelectPreset: (tc: TestCase) => void;
  onJumpToVehicle: (vehicleId: string) => void;
  onQuickAddAlias: (vehicleId: string, alias: string) => void;
  onImportMissingCatalog: () => void;
}

export function MatchLabView({
  userData,
  kbBundle,
  cardText,
  urlSlug,
  onCardTextChange,
  onUrlSlugChange,
  onSelectPreset,
  onJumpToVehicle,
  onQuickAddAlias,
  onImportMissingCatalog
}: MatchLabViewProps) {
  const [quickAliasVehicleId, setQuickAliasVehicleId] = useState('TATA_NEXON');
  const [quickAliasInput, setQuickAliasInput] = useState('');
  const [aliasSavedNotice, setAliasSavedNotice] = useState('');

  const oldRes = useMemo(() => runOldMatcher(cardText, userData, kbBundle), [cardText, userData, kbBundle]);
  const newRes = useMemo(
    () => runNewMatcher(cardText, urlSlug, userData, kbBundle),
    [cardText, urlSlug, userData, kbBundle]
  );

  const improved =
    (!oldRes.vehicle && newRes.vehicle) ||
    (oldRes.vehicle?.id !== newRes.vehicle?.id && Boolean(newRes.vehicle)) ||
    (!oldRes.fuel && Boolean(newRes.fuel)) ||
    (!oldRes.powertrain && Boolean(newRes.powertrain)) ||
    (oldRes.year !== newRes.year && newRes.year > 0);

  const handleSaveQuickAlias = () => {
    const trimmed = quickAliasInput.trim();
    if (!trimmed) return;
    onQuickAddAlias(quickAliasVehicleId, trimmed);
    setQuickAliasInput('');
    setAliasSavedNotice(`Added "${trimmed}" — matcher re-ran immediately.`);
    setTimeout(() => setAliasSavedNotice(''), 3000);
  };

  const quickPresets = DEFAULT_TEST_CASES.slice(0, 8);

  return (
    <div className="space-y-8">
      {/* Input workbench */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Match Lab
            </h1>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Paste any OLX India search card text or item URL to compare your repo’s current exact matcher against the upgraded fuzzy engine.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPreset(DEFAULT_TEST_CASES[0])}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load screenshot card
          </button>
        </div>

        {/* Preset bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-500 mr-1">Try case:</span>
          {quickPresets.map((tc) => {
            const active = cardText.trim() === tc.cardText.trim() && (urlSlug || '') === (tc.urlSlug || '');
            return (
              <button
                key={tc.id}
                type="button"
                onClick={() => onSelectPreset(tc)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#146356] text-white border-[#146356]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {tc.label.replace(/^Screenshot:\s*/, '')}
              </button>
            );
          })}
        </div>

        {/* Text inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <label htmlFor="card-text-input" className="text-xs font-medium text-slate-700 mb-1.5">
              OLX card text (title, price, year, km, locality)
            </label>
            <textarea
              id="card-text-input"
              rows={4}
              value={cardText}
              onChange={(e) => onCardTextChange(e.target.value)}
              placeholder="Paste OLX listing card text here..."
              className="w-full flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col">
            <label htmlFor="url-slug-input" className="text-xs font-medium text-slate-700 mb-1.5">
              Listing URL or slug (optional — rescues hidden fuel & trim)
            </label>
            <textarea
              id="url-slug-input"
              rows={4}
              value={urlSlug}
              onChange={(e) => onUrlSlugChange(e.target.value)}
              placeholder="https://www.olx.in/item/tata-nexon-creative-plus-2023-petrol-iid-1792045112"
              className="w-full flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
            />
          </div>
        </div>
      </section>

      {/* Diff summary strip */}
      <section className="border-y border-slate-200 py-3.5 flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 tabular-nums">
          <div>
            <span className="text-slate-500">Old matcher: </span>
            <span className={`font-medium ${oldRes.vehicle ? 'text-slate-900' : 'text-red-700'}`}>
              {oldRes.vehicle ? `${oldRes.vehicle.make} ${oldRes.vehicle.model}` : 'No match'}
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 hidden sm:inline" />
          <div>
            <span className="text-slate-500">New matcher: </span>
            <span className={`font-medium ${newRes.vehicle ? 'text-[#146356]' : 'text-red-700'}`}>
              {newRes.vehicle ? `${newRes.vehicle.make} ${newRes.vehicle.model}` : 'No match'}
            </span>
          </div>
          <span className="text-slate-300 hidden md:inline">·</span>
          <span className="text-xs text-slate-600">
            {improved
              ? 'Upgraded engine recovered extra model, year, fuel, or trim data'
              : newRes.vehicle
              ? 'Both engines resolved the same model'
              : 'Model missing from current catalog — add an alias or import ₹10–20L models'}
          </span>
        </div>

        {newRes.vehicle ? (
          <button
            type="button"
            onClick={() => onJumpToVehicle(newRes.vehicle!.id)}
            className="text-xs font-medium text-[#146356] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Edit aliases / benchmarks
          </button>
        ) : (
          <button
            type="button"
            onClick={onImportMissingCatalog}
            className="text-xs font-medium text-[#146356] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Import ₹10–20L catalog models
          </button>
        )}
      </section>

      {/* Side-by-side hover cards */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <HoverCardPreview result={oldRes} userData={userData} variant="old" />
        <HoverCardPreview result={newRes} userData={userData} variant="new" />
      </section>

      {/* Match trace & quick alias fixer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              How the upgraded matcher decided
            </h2>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {newRes.candidates.length} candidate{newRes.candidates.length === 1 ? '' : 's'} scored
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-100">
            {newRes.trace.map((step, idx) => (
              <div
                key={idx}
                className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 text-sm"
              >
                <div className="sm:col-span-3 font-medium text-slate-900">
                  {step.stage}
                </div>
                <div className="sm:col-span-5 text-slate-600 text-[13px] leading-snug">
                  {step.detail}
                </div>
                <div className="sm:col-span-4 font-mono text-xs text-slate-800 sm:text-right break-words tabular-nums">
                  {step.result}
                </div>
              </div>
            ))}
          </div>

          {newRes.candidates.length > 0 && (
            <div className="pt-2">
              <div className="text-xs font-medium text-slate-500 mb-2">Top fuzzy candidates</div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-left text-xs text-slate-500">
                      <th className="py-2 px-3 font-medium">Vehicle</th>
                      <th className="py-2 px-3 font-medium">Matched alias</th>
                      <th className="py-2 px-3 font-medium">Method</th>
                      <th className="py-2 px-3 font-medium text-right">Edit dist</th>
                      <th className="py-2 px-3 font-medium text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {newRes.candidates.map((c) => (
                      <tr key={c.vehicle.id} className="hover:bg-slate-50">
                        <td className="py-2 px-3 font-medium text-slate-900 whitespace-nowrap">
                          {c.vehicle.make} {c.vehicle.model}
                        </td>
                        <td className="py-2 px-3 font-mono text-xs text-slate-700">
                          {c.alias}
                        </td>
                        <td className="py-2 px-3 text-xs text-slate-600 whitespace-nowrap">
                          {c.method.replace('_', ' ')}
                        </td>
                        <td className="py-2 px-3 font-mono text-xs text-right tabular-nums text-slate-700">
                          {c.distance ?? '—'}
                        </td>
                        <td className="py-2 px-3 font-mono text-xs text-right tabular-nums font-medium text-slate-900">
                          {c.score}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Quick alias fix panel */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Quick alias fix</h2>
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
            <p className="text-xs text-slate-600 leading-relaxed">
              Spot a nickname or spelling variation OLX sellers keep using? Attach it directly to a model and watch both matchers update live.
            </p>
            <div>
              <label htmlFor="quick-vehicle" className="block text-xs font-medium text-slate-700 mb-1">
                Target vehicle
              </label>
              <select
                id="quick-vehicle"
                value={quickAliasVehicleId}
                onChange={(e) => setQuickAliasVehicleId(e.target.value)}
                className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
              >
                {userData.vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.make} {v.model}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="quick-alias" className="block text-xs font-medium text-slate-700 mb-1">
                Alias / misspelling
              </label>
              <input
                id="quick-alias"
                type="text"
                value={quickAliasInput}
                onChange={(e) => setQuickAliasInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveQuickAlias()}
                placeholder="e.g. XUV 300, Breeza, Nexon XZ+"
                className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
              />
            </div>
            <button
              type="button"
              onClick={handleSaveQuickAlias}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-[#146356] px-4 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add alias to matcher
            </button>
            {aliasSavedNotice && (
              <p className="text-xs text-[#146356] font-medium">{aliasSavedNotice}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
