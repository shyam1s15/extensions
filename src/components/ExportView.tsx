import { useMemo, useState } from 'react';
import { Check, Copy, Download, Package } from 'lucide-react';
import {
  buildPatchedContentJs,
  buildUpgradedUdMatchJs,
  buildUserDataJs,
  downloadExtensionZip,
  triggerTextDownload
} from '../engine/extensionExporter';
import { UserData } from '../types/extension';

interface ExportViewProps {
  userData: UserData;
  onImportAllCatalog: () => void;
  missingCatalogCount: number;
}

export function ExportView({
  userData,
  onImportAllCatalog,
  missingCatalogCount
}: ExportViewProps) {
  const [previewFile, setPreviewFile] = useState<'ud-match.js' | 'user-data.js' | 'content.js'>('ud-match.js');
  const [copied, setCopied] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);

  const udMatchJs = useMemo(() => buildUpgradedUdMatchJs(), []);
  const userDataJs = useMemo(() => buildUserDataJs(userData), [userData]);
  const contentJs = useMemo(() => buildPatchedContentJs(), []);

  const currentCode =
    previewFile === 'ud-match.js'
      ? udMatchJs
      : previewFile === 'user-data.js'
      ? userDataJs
      : contentJs;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored in sandbox
    }
  };

  const handleZip = async () => {
    setZipBusy(true);
    try {
      await downloadExtensionZip(userData);
    } finally {
      setZipBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Export Upgraded Extension
          </h1>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            Download a ready-to-load Chrome extension zip or individual drop-in JS files for <code className="font-mono text-slate-800">shyam1s15/extensions/olx-car-info-extension</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleZip}
          disabled={zipBusy}
          className="inline-flex items-center gap-2 rounded-md bg-[#146356] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0f4e44] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Package className="w-4 h-4" />
          {zipBusy ? 'Building zip...' : 'Download extension (.zip)'}
        </button>
      </div>

      {/* Bundle snapshot & optional import nudge */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-8 tabular-nums">
          <div>
            <div className="text-xs text-slate-500">Models bundled</div>
            <div className="text-xl font-semibold font-mono text-slate-900 mt-0.5">
              {userData.vehicles.length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Total aliases</div>
            <div className="text-xl font-semibold font-mono text-slate-900 mt-0.5">
              {userData.vehicles.reduce((sum, v) => sum + v.aliases.length, 0)}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Fair-value benchmarks</div>
            <div className="text-xl font-semibold font-mono text-slate-900 mt-0.5">
              {userData.benchmarks.length}
            </div>
          </div>
        </div>

        {missingCatalogCount > 0 && (
          <button
            type="button"
            onClick={onImportAllCatalog}
            className="rounded-md border border-[#146356] bg-[#eef6f3] px-3.5 py-2 text-xs font-medium text-[#146356] hover:bg-[#e1efe9] transition-colors cursor-pointer whitespace-nowrap"
          >
            Include remaining {missingCatalogCount} ₹10–20L models before export
          </button>
        )}
      </div>

      {/* Individual file downloads */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            name: 'ud-match.js',
            desc: 'Fuzzy Damerau-Levenshtein matcher, compound space/hyphen collapse, engine-code fuel inference, trim clues, and EV separation.',
            bytes: udMatchJs.length
          },
          {
            name: 'user-data.js',
            desc: 'Your exact schema with edited aliases, any imported ₹10–20L models, valuation benchmarks, and buyer budget rules.',
            bytes: userDataJs.length
          },
          {
            name: 'content.js',
            desc: 'Patched hover card that extracts OLX URL slugs (anchor.href) and displays multi-powertrain ranges when fuel is missing.',
            bytes: contentJs.length
          }
        ].map((file) => (
          <div
            key={file.name}
            className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm font-semibold text-slate-900">
                  {file.name}
                </span>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {Math.round(file.bytes / 1024)} KB
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{file.desc}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  triggerTextDownload(
                    file.name,
                    file.name === 'ud-match.js'
                      ? udMatchJs
                      : file.name === 'user-data.js'
                      ? userDataJs
                      : contentJs
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
              <button
                type="button"
                onClick={() => setPreviewFile(file.name as 'ud-match.js' | 'user-data.js' | 'content.js')}
                className="text-xs font-medium text-[#146356] hover:underline px-2 py-1.5 cursor-pointer"
              >
                Preview
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Code preview */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['ud-match.js', 'user-data.js', 'content.js'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setPreviewFile(f)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md cursor-pointer transition-colors ${
                  previewFile === f ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#146356]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy code'}
          </button>
        </div>

        <pre className="max-h-96 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 text-xs font-mono text-slate-200 leading-relaxed">
          <code>{currentCode.slice(0, 14000)}{currentCode.length > 14000 ? '\n\n/* ... truncated preview — use Download for full file ... */' : ''}</code>
        </pre>
      </section>

      {/* Quick install steps */}
      <section className="border-t border-slate-200 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-semibold text-slate-900">1. Unzip or replace files</div>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            Extract <code className="font-mono">olx-car-info-extension-v3.zip</code>, or drop the three updated JS files into your existing local repo folder.
          </p>
        </div>
        <div>
          <div className="font-semibold text-slate-900">2. Reload in Chrome</div>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            Open <code className="font-mono">chrome://extensions</code>, enable Developer mode, and click Reload (or Load unpacked for the extracted folder).
          </p>
        </div>
        <div>
          <div className="font-semibold text-slate-900">3. Hover any OLX card</div>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            Cards missing fuel now list all matching powertrains; typos, split names, URL slugs, and ₹10–20L models resolve automatically.
          </p>
        </div>
      </section>
    </div>
  );
}
