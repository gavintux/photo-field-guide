import React, { useMemo, useState } from 'react';
import {
  Aperture,
  BarChart3,
  Bookmark,
  Camera,
  ChevronRight,
  Clock,
  Compass,
  Focus,
  Gauge,
  HelpCircle,
  Search,
  Sparkles,
  Thermometer,
  Users,
  X,
} from 'lucide-react';
import { CAMERA_MAP, formatFocalForCamera } from '../data/cameras';
import { kelvinToSwatch } from '../data/kelvin';
import { POSES } from '../data/poses';
import { SCENARIOS } from '../data/scenarios';
import { CameraId, ScenarioCard, ScenarioCategory } from '../types';

interface Props {
  activeCamera: CameraId;
  searchQuery: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onJumpToKelvin: (kelvin: number) => void;
  onJumpToHistogram: () => void;
  onJumpToPose: (poseId: string) => void;
}

const CATEGORIES: { id: ScenarioCategory | 'all' | 'fav'; label: string }[] = [
  { id: 'all', label: '全部情境' },
  { id: 'fav', label: '★ 我的常用' },
  { id: 'portrait', label: '人像' },
  { id: 'landscape', label: '風景' },
  { id: 'night', label: '夜景 / 星空' },
  { id: 'street', label: '街拍 / 旅途' },
  { id: 'action', label: '動態 / 活動' },
  { id: 'food_macro', label: '美食 / 微距' },
];

