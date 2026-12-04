import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Columns2,
  Cpu,
  Search,
  Sparkles,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import { CAMERA_FEATURES } from '../data/cameraFeatures';
import { BRAND_ORDER, CAMERA_MAP, CAMERAS } from '../data/cameras';
import { BrandName, CameraId, FeatureCategory } from '../types';

interface Props {
  activeCamera: CameraId;
  searchQuery: string;
}

const FEATURE_CATEGORIES: { id: FeatureCategory | 'all'; label: string }[] = [
  { id: 'all', label: `全部功能 (${CAMERA_FEATURES.length})` },
  { id: 'wb_exposure', label: '白平衡 / 曝光' },
  { id: 'focus', label: '對焦系統' },
  { id: 'shooting_mode', label: '特殊拍攝 / 縮時' },
  { id: 'display_assist', label: '直方圖 / 格線 / 警示' },
  { id: 'system', label: '防手震 / 儲存 / 傳檔' },
];

export const CameraLookup: React.FC<Props> = ({ activeCamera, searchQuery }) => {
  const [category, setCategory] = useState<FeatureCategory | 'all'>('all');
  const [localQuery, setLocalQuery] = useState('');
  const [compareAll, setCompareAll] = useState(false);
  const [compareBrand, setCompareBrand] = useState<BrandName | 'all'>('all');
  const [showSpecs, setShowSpecs] = useState(false);

  const cam = CAMERA_MAP[activeCamera];
  const combinedQuery = (searchQuery || localQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    return CAMERA_FEATURES.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (!combinedQuery) return true;
      const allPaths = Object.values(f.cameras)
        .map((c) => `${c.path} ${c.shortcut || ''} ${c.note || ''}`)
        .join(' ');
      const haystack = [f.title, f.englishTitle, f.whenNeeded, ...f.keywords, allPaths]
        .join(' ')
        .toLowerCase();
      return haystack.includes(combinedQuery);
    });
  }, [category, combinedQuery]);

  const comparedDevices =
    compareBrand === 'all' ? CAMERAS : CAMERAS.filter((c) => c.brand === compareBrand);

  return (
    <div className="space-y-4">
      {/* Active Device Quick Dossier */}
      <div className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3 shadow-sm">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                {cam.brand}
              </span>
              <h2 className={`text-base font-bold ${cam.accentColor}`}>{cam.name}</h2>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-mono">
                {cam.sensor}
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              快捷操作：{cam.quickMenuButton} ｜ 記憶設定：{cam.customModes}
            </p>
          </div>
          <button
            onClick={() => setShowSpecs((v) => !v)}
            className="text-xs px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-500/20 text-zinc-700 dark:text-zinc-200 font-medium flex items-center gap-1.5 transition-colors"
          >
            <Cpu className="w-3.5 h-3.5" />
            {showSpecs ? '收合全部機種規格表' : `全部 ${CAMERAS.length} 款機種規格表`}
          </button>
        </div>

        {/* Key Specs Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
            <div className="text-[10px] text-zinc-500">建議 ISO 參考</div>
            <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              常用 {cam.isoSweetSpot} / 上限 {cam.isoMaxUsable}
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
            <div className="text-[10px] text-zinc-500">
              {cam.deviceType === 'phone' ? '原生鏡頭倍率' : '等效焦距倍率'}
            </div>
            <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              {cam.deviceType === 'phone'
                ? cam.mount
                : cam.cropFactor === 1
                  ? '1.0x 全片幅'
                  : `${cam.cropFactor}x APS-C`}
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 col-span-2">
            <div className="text-[10px] text-zinc-500">防手震重點</div>
            <div className="font-medium text-zinc-800 dark:text-zinc-200 mt-0.5 leading-snug">
              {cam.ibisNote}
            </div>
          </div>
        </div>

        {/* Expanded All-Device Specs Comparison Table */}
        {showSpecs && (
          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl p-3 bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> {cam.shortName} 主力優勢
                </div>
                {cam.strengths.map((s, i) => (
                  <div key={i} className="text-zinc-700 dark:text-zinc-300">
                    • {s}
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-3 bg-amber-500/5 border border-amber-500/20 space-y-1">
                <div className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> 現場注意事項
                </div>
                {cam.watchOuts.map((w, i) => (
                  <div key={i} className="text-zinc-700 dark:text-zinc-300">
                    • {w}
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
                    <th className="py-2 pr-2">品牌</th>
                    <th className="py-2 px-2">機種</th>
                    <th className="py-2 px-2">片幅 / 焦段</th>
                    <th className="py-2 px-2">可用 ISO</th>
                    <th className="py-2 px-2">防手震</th>
                    <th className="py-2 px-2">眼部 / 人臉</th>
                    <th className="py-2 pl-2">記憶設定</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                  {CAMERAS.map((c) => (
                    <tr
                      key={c.id}
                      className={
                        c.id === activeCamera ? 'bg-amber-500/10 font-semibold' : ''
                      }
                    >
                      <td className="py-2 pr-2 whitespace-nowrap text-zinc-500">{c.brand}</td>
                      <td className={`py-2 px-2 whitespace-nowrap ${c.accentColor}`}>{c.shortName}</td>
                      <td className="py-2 px-2 whitespace-nowrap font-mono">
                        {c.deviceType === 'phone' ? c.mount : `${c.cropFactor}x`}
                      </td>
                      <td className="py-2 px-2 whitespace-nowrap font-mono">≤ {c.isoMaxUsable}</td>
                      <td className="py-2 px-2 whitespace-nowrap">
                        {c.hasIBIS ? (c.deviceType === 'phone' ? '✅ 機身位移' : '✅ 5軸 IBIS') : '❌ 靠鏡頭'}
                      </td>
                      <td className="py-2 px-2 whitespace-nowrap">
                        {c.hasEyeAF ? '✅ 支援' : '❌ 單點'}
                      </td>
                      <td className="py-2 pl-2 whitespace-nowrap">{c.customModes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Search + Mode Toggle (Single Device vs Brand/All Comparison) */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        {!searchQuery && (
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="搜尋忘記的功能（如：直方圖、縮時、反光鏡預鎖、後鍵對焦、ProRAW、格式化…）"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            {localQuery && (
              <button
                onClick={() => setLocalQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
        <button
          onClick={() => setCompareAll((v) => !v)}
          className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all ${
            compareAll
              ? 'bg-amber-500 text-zinc-950 border-amber-500'
              : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40'
          }`}
        >
          {compareAll ? <Columns2 className="w-4 h-4" /> : <Square className="w-4 h-4" />}
          {compareAll ? '多機並排對照中' : `僅顯示 ${cam.shortName}（點此多機並排）`}
        </button>
      </div>

      {/* Optional Brand Filter when in Multi-Device Compare Mode */}
      {compareAll && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] text-zinc-500 shrink-0">對照品牌：</span>
          <button
            onClick={() => setCompareBrand('all')}
            className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
              compareBrand === 'all'
                ? 'bg-amber-500 text-zinc-950 border-amber-500'
                : 'bg-white dark:bg-zinc-900 text-zinc-500 border-zinc-200 dark:border-zinc-800'
            }`}
          >
            全部 ({CAMERAS.length})
          </button>
          {BRAND_ORDER.map((b) => (
            <button
              key={b}
              onClick={() => setCompareBrand(b)}
              className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                compareBrand === b
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'bg-white dark:bg-zinc-900 text-zinc-500 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {b} ({CAMERAS.filter((c) => c.brand === b).length})
            </button>
          ))}
        </div>
      )}

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {FEATURE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
              category === c.id
                ? 'bg-amber-500 text-zinc-950 border-amber-500'
                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Feature Lookup Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 text-zinc-500 text-sm">
          找不到相關機種功能，試試其他關鍵字（如：直方圖、色溫、對焦、ProRAW、B快門）
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((feat) => {
            const activeInfo = feat.cameras[activeCamera];
            return (
              <div
                key={feat.id}
                className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      何時需要：{feat.whenNeeded}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400">{feat.englishTitle}</span>
                </div>

                {!compareAll ? (
                  /* Single Active Device Large-Type Readout */
                  <div
                    className={`rounded-xl p-3.5 border space-y-2 ${
                      activeInfo.supported
                        ? 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800'
                        : 'bg-rose-500/5 border-rose-500/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        {activeInfo.supported ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400" />
                        )}
                        <span className={cam.accentColor}>{cam.name}</span>
                        <span className="text-zinc-400 font-normal">
                          {activeInfo.supported ? '支援此功能' : '原生不支援（提供替代方案）'}
                        </span>
                      </div>
                      {activeInfo.shortcut && (
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold">
                          ⚡ {activeInfo.shortcut}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 whitespace-pre-line leading-relaxed">
                      {activeInfo.path}
                    </p>
                    {activeInfo.note && (
                      <p className="text-xs text-amber-600 dark:text-amber-400 leading-relaxed">
                        💡 {activeInfo.note}
                      </p>
                    )}
                  </div>
                ) : (
                  /* Multi-Device Side-by-Side Comparison Grid */
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {comparedDevices.map((c) => {
                      const info = feat.cameras[c.id];
                      const isCurrent = c.id === activeCamera;
                      return (
                        <div
                          key={c.id}
                          className={`rounded-xl p-3 border text-xs space-y-1.5 ${
                            isCurrent
                              ? 'bg-amber-500/10 border-amber-500/40'
                              : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className={`font-bold ${c.accentColor}`}>
                              {c.shortName} {isCurrent ? '（目前）' : ''}
                            </span>
                            <span
                              className={
                                info.supported ? 'text-emerald-500' : 'text-rose-400'
                              }
                            >
                              {info.supported ? '✓ 支援' : '✕ 替代方案'}
                            </span>
                          </div>
                          {info.shortcut && (
                            <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                              ⚡ {info.shortcut}
                            </div>
                          )}
                          <p className="text-zinc-700 dark:text-zinc-300 whitespace-pre-line leading-relaxed">
                            {info.path}
                          </p>
                          {info.note && (
                            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                              💡 {info.note}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
