import { fmtNum, formatINRShort } from '../engine/matcher';
import { MatcherResult, UserData } from '../types/extension';

interface HoverCardPreviewProps {
  result: MatcherResult;
  userData: UserData;
  variant: 'old' | 'new';
}

export function HoverCardPreview({ result, userData, variant }: HoverCardPreviewProps) {
  const isNew = variant === 'new';
  const v = result.vehicle;
  const ms = v ? userData.marketStatus[v.id] : null;
  const priority = ms?.priority || v?.priorityMaster || '';

  let title = 'Car from OLX listing';
  if (v && result.powertrain) {
    title = `${v.make} ${v.model} (${result.powertrain.engine || result.powertrain.fuel})`;
  } else if (v) {
    title = result.fuel ? `${v.make} ${v.model} (${result.fuel})` : `${v.make} ${v.model} (fuel not shown in card)`;
  } else if (result.kbEntry) {
    title = result.kbEntry.name;
  }

  let rangeText = 'Card does not show fuel or generation.';
  if (result.powertrain?.real?.value != null) {
    const u =
      result.powertrain.real.unit === 'KM_PER_L'
        ? 'km/l'
        : result.powertrain.real.unit === 'KM_PER_KG'
        ? 'km/kg'
        : 'km/charge';
    rangeText = `About ${fmtNum(result.powertrain.real.value)} ${u} real-world (mixed use; driving-dependent)`;
  } else if (isNew && result.powertrainSummary) {
    rangeText = result.powertrainSummary;
  } else if (result.kbEntry?.badge && !isNew) {
    rangeText = result.kbEntry.badge;
  } else if (!v) {
    rangeText = 'No model matched — add an alias or import model data.';
  }

  let fairValueText = 'Not computed yet - no benchmarks in your data (UNVERIFIED)';
  let hasBenchmark = false;
  if (result.benchmark) {
    hasBenchmark = true;
    const fv = result.benchmark.fair_value_inr;
    const lo = formatINRShort(fv.low);
    const mid = formatINRShort(fv.mid);
    const hi = formatINRShort(fv.high);
    const maxOff = formatINRShort(result.benchmark.max_recommended_offer_inr);
    fairValueText = [
      lo || hi ? `${[lo, hi].filter(Boolean).join('–')}${mid ? ` (mid ${mid})` : ''}` : '',
      maxOff ? `Max offer ${maxOff}` : '',
      result.benchmark.confidence ? `Confidence ${result.benchmark.confidence}` : ''
    ]
      .filter(Boolean)
      .join(' · ');
  }

  const verdictTone =
    result.verdict?.level === 'good'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
      : result.verdict?.level === 'ok'
      ? 'bg-[#eef6f3] border-[#cfe6de] text-[#0f5f56]'
      : result.verdict?.level === 'warn'
      ? 'bg-amber-50 border-amber-200 text-amber-900'
      : result.verdict?.level === 'bad'
      ? 'bg-red-50 border-red-200 text-red-900'
      : 'bg-slate-50 border-slate-200 text-slate-700';

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col h-full">
      <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-slate-100">
        <span className="text-xs font-medium text-slate-500">
          {isNew ? 'Upgraded extension hover card' : 'Current repo hover card'}
        </span>
        <span
          className={`text-xs font-medium tabular-nums whitespace-nowrap shrink-0 ${
            !v
              ? 'text-red-700'
              : result.confidence === 'fuzzy'
              ? 'text-amber-700'
              : 'text-[#146356]'
          }`}
        >
          {!v
            ? 'Unmatched'
            : result.confidence === 'fuzzy'
            ? `Fuzzy (dist ${result.editDistance ?? 1})`
            : result.confidence === 'high'
            ? result.method.replace('_', ' ')
            : 'Exact'}
        </span>
      </div>

      <div className="pt-4 space-y-3.5 flex-1">
        <h3 className={`text-[15px] font-semibold leading-snug ${v ? 'text-[#146356]' : 'text-red-700'}`}>
          {title}
        </h3>

        {v && (
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-500">Your priority</div>
            <div className="text-sm text-slate-900 tabular-nums">
              {priority}
              {priority === 'REFERENCE_ONLY' ? ' — outside active sub-₹7L shortlist' : ''}
            </div>
          </div>
        )}

        <div className="space-y-0.5">
          <div className="text-[11px] font-medium text-slate-500">Range / mileage</div>
          <div
            className={`text-sm leading-relaxed ${
              !isNew && rangeText.startsWith('Card does not')
                ? 'text-amber-800'
                : 'text-slate-900'
            }`}
          >
            {rangeText}
          </div>
        </div>

        {result.verdict && (
          <div className={`rounded-md border px-3 py-2.5 text-[13px] leading-snug ${verdictTone}`}>
            <div className="font-semibold">{result.verdict.title}</div>
            <div className="mt-0.5 opacity-90">{result.verdict.detail}</div>
          </div>
        )}

        {v && (
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-500">Fair value</div>
            <div className={`text-sm tabular-nums ${hasBenchmark ? 'text-[#146356] font-medium' : 'text-slate-700'}`}>
              {fairValueText}
            </div>
          </div>
        )}

        {result.budgetMessage && (
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-500">Your budget</div>
            <div className="text-sm text-slate-900 tabular-nums">{result.budgetMessage}</div>
          </div>
        )}

        {result.onRoadText && (
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-500">New on-road price (approx)</div>
            <div className="text-sm text-slate-900 tabular-nums">{result.onRoadText}</div>
          </div>
        )}

        {(result.year > 0 || result.km != null) && (
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-500">Listing shows</div>
            <div className="text-sm text-slate-900 tabular-nums">
              {[
                result.year > 0 ? String(result.year) : '',
                result.km != null ? `${result.km.toLocaleString('en-IN')} km` : ''
              ]
                .filter(Boolean)
                .join(' — ')}
              {isNew && result.gearboxHint ? ` · ${result.gearboxHint}` : ''}
              {isNew && result.trimHint ? ` · ${result.trimHint}` : ''}
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-400">
        {isNew && result.fuelSource
          ? `Fuel detected via ${result.fuelSource}`
          : 'Open the listing for full details and your saved notes.'}
      </div>
    </div>
  );
}
