import React, { useEffect, useState } from 'react';
import {
  Aperture,
  BarChart3,
  ClipboardCheck,
  Compass,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  Thermometer,
  Users,
  X,
} from 'lucide-react';
import { CameraLookup } from './components/CameraLookup';
import { ChecklistModal } from './components/ChecklistModal';
import { DeviceSelector } from './components/DeviceSelector';
import { HistogramLab } from './components/HistogramLab';
import { KelvinLab } from './components/KelvinLab';
import { PoseAndFraming } from './components/PoseAndFraming';
import { ScenarioExplorer } from './components/ScenarioExplorer';
import { CAMERA_FEATURES } from './data/cameraFeatures';
import { CAMERA_MAP } from './data/cameras';
import { PRE_SHOOT_CHECKLIST } from './data/checklist';
import { HISTOGRAM_LESSONS, HISTOGRAM_PATTERNS } from './data/histogram';
import { POSES } from './data/poses';
import { SCENARIOS } from './data/scenarios';
import { CameraId, TabId } from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [activeCamera, setActiveCamera] = useState<CameraId>(() => {
    const stored = readStorage<CameraId>('pfg_camera', 'z6iii');
    return CAMERA_MAP[stored] ? stored : 'z6iii';
  });
  const [activeTab, setActiveTab] = useState<TabId>('scenarios');
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStorage<boolean>('pfg_dark', true)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>('pfg_favorites', ['golden-portrait', 'blue-hour-cityscape'])
  );
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    readStorage<string[]>('pfg_checklist', [])
  );
  const [globalSearch, setGlobalSearch] = useState('');
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [jumpKelvin, setJumpKelvin] = useState<number | null>(null);
  const [highlightPoseId, setHighlightPoseId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('pfg_camera', JSON.stringify(activeCamera));
  }, [activeCamera]);

  useEffect(() => {
    localStorage.setItem('pfg_dark', JSON.stringify(darkMode));
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('pfg_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('pfg_checklist', JSON.stringify(checkedIds));
  }, [checkedIds]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Live cross-tab match counts when global search is active
  const q = globalSearch.trim().toLowerCase();
  const matchCounts = q
    ? {
        scenarios: SCENARIOS.filter((s) =>
          [s.title, s.subtitle, ...s.tags, s.wbPreset].join(' ').toLowerCase().includes(q)
        ).length,
        histogram:
          HISTOGRAM_PATTERNS.filter((p) =>
            [p.title, p.summary, ...p.keywords].join(' ').toLowerCase().includes(q)
          ).length +
          HISTOGRAM_LESSONS.filter((l) =>
            [l.title, l.summary, ...l.bullets].join(' ').toLowerCase().includes(q)
          ).length,
        poses: POSES.filter((p) =>
          [p.title, p.bestFor, p.sayToSubject].join(' ').toLowerCase().includes(q)
        ).length,
        cameras: CAMERA_FEATURES.filter((f) =>
          [f.title, f.englishTitle, f.whenNeeded, ...f.keywords].join(' ').toLowerCase().includes(q)
        ).length,
      }
    : null;

  const tabs: { id: TabId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    {
      id: 'scenarios',
      label: '情境速查',
      shortLabel: '情境',
      icon: <Compass className="w-4 h-4" />,
    },
    {
      id: 'kelvin',
      label: '色溫救星',
      shortLabel: '色溫',
      icon: <Thermometer className="w-4 h-4" />,
    },
    {
      id: 'histogram',
      label: '直方圖教室',
      shortLabel: '直方圖',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: 'poses',
      label: '姿勢與取景',
      shortLabel: '姿勢構圖',
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: 'cameras',
      label: '機種功能',
      shortLabel: '機種',
      icon: <SlidersHorizontal className="w-4 h-4" />,
    },
  ];

  const remainingChecklist = PRE_SHOOT_CHECKLIST.length - checkedIds.length;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pb-24 sm:pb-12 transition-colors">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/90">
        <div className="max-w-5xl mx-auto px-4 py-3 space-y-2.5">
          {/* Row 1: Brand + Global Search + Utilities */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-500">
                <Aperture className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-sm sm:text-base tracking-tight leading-tight">
                  光影口袋
                </h1>
                <p className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400">
                  9 機種隨身實戰速查
                </p>
              </div>
            </div>

            {/* Global Search */}
            <div className="relative flex-1 max-w-md hidden sm:block">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="全站快搜：逆光、色溫、直方圖、ETTR、縮時、情侶姿勢…"
                className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
              {globalSearch && (
                <button
                  onClick={() => setGlobalSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Utility buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setChecklistOpen(true)}
                className="relative px-2.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 text-xs font-medium flex items-center gap-1.5 transition-colors"
                title="出發前檢查清單"
              >
                <ClipboardCheck className="w-4 h-4 text-amber-500" />
                <span className="hidden xs:inline">出發檢查</span>
                {remainingChecklist > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-zinc-950 font-bold text-[10px]">
                    {remainingChecklist}
                  </span>
                )}
              </button>
              <button
                onClick={() => setDarkMode((v) => !v)}
                className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 text-zinc-600 dark:text-zinc-300 transition-colors"
                title={darkMode ? '切換日間高對比淺色模式' : '切換夜間護眼深色模式'}
                aria-label="切換深淺色主題"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Row 2: Brand-Grouped Device Selector ("手上機種") */}
          <DeviceSelector activeCamera={activeCamera} onSelect={setActiveCamera} />

          {/* Desktop Navigation Tabs */}
          <nav className="hidden sm:flex items-center gap-1 pt-0.5">
            {tabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                    active
                      ? 'bg-amber-500 text-zinc-950 shadow-sm shadow-amber-500/20'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {t.icon}
                  {t.label}
                  {matchCounts && t.id === 'scenarios' && (
                    <span className="text-[10px] px-1.5 rounded-full bg-black/15">
                      {matchCounts.scenarios}
                    </span>
                  )}
                  {matchCounts && t.id === 'histogram' && (
                    <span className="text-[10px] px-1.5 rounded-full bg-black/15">
                      {matchCounts.histogram}
                    </span>
                  )}
                  {matchCounts && t.id === 'poses' && (
                    <span className="text-[10px] px-1.5 rounded-full bg-black/15">
                      {matchCounts.poses}
                    </span>
                  )}
                  {matchCounts && t.id === 'cameras' && (
                    <span className="text-[10px] px-1.5 rounded-full bg-black/15">
                      {matchCounts.cameras}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-5">
        {activeTab === 'scenarios' && (
          <ScenarioExplorer
            activeCamera={activeCamera}
            searchQuery={globalSearch}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onJumpToKelvin={(k) => {
              setJumpKelvin(k);
              setActiveTab('kelvin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToHistogram={() => {
              setActiveTab('histogram');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToPose={(poseId) => {
              setHighlightPoseId(poseId);
              setActiveTab('poses');
            }}
          />
        )}

        {activeTab === 'kelvin' && (
          <KelvinLab activeCamera={activeCamera} initialKelvin={jumpKelvin} />
        )}

        {activeTab === 'histogram' && (
          <HistogramLab activeCamera={activeCamera} searchQuery={globalSearch} />
        )}

        {activeTab === 'poses' && (
          <PoseAndFraming
            activeCamera={activeCamera}
            searchQuery={globalSearch}
            highlightPoseId={highlightPoseId}
            onClearHighlight={() => setHighlightPoseId(null)}
          />
        )}

        {activeTab === 'cameras' && (
          <CameraLookup activeCamera={activeCamera} searchQuery={globalSearch} />
        )}
      </main>

      {/* Mobile Bottom Fixed Navigation (5-tab standard bar) */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 px-1.5 pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5 gap-0.5 py-1.5">
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTab(t.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
                  active
                    ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10'
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {t.icon}
                <span className="truncate">{t.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Pre-shoot Checklist Modal */}
      <ChecklistModal
        open={checklistOpen}
        checkedIds={checkedIds}
        onToggle={toggleChecklist}
        onReset={() => setCheckedIds([])}
        onClose={() => setChecklistOpen(false)}
      />
    </div>
  );
};

export default App;
