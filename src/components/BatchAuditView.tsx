import { useMemo, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { runNewMatcher, runOldMatcher } from '../engine/matcher';
import { KbBundle, TestCase, UserData } from '../types/extension';

interface BatchAuditViewProps {
  userData: UserData;
  kbBundle: KbBundle;
  testCases: TestCase[];
  onInspectCase: (tc: TestCase) => void;
  onAddCustomBatch: (lines: string[]) => void;
  onImportAllCatalog: () => void;
}

type AuditFilter = 'all' | 'fixed' | 'signals' | 'unmatched';

export function BatchAuditView({
  userData,
  kbBundle,
  testCases,
  onInspectCase,
  onAddCustomBatch,
  onImportAllCatalog
}: BatchAuditViewProps) {
  const [filter, setFilter] = useState<AuditFilter>('all');
  const [query, setQuery] = useState('');
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteText, setPasteText] = useState('');

  const rows = useMemo(() => {
    return testCases.map((tc) => {
      const oldRes = runOldMatcher(tc.cardText, userData, kbBundle);
      const newRes = runNewMatcher(tc.cardText, tc.urlSlug || '', userData, kbBundle);
      const oldHitExpected =
        tc.expectedVehicleId === null
          ? !oldRes.vehicle
          : oldRes.vehicle?.id === tc.expectedVehicleId;
      const newHitExpected =
        tc.expectedVehicleId === null
          ? !newRes.vehicle
          : newRes.vehicle?.id === tc.expectedVehicleId;
      const gainedSignal =
        (!oldRes.fuel && Boolean(newRes.fuel)) ||
        (!oldRes.powertrain && Boolean(newRes.powertrain)) ||
        (oldRes.year !== newRes.year && newRes.year > 0) ||
        (!oldRes.powertrainSummary && Boolean(newRes.powertrainSummary));
      const fixedByNew = (!oldHitExpected && newHitExpected) || (!oldRes.vehicle && Boolean(newRes.vehicle));

      return {
        tc,
        oldRes,
        newRes,
        oldHitExpected,
        newHitExpected,
        gainedSignal,
        fixedByNew
      };
    });
  }, [testCases, userData, kbBundle]);

  const stats = useMemo(() => {
    const total = rows.length;
    const oldMatched = rows.filter((r) => Boolean(r.oldRes.vehicle)).length;
    const newMatched = rows.filter((r) => Boolean(r.newRes.vehicle)).length;
    const oldAccurate = rows.filter((r) => r.oldHitExpected).length;
    const newAccurate = rows.filter((r) => r.newHitExpected).length;
    const fixed = rows.filter((r) => r.fixedByNew).length;
    const stillUnmatched = rows.filter((r) => !r.newRes.vehicle).length;
    return { total, oldMatched, newMatched, oldAccurate, newAccurate, fixed, stillUnmatched };
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === 'fixed' && !r.fixedByNew) return false;
      if (filter === 'signals' && !r.gainedSignal) return false;
      if (filter === 'unmatched' && r.newRes.vehicle) return false;
      if (q) {
        const hay = `${r.tc.label} ${r.tc.cardText} ${r.tc.note} ${r.newRes.vehicle?.model || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rows, filter, query]);

  const handleAddBatch = () => {
    const lines = pasteText
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length >= 3);
    if (!lines.length) return;
    onAddCustomBatch(lines);
    setPasteText('');
    setShowPasteBox(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Batch Audit
          </h1>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            Runs both matchers across {stats.total} messy OLX India listings — typos, space-split badges, EV traps, URL slugs, and ₹10–20L models.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {stats.stillUnmatched > 0 && (
            <button
              type="button"
              onClick={onImportAllCatalog}
              className="rounded-md bg-[#146356] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Import ₹10–20L models
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowPasteBox((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Paste custom lines
          </button>
        </div>
      </div>

      {/* Summary metrics strip (single flat container, hairline dividers) */}
      <div className="rounded-lg border border-slate-200 bg-white grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        <div className="p-4">
          <div className="text-xs text-slate-500">Old matcher accurate</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums font-mono">
            {stats.oldAccurate}/{stats.total}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {stats.oldMatched} matched anything
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">New matcher accurate</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-[#146356] tabular-nums font-mono">
            {stats.newAccurate}/{stats.total}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {stats.newMatched} matched anything
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">Newly rescued</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums font-mono">
            +{stats.fixed}
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            Previously missed or misclassified
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">Still unmatched</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums font-mono">
            {stats.stillUnmatched}
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            {stats.stillUnmatched > 0 ? 'Import catalog or add aliases' : 'Full coverage'}
          </div>
        </div>
      </div>

      {/* Optional paste custom batch */}
      {showPasteBox && (
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <label htmlFor="batch-paste" className="block text-xs font-medium text-slate-700">
            Paste one OLX listing title per line to test in bulk
          </label>
          <textarea
            id="batch-paste"
            rows={4}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder={'Maruthi Ertiga ZXI 2020\nHyundai Creta SX Diesel 2021\nSkoda Kushaq 1.0 TSI Style 2022'}
            className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowPasteBox(false)}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddBatch}
              className="rounded-md bg-[#146356] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#0f4e44] cursor-pointer"
            >
              Add lines to audit
            </button>
          </div>
        </div>
      )}

      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'all', label: `All (${stats.total})` },
              { id: 'fixed', label: `Fixed (${stats.fixed})` },
              { id: 'signals', label: 'Fuel/trim gained' },
              { id: 'unmatched', label: `Unmatched (${stats.stillUnmatched})` }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search listings..."
          className="w-full sm:w-64 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#146356]/20 focus:border-[#146356]"
        />
      </div>

      {/* Results grid */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-left text-xs text-slate-500">
              <th className="py-2.5 px-4 font-medium">Listing case</th>
              <th className="py-2.5 px-3 font-medium">Old matcher</th>
              <th className="py-2.5 px-3 font-medium">New fuzzy matcher</th>
              <th className="py-2.5 px-3 font-medium">Fuel / year recovered</th>
              <th className="py-2.5 px-3 font-medium text-right">Method</th>
              <th className="py-2.5 px-4 font-medium text-right">Inspect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredRows.map(({ tc, oldRes, newRes, oldHitExpected, newHitExpected }) => (
              <tr
                key={tc.id}
                onClick={() => onInspectCase(tc)}
                className="hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <td className="py-3 px-4 max-w-[300px]">
                  <div className="font-medium text-slate-900 truncate">{tc.label}</div>
                  <div className="text-xs text-slate-500 truncate mt-0.5 font-mono">
                    {tc.cardText.split('\n')[0]}
                  </div>
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span
                    className={`text-xs font-medium ${
                      !oldRes.vehicle
                        ? 'text-red-700'
                        : !oldHitExpected
                        ? 'text-amber-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {oldRes.vehicle ? `${oldRes.vehicle.make} ${oldRes.vehicle.model}` : 'Miss'}
                  </span>
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span
                    className={`text-xs font-semibold ${
                      !newRes.vehicle
                        ? 'text-red-700'
                        : newHitExpected
                        ? 'text-[#146356]'
                        : 'text-amber-700'
                    }`}
                  >
                    {newRes.vehicle ? `${newRes.vehicle.make} ${newRes.vehicle.model}` : 'Miss'}
                  </span>
                </td>
                <td className="py-3 px-3 text-xs text-slate-700 whitespace-nowrap tabular-nums">
                  {newRes.fuel || (newRes.powertrainSummary ? 'Summary shown' : '—')}
                  {newRes.year > 0 ? ` · ${newRes.year}` : ''}
                </td>
                <td className="py-3 px-3 text-right font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                  {newRes.method === 'none'
                    ? '—'
                    : newRes.editDistance
                    ? `fuzzy (d=${newRes.editDistance})`
                    : newRes.method.replace('_', ' ')}
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#146356] whitespace-nowrap">
                    Open
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </td>
              </tr>
            ))}
            {filteredRows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-slate-500">
                  No listings match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
