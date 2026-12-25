import { useEffect, useMemo, useState } from 'react';
import {
  Database,
  Download,
  FlaskConical,
  ListChecks,
  Menu,
  RotateCcw,
  X
} from 'lucide-react';
import { BatchAuditView } from './components/BatchAuditView';
import { DataCatalogView } from './components/DataCatalogView';
import { ExportView } from './components/ExportView';
import { MatchLabView } from './components/MatchLabView';
import { INDIA_CATALOG_10_20L } from './data/indiaCatalog';
import { DEFAULT_TEST_CASES, RECOMMENDED_ALIAS_PATCHES } from './data/presets';
import repoKbData from './data/repoKbData.json';
import repoUserData from './data/repoUserData.json';
import {
  ActiveTab,
  BuyerProfile,
  KbBundle,
  TestCase,
  UserData,
  ValuationBenchmark,
  Vehicle
} from './types/extension';

const STORAGE_KEY_UD = 'olx_match_studio_userdata_v1';
const STORAGE_KEY_TESTS = 'olx_match_studio_tests_v1';

function buildExpandedInitialUserData(): UserData {
  const base = JSON.parse(JSON.stringify(repoUserData)) as UserData;
  const existingIds = new Set(base.vehicles.map((v) => v.id));

  // Pre-apply the 27-model ₹10–15L and ₹15–20L India expansion requested by the user
  for (const item of INDIA_CATALOG_10_20L) {
    if (!existingIds.has(item.vehicle.id)) {
      base.vehicles.push(JSON.parse(JSON.stringify(item.vehicle)) as Vehicle);
      existingIds.add(item.vehicle.id);
    }
  }

  return base;
}

function buildRawRepoUserData(): UserData {
  return JSON.parse(JSON.stringify(repoUserData)) as UserData;
}

function loadInitialUserData(): UserData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_UD);
    if (raw) {
      const parsed = JSON.parse(raw) as UserData;
      if (parsed && Array.isArray(parsed.vehicles) && parsed.buyer) {
        return parsed;
      }
    }
  } catch {
    // Fall back to expanded default
  }
  return buildExpandedInitialUserData();
}

function loadInitialTestCases(): TestCase[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TESTS);
    if (raw) {
      const parsed = JSON.parse(raw) as TestCase[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage error
  }
  return DEFAULT_TEST_CASES;
}