export const ScenarioExplorer: React.FC<Props> = ({
  activeCamera,
  searchQuery,
  favorites,
  onToggleFavorite,
  onJumpToKelvin,
  onJumpToHistogram,
  onJumpToPose,
}) => {
  const [category, setCategory] = useState<ScenarioCategory | 'all' | 'fav'>('all');
  const [selected, setSelected] = useState<ScenarioCard | null>(null);
  const [localQuery, setLocalQuery] = useState('');

  const cam = CAMERA_MAP[activeCamera];
  const combinedQuery = (searchQuery || localQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    return SCENARIOS.filter((s) => {
      if (category === 'fav' && !favorites.includes(s.id)) return false;
      if (category !== 'all' && category !== 'fav' && s.category !== category) return false;
      if (!combinedQuery) return true;
      const haystack = [
        s.title,
        s.subtitle,
        ...s.tags,
        s.wbPreset,
        s.mode,
        s.cameraNotes[activeCamera],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(combinedQuery);
    });
  }, [category, combinedQuery, favorites, activeCamera]);

  return (
    <div className="space-y-4">
      {/* Quick inline search + category pills */}
      <div className="space-y-3">
        {!searchQuery && (
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="輸入你想拍的情境（如：逆光、夜市、銀河、美食、小孩、煙火…）"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            {localQuery && (
              <button
                onClick={() => setLocalQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
                aria-label="清除搜尋"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  active
                    ? 'bg-amber-500 text-zinc-950 border-amber-500 shadow-sm shadow-amber-500/20'
                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40'
                }`}
              >
                {c.label}
                {c.id === 'fav' && favorites.length > 0 ? ` (${favorites.length})` : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 text-zinc-500">
          <p className="text-sm">找不到符合的情境卡片</p>
          <button
            onClick={() => {
              setCategory('all');
              setLocalQuery('');
            }}
            className="mt-2 text-xs text-amber-500 hover:underline"
          >
            重設篩選條件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((s) => {
            const isFav = favorites.includes(s.id);
            return (
              <div
                key={s.id}
                onClick={() => setSelected(s)}
                className="group cursor-pointer rounded-2xl p-4 bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/60 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors">
                        {s.title}
                      </h3>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                        {s.difficulty}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
                      {s.subtitle}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(s.id);
                    }}
                    aria-label="加入常用"
                    className={`p-1.5 rounded-lg transition-colors ${
                      isFav
                        ? 'text-amber-500 bg-amber-500/15'
                        : 'text-zinc-400 hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Mini Viewfinder HUD Strip */}
                <div className="mt-3 grid grid-cols-4 gap-1.5 p-2 rounded-xl bg-zinc-100/90 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 font-mono text-[11px]">
                  <div className="text-center">
                    <div className="text-[10px] text-zinc-500">模式</div>
                    <div className="font-bold text-amber-600 dark:text-amber-400 truncate">
                      {s.mode.split(' ')[0]}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-zinc-500">光圈</div>
                    <div className="font-semibold text-zinc-800 dark:text-zinc-200 truncate">
                      {s.aperture.split('（')[0]}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-zinc-500">快門</div>
                    <div className="font-semibold text-zinc-800 dark:text-zinc-200 truncate">
                      {s.shutter.split('（')[0]}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-zinc-500">色溫 K</div>
                    <div className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center justify-center gap-1">
                      <span
                        className="w-2 h-2 rounded-full inline-block shrink-0 border border-black/20"
                        style={{ backgroundColor: kelvinToSwatch(s.kelvinRecommended) }}
                      />
                      {s.kelvinRecommended}K
                    </div>
                  </div>
                </div>

                {/* Active camera inline whisper */}
                <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="truncate">
                    <span className={`font-semibold ${cam.accentColor}`}>{cam.shortName}：</span>
                    {s.cameraNotes[activeCamera]}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detailed Scenario Modal / Bottom Sheet */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-zinc-900 border-t sm:border border-zinc-200 dark:border-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Sheet Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-5 py-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {selected.title}
                  </h2>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full border ${cam.badgeBg}`}>
                    {cam.shortName} 適配
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {selected.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onToggleFavorite(selected.id)}
                  className={`p-2 rounded-xl ${
                    favorites.includes(selected.id)
                      ? 'text-amber-500 bg-amber-500/15'
                      : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                  aria-label="收藏情境"
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={favorites.includes(selected.id) ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  aria-label="關閉"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-5">
              {/* Primary Exposure HUD Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <HudTile icon={<Camera className="w-3.5 h-3.5" />} label="拍攝模式" value={selected.mode} highlight />
                <HudTile icon={<Aperture className="w-3.5 h-3.5" />} label="建議光圈" value={selected.aperture} />
                <HudTile icon={<Clock className="w-3.5 h-3.5" />} label="建議快門" value={selected.shutter} />
                <HudTile
                  icon={<Gauge className="w-3.5 h-3.5" />}
                  label={`ISO（${cam.shortName} 上限 ${cam.isoMaxUsable}）`}
                  value={selected.isoBase}
                />
                <HudTile icon={<Focus className="w-3.5 h-3.5" />} label="對焦模式" value={selected.afMode} />
                <HudTile icon={<Sparkles className="w-3.5 h-3.5" />} label="測光 / 驅動" value={`${selected.metering}`} />
              </div>

              {/* Dedicated Color Temperature / WB Callout */}
              <div className="rounded-2xl p-4 bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 font-semibold text-sm text-amber-700 dark:text-amber-300">
                    <Thermometer className="w-4 h-4" />
                    色溫與白平衡建議：{selected.kelvinRange}
                  </div>
                  <button
                    onClick={() => {
                      const k = selected.kelvinRecommended;
                      setSelected(null);
                      onJumpToKelvin(k);
                    }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-amber-500 text-zinc-950 font-semibold hover:bg-amber-400 transition-colors"
                  >
                    在色溫模擬器預覽 {selected.kelvinRecommended}K →
                  </button>
                </div>
                <p className="text-xs text-zinc-700 dark:text-zinc-300">
                  <span className="font-semibold">推薦預設：</span>
                  {selected.wbPreset}
                </p>
                <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  💡 {selected.wbTip}
                </p>
              </div>

              {/* Active Camera Specific Tip */}
              <div className="rounded-2xl p-4 bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`text-xs font-bold uppercase tracking-wider ${cam.accentColor}`}>
                    {cam.name} 實戰重點
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-zinc-500">
                      {formatFocalForCamera(selected.focalLengthFF, cam.cropFactor, activeCamera)}
                    </span>
                    <button
                      onClick={() => {
                        setSelected(null);
                        onJumpToHistogram();
                      }}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 font-medium flex items-center gap-1"
                    >
                      <BarChart3 className="w-3 h-3" />
                      直方圖判讀
                    </button>
                  </div>
                </div>
                <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {selected.cameraNotes[activeCamera]}
                </p>
              </div>

              {/* Framing & Composition */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
                  <Compass className="w-4 h-4 text-sky-400" />
                  取景與構圖建議（{formatFocalForCamera(selected.focalLengthFF, cam.cropFactor, activeCamera)}）
                </h4>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                  {selected.framingTips.map((tip, i) => (
                    <li key={i} className="flex gap-2 leading-relaxed">
                      <span className="text-sky-500 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Linked Poses (if portrait/action) */}
              {selected.poseIds && selected.poseIds.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
                    <Users className="w-4 h-4 text-pink-400" />
                    推薦搭配人物擺姿（點選看圖解與引導台詞）
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.poseIds.map((pid) => {
                      const pose = POSES.find((p) => p.id === pid);
                      if (!pose) return null;
                      return (
                        <button
                          key={pid}
                          onClick={() => {
                            setSelected(null);
                            onJumpToPose(pid);
                          }}
                          className="text-xs px-3 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-600 dark:text-pink-300 hover:bg-pink-500/20 transition-colors font-medium"
                        >
                          🧍 {pose.title} →
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step-by-step Execution */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  現場拍攝步驟
                </h4>
                <ol className="space-y-2">
                  {selected.stepByStep.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                    >
                      <span className="w-5 h-5 shrink-0 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-300 font-bold text-xs flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Troubleshooting */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100">
                  <HelpCircle className="w-4 h-4 text-rose-400" />
                  拍完發現不對勁？現場急救對策
                </h4>
                <div className="space-y-2">
                  {selected.troubleshooting.map((t, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-3 bg-rose-500/5 border border-rose-500/20 text-xs space-y-1"
                    >
                      <div className="font-semibold text-rose-600 dark:text-rose-300">
                        狀況：{t.symptom}
                      </div>
                      <div className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        解法：{t.fix}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const HudTile: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}> = ({ icon, label, value, highlight }) => (
  <div className="rounded-xl p-2.5 bg-zinc-100/90 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
    <div className="flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
      {icon}
      <span className="truncate">{label}</span>
    </div>
    <div
      className={`mt-1 text-xs sm:text-sm font-semibold leading-snug ${
        highlight ? 'text-amber-600 dark:text-amber-400 font-mono' : 'text-zinc-900 dark:text-zinc-100'
      }`}
    >
      {value}
    </div>
  </div>
);