const kbBundle = repoKbData as KbBundle;

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('lab');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [userData, setUserData] = useState<UserData>(loadInitialUserData);
  const [testCases, setTestCases] = useState<TestCase[]>(loadInitialTestCases);

  const [cardText, setCardText] = useState<string>(DEFAULT_TEST_CASES[0].cardText);
  const [urlSlug, setUrlSlug] = useState<string>(DEFAULT_TEST_CASES[0].urlSlug || '');

  const [dataSubTab, setDataSubTab] = useState<'models' | 'expand' | 'benchmarks'>('models');
  const [focusVehicleId, setFocusVehicleId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_UD, JSON.stringify(userData));
    } catch {
      // Ignore quota errors
    }
  }, [userData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TESTS, JSON.stringify(testCases));
    } catch {
      // Ignore quota errors
    }
  }, [testCases]);

  const missingCatalogCount = useMemo(() => {
    const ids = new Set(userData.vehicles.map((v) => v.id));
    return INDIA_CATALOG_10_20L.filter((c) => !ids.has(c.vehicle.id)).length;
  }, [userData.vehicles]);

  const handleAddAlias = (vehicleId: string, alias: string) => {
    const trimmed = alias.trim();
    if (!trimmed) return;
    setUserData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((v) => {
        if (v.id !== vehicleId) return v;
        if (v.aliases.some((a) => a.toLowerCase() === trimmed.toLowerCase())) return v;
        return { ...v, aliases: [...v.aliases, trimmed] };
      })
    }));
  };

  const handleRemoveAlias = (vehicleId: string, alias: string) => {
    setUserData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((v) => {
        if (v.id !== vehicleId) return v;
        const next = v.aliases.filter((a) => a !== alias);
        return { ...v, aliases: next.length ? next : v.aliases };
      })
    }));
  };

  const handleApplyRecommendedAliases = (): number => {
    let addedCount = 0;
    setUserData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((v) => {
        const recs = RECOMMENDED_ALIAS_PATCHES[v.id];
        if (!recs) return v;
        const existingLower = new Set(v.aliases.map((a) => a.toLowerCase()));
        const extras = recs.filter((r) => !existingLower.has(r.toLowerCase()));
        if (!extras.length) return v;
        addedCount += extras.length;
        return { ...v, aliases: [...v.aliases, ...extras] };
      })
    }));
    return addedCount;
  };

  const handleImportVehicles = (toAdd: Vehicle[]): number => {
    let count = 0;
    setUserData((prev) => {
      const existing = new Set(prev.vehicles.map((v) => v.id));
      const fresh = toAdd
        .filter((v) => !existing.has(v.id))
        .map((v) => JSON.parse(JSON.stringify(v)) as Vehicle);
      count = fresh.length;
      if (!fresh.length) return prev;
      return { ...prev, vehicles: [...prev.vehicles, ...fresh] };
    });
    return count;
  };

  const handleImportAllCatalog = () => {
    handleImportVehicles(INDIA_CATALOG_10_20L.map((c) => c.vehicle));
  };

  const handleRemoveCustomVehicle = (vehicleId: string) => {
    setUserData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.filter((v) => v.id !== vehicleId)
    }));
  };

  const handleAddBenchmark = (bm: ValuationBenchmark) => {
    setUserData((prev) => ({
      ...prev,
      benchmarks: [bm, ...prev.benchmarks]
    }));
  };

  const handleRemoveBenchmark = (idx: number) => {
    setUserData((prev) => ({
      ...prev,
      benchmarks: prev.benchmarks.filter((_, i) => i !== idx)
    }));
  };

  const handleUpdateBuyer = (buyer: BuyerProfile) => {
    setUserData((prev) => ({ ...prev, buyer }));
  };

  const handleSelectPreset = (tc: TestCase) => {
    setCardText(tc.cardText);
    setUrlSlug(tc.urlSlug || '');
  };

  const handleInspectCaseFromAudit = (tc: TestCase) => {
    setCardText(tc.cardText);
    setUrlSlug(tc.urlSlug || '');
    setActiveTab('lab');
  };

  const handleAddCustomBatch = (lines: string[]) => {
    const newCases: TestCase[] = lines.map((line, i) => ({
      id: `custom-${Date.now()}-${i}`,
      label: line.slice(0, 48),
      cardText: line,
      urlSlug: '',
      expectedVehicleId: null,
      category: 'typo',
      note: 'Custom line pasted for batch check.'
    }));
    setTestCases((prev) => [...newCases, ...prev]);
  };

  const handleJumpToVehicle = (vehicleId: string) => {
    setFocusVehicleId(vehicleId);
    setDataSubTab('models');
    setActiveTab('data');
  };

  const handleResetRawRepo = () => {
    setUserData(buildRawRepoUserData());
  };

  const handleResetExpanded = () => {
    setUserData(buildExpandedInitialUserData());
    setTestCases(DEFAULT_TEST_CASES);
  };

  const navItems: Array<{ id: ActiveTab; label: string; icon: typeof FlaskConical }> = [
    { id: 'lab', label: 'Match Lab', icon: FlaskConical },
    { id: 'audit', label: 'Batch Audit', icon: ListChecks },
    { id: 'data', label: 'Aliases & Data', icon: Database },
    { id: 'export', label: 'Export Extension', icon: Download }
  ];

  const activeBreadcrumb =
    activeTab === 'lab'
      ? 'Match Lab'
      : activeTab === 'audit'
      ? 'Batch Audit'
      : activeTab === 'data'
      ? 'Aliases & Car Data'
      : 'Export Extension';

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <div className="px-2 pt-1">
          <div className="text-[15px] font-bold tracking-tight text-slate-900 whitespace-nowrap">
            OLX Match Studio
          </div>
          <div className="text-xs text-slate-500 mt-0.5 truncate">
            olx-car-info-extension
          </div>
        </div>

        <nav className="space-y-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#eef6f3] text-[#146356]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 pt-4 px-2 space-y-2 text-xs text-slate-600 tabular-nums">
          <div className="flex justify-between">
            <span>Models loaded</span>
            <span className="font-mono font-medium text-slate-900">{userData.vehicles.length}</span>
          </div>
          <div className="flex justify-between">
            <span>From repo base</span>
            <span className="font-mono text-slate-700">17</span>
          </div>
          <div className="flex justify-between">
            <span>₹10–20L catalog</span>
            <span className="font-mono text-slate-700">
              {INDIA_CATALOG_10_20L.length - missingCatalogCount}/{INDIA_CATALOG_10_20L.length}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Benchmarks</span>
            <span className="font-mono text-slate-700">{userData.benchmarks.length}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4 space-y-2 px-1">
        <button
          type="button"
          onClick={handleResetRawRepo}
          className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-slate-600 hover:text-slate-900 rounded hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          Load raw 17 repo models
        </button>
        <button
          type="button"
          onClick={handleResetExpanded}
          className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-slate-600 hover:text-slate-900 rounded hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          Restore 44-model preset
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-60 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/30"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[82vw] bg-white border-r border-slate-200 h-full">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-3 right-3 p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 -ml-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline whitespace-nowrap">
                OLX Match Studio
              </span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="font-medium text-slate-900 truncate whitespace-nowrap">
                {activeBreadcrumb}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('export')}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#146356] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0f4e44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export v3
          </button>
        </header>

        {/* Scrollable view container */}
        <main className="flex-1 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
          {activeTab === 'lab' && (
            <MatchLabView
              userData={userData}
              kbBundle={kbBundle}
              cardText={cardText}
              urlSlug={urlSlug}
              onCardTextChange={setCardText}
              onUrlSlugChange={setUrlSlug}
              onSelectPreset={handleSelectPreset}
              onJumpToVehicle={handleJumpToVehicle}
              onQuickAddAlias={handleAddAlias}
              onImportMissingCatalog={() => {
                setDataSubTab('expand');
                setActiveTab('data');
              }}
            />
          )}

          {activeTab === 'audit' && (
            <BatchAuditView
              userData={userData}
              kbBundle={kbBundle}
              testCases={testCases}
              onInspectCase={handleInspectCaseFromAudit}
              onAddCustomBatch={handleAddCustomBatch}
              onImportAllCatalog={handleImportAllCatalog}
            />
          )}

          {activeTab === 'data' && (
            <DataCatalogView
              key={`${dataSubTab}-${focusVehicleId || 'none'}`}
              userData={userData}
              initialSubTab={dataSubTab}
              focusVehicleId={focusVehicleId}
              onAddAlias={handleAddAlias}
              onRemoveAlias={handleRemoveAlias}
              onApplyRecommendedAliases={handleApplyRecommendedAliases}
              onImportVehicles={handleImportVehicles}
              onRemoveCustomVehicle={handleRemoveCustomVehicle}
              onAddBenchmark={handleAddBenchmark}
              onRemoveBenchmark={handleRemoveBenchmark}
              onUpdateBuyer={handleUpdateBuyer}
            />
          )}

          {activeTab === 'export' && (
            <ExportView
              userData={userData}
              onImportAllCatalog={handleImportAllCatalog}
              missingCatalogCount={missingCatalogCount}
            />
          )}
        </main>
      </div>
    </div>
  );
}
