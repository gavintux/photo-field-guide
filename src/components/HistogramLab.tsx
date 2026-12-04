import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { CAMERA_FEATURES } from '../data/cameraFeatures';
import { CAMERA_MAP } from '../data/cameras';
import {
  generateHistogramBins,
  HISTOGRAM_LESSONS,
  HISTOGRAM_PATTERNS,
  HISTOGRAM_ZONES,
  HistogramPattern,
} from '../data/histogram';
import { CameraId } from '../types';

interface Props {
  activeCamera: CameraId;
  searchQuery: string;
}

export const HistogramLab: React.FC<Props> = ({ activeCamera, searchQuery }) => {
  const [selectedPatternId, setSelectedPatternId] = useState<string>('balanced');
  const [evShift, setEvShift] = useState<number>(0);
  const [localQuery, setLocalQuery] = useState('');

  const cam = CAMERA_MAP[activeCamera];
  const histFeature = CAMERA_FEATURES.find((f) => f.id === 'histogram-view');

  const activePattern =
    HISTOGRAM_PATTERNS.find((p) => p.id === selectedPatternId) || HISTOGRAM_PATTERNS[0];

  const handleSelectPattern = (pattern: HistogramPattern) => {
    setSelectedPatternId(pattern.id);
    setEvShift(pattern.defaultEvOffset);
  };

  const { bins, shadowClipPct, highlightClipPct } = useMemo(
    () => generateHistogramBins(activePattern.peaks, evShift, 36),
    [activePattern, evShift]
  );

  // Build SVG area path from 36 bins
  const chartPath = useMemo(() => {
    const w = 320;
    const h = 110;
    const step = w / (bins.length - 1);
    const pts = bins.map((v, i) => `${(i * step).toFixed(1)},${(h - v * (h - 10)).toFixed(1)}`);
    return `M0,${h} L${pts.join(' L')} L${w},${h} Z`;
  }, [bins]);

  // Real-time exposure diagnosis text based on clipping
  const liveVerdict = useMemo(() => {
    if (highlightClipPct >= 8 && shadowClipPct >= 8) {
      return {
        tone: 'warn' as const,
        label: '左右雙重撞牆（超高反差）',
        advice: '現場光比超出單張極限！建議開包圍曝光（AEB ±2 EV 拍 3 張合 HDR），或先減 EV 保高光、回家再救暗部。',
      };
    }
    if (highlightClipPct >= 8) {
      return {
        tone: 'danger' as const,
        label: `右牆過曝死白警報（約 ${highlightClipPct}% 亮部剪裁）`,
        advice: '高光細節已經變成純白洞、拍 RAW 也救不回來！請立刻往負值調 EV（-0.7～-1.7 EV）直到右牆紅柱消失！',
      };
    }
    if (shadowClipPct >= 14) {
      return {
        tone: 'cool' as const,
        label: `左牆偏暗／死黑（約 ${shadowClipPct}% 暗部貼牆）`,
        advice:
          activePattern.id === 'low-key'
            ? '若是拍夜景／舞台／低調攝影，偏左屬正常現象！只要主體臉部與招牌細節清楚即可。'
            : '暗部可能流失成死黑！若是日常白天拍攝，請往正值調 EV（+0.7～+1.3 EV）把山往右推！',
      };
    }
    if (evShift >= 0.4 && highlightClipPct < 5) {
      return {
        tone: 'good' as const,
        label: '完美「向右曝光（ETTR）」甜蜜區！',
        advice: '波形靠右充實且沒有撞右牆！RAW 檔資訊量最飽滿、暗部雜訊最低，回家微拉回亮度畫質極佳。',
      };
    }
    return {
      tone: 'good' as const,
      label: '安全曝光（左右皆未剪裁）',
      advice: '亮部與暗部細節都完整保留！直接放心拍攝。',
    };
  }, [highlightClipPct, shadowClipPct, evShift, activePattern.id]);

  // Simulated photo preview CSS filter
  const previewBrightness = Math.max(0.28, Math.min(2.15, 1 + evShift * 0.42));
  const previewContrast = activePattern.id === 'u-shape' ? 1.38 : 1.05;

  const q = (searchQuery || localQuery).trim().toLowerCase();
  const filteredPatterns = useMemo(() => {
    if (!q) return HISTOGRAM_PATTERNS;
    return HISTOGRAM_PATTERNS.filter((p) =>
      [p.title, p.badge, p.summary, p.whenNormal, p.whenProblem, p.actionFix, ...p.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [q]);

  const filteredLessons = useMemo(() => {
    if (!q) return HISTOGRAM_LESSONS;
    return HISTOGRAM_LESSONS.filter((l) =>
      [l.title, l.summary, l.proTip, ...l.bullets].join(' ').toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div className="space-y-5">
      {/* Quick Search inside Histogram Lab */}
      {!searchQuery && (
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="快速查找直方圖疑問（如：撞右牆、死白、雙峰、ETTR、RGB、雪景、夜景…）"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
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

      {/* 1. Interactive Live Histogram Simulator */}
      <div className="rounded-2xl p-4 sm:p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-sm">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h2 className="font-bold text-base flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
              <BarChart3 className="w-4 h-4 text-amber-500" />
              互動直方圖與曝光補償（EV）模擬教室
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              拖動 EV 滑桿，親眼看懂「直方圖往左右移動」與「死黑／死白剪裁」的關係！
            </p>
          </div>
          <button
            onClick={() => setEvShift(0)}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-500/20 text-zinc-700 dark:text-zinc-200 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            EV 歸零
          </button>
        </div>

        {/* Preset Scenario Waveform Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {HISTOGRAM_PATTERNS.map((p) => {
            const active = p.id === selectedPatternId;
            return (
              <button
                key={p.id}
                onClick={() => handleSelectPattern(p)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-amber-500 text-zinc-950 border-amber-500'
                    : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40'
                }`}
              >
                {p.title.split('（')[0]}
              </button>
            );
          })}
        </div>

        {/* Live Chart + Simulated Photo Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">
          {/* Interactive SVG Histogram */}
          <div className="lg:col-span-3 rounded-2xl p-3.5 bg-zinc-950 border border-zinc-800 flex flex-col justify-between space-y-2">
            {/* Clipping Warning Indicators */}
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span
                className={`px-2 py-0.5 rounded-md flex items-center gap-1 ${
                  shadowClipPct >= 14
                    ? 'bg-sky-500/25 text-sky-300 border border-sky-500/50 font-bold'
                    : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                }`}
              >
                ◀ 左牆死黑 {shadowClipPct}%
              </span>
              <span className="text-zinc-400">橫軸：暗 → 亮</span>
              <span
                className={`px-2 py-0.5 rounded-md flex items-center gap-1 ${
                  highlightClipPct >= 8
                    ? 'bg-rose-500/25 text-rose-300 border border-rose-500/50 font-bold animate-pulse'
                    : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                }`}
              >
                右牆死白 {highlightClipPct}% ▶
              </span>
            </div>

            {/* 5-Zone Backdrop + Live Curve */}
            <svg viewBox="0 0 320 116" className="w-full h-36 sm:h-40 block">
              <defs>
                <linearGradient id="histFill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                  <stop offset="22%" stopColor="#94a3b8" stopOpacity="0.85" />
                  <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.88" />
                  <stop offset="88%" stopColor="#f8fafc" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#fb7185" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              {/* 5 tonal zone vertical dividers */}
              {[32, 96, 224, 288].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={110}
                  stroke="#27272a"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              ))}
              {/* Highlight danger zone tint on far right */}
              <rect x="304" y="0" width="16" height="110" fill="#f43f5e" fillOpacity={highlightClipPct >= 8 ? 0.22 : 0.06} />
              <rect x="0" y="0" width="16" height="110" fill="#38bdf8" fillOpacity={shadowClipPct >= 14 ? 0.22 : 0.06} />

              {/* Curve Fill */}
              <path d={chartPath} fill="url(#histFill)" />

              {/* Bottom luminance gradient bar */}
              <defs>
                <linearGradient id="lumBar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#09090b" />
                  <stop offset="50%" stopColor="#71717a" />
                  <stop offset="100%" stopColor="#ffffff" />
                </linearGradient>
              </defs>
              <rect x="0" y="111" width="320" height="5" rx="2" fill="url(#lumBar)" />
            </svg>

            {/* Zone labels under chart */}
            <div className="grid grid-cols-5 text-center text-[10px] text-zinc-400">
              <span>純黑</span>
              <span>陰影</span>
              <span>中間調</span>
              <span>亮部</span>
              <span>純白</span>
            </div>
          </div>

          {/* Right Panel: Simulated Photo + EV Slider */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-3">
            {/* Simulated Landscape Photo Brightness Preview */}
            <div className="relative rounded-2xl overflow-hidden border border-zinc-300 dark:border-zinc-700 bg-zinc-900 aspect-[16/9]">
              <svg
                viewBox="0 0 320 180"
                className="w-full h-full block transition-all duration-150"
                style={{
                  filter: `brightness(${previewBrightness.toFixed(2)}) contrast(${previewContrast})`,
                }}
              >
                <defs>
                  <linearGradient id="histSky" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={activePattern.id === 'low-key' ? '#0f172a' : '#38bdf8'}
                    />
                    <stop
                      offset="65%"
                      stopColor={activePattern.id === 'high-key' ? '#f8fafc' : '#bae6fd'}
                    />
                    <stop offset="100%" stopColor="#fef3c7" />
                  </linearGradient>
                </defs>
                <rect width="320" height="180" fill="url(#histSky)" />
                {/* Sun & Clouds */}
                <circle cx="242" cy="44" r="18" fill="#fef08a" />
                <ellipse cx="96" cy="46" rx="44" ry="14" fill="#ffffff" opacity="0.92" />
                <ellipse cx="130" cy="52" rx="30" ry="10" fill="#ffffff" opacity="0.88" />
                {/* Far Mountains */}
                <path
                  d="M0 128 L66 78 L128 116 L204 66 L278 112 L320 96 L320 180 L0 180 Z"
                  fill={activePattern.id === 'high-key' ? '#cbd5e1' : '#475569'}
                />
                {/* Foreground Hill & Tree */}
                <path
                  d="M0 142 Q110 118 220 146 T320 138 L320 180 L0 180 Z"
                  fill={activePattern.id === 'high-key' ? '#e2e8f0' : '#1e293b'}
                />
                {/* Lake reflection */}
                <ellipse cx="164" cy="160" rx="90" ry="12" fill="#7dd3fc" opacity="0.45" />
              </svg>

              {/* Blinking highlight warning overlay when clipped! */}
              {highlightClipPct >= 8 && (
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-rose-600/90 text-white text-[10px] font-bold">
                  高光閃爍警告！
                </div>
              )}
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/65 text-zinc-100 text-[10px] font-mono">
                模擬畫面亮度：{evShift > 0 ? `+${evShift.toFixed(1)}` : evShift.toFixed(1)} EV
              </div>
            </div>

            {/* EV Exposure Slider */}
            <div className="rounded-xl p-3 bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                  調整曝光補償（EV）
                </span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                  {evShift > 0 ? `+${evShift.toFixed(1)} EV` : `${evShift.toFixed(1)} EV`}
                </span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={evShift}
                onChange={(e) => setEvShift(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                <span>-2.5 (壓暗往左)</span>
                <span>0</span>
                <span>+2.5 (加亮往右)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time Verdict Banner */}
        <div
          className={`rounded-xl p-3.5 border text-xs sm:text-sm space-y-1 ${
            liveVerdict.tone === 'danger'
              ? 'bg-rose-500/10 border-rose-500/35 text-rose-700 dark:text-rose-200'
              : liveVerdict.tone === 'warn'
                ? 'bg-amber-500/10 border-amber-500/35 text-amber-800 dark:text-amber-200'
                : liveVerdict.tone === 'cool'
                  ? 'bg-sky-500/10 border-sky-500/35 text-sky-800 dark:text-sky-200'
                  : 'bg-emerald-500/10 border-emerald-500/35 text-emerald-800 dark:text-emerald-200'
          }`}
        >
          <div className="font-bold flex items-center gap-1.5">
            {liveVerdict.tone === 'good' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            )}
            即時判讀：{liveVerdict.label}
          </div>
          <p className="leading-relaxed opacity-90">{liveVerdict.advice}</p>
        </div>
      </div>

      {/* 2. Active Device: How to turn on Histogram right now! */}
      {histFeature && (
        <div className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 shadow-sm">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
              <Wrench className="w-4 h-4 text-amber-500" />
              怎麼在 <span className={cam.accentColor}>{cam.name}</span> 叫出直方圖？
            </h3>
            {histFeature.cameras[activeCamera].shortcut && (
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium">
                ⚡ {histFeature.cameras[activeCamera].shortcut}
              </span>
            )}
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-line leading-relaxed">
            {histFeature.cameras[activeCamera].path}
          </p>
          {histFeature.cameras[activeCamera].note && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              💡 {histFeature.cameras[activeCamera].note}
            </p>
          )}
        </div>
      )}

      {/* 3. 5-Zone Tonal Anatomy */}
      <div className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
          30 秒看懂直方圖 5 大明暗區間（由左到右）
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {HISTOGRAM_ZONES.map((z) => (
            <div
              key={z.id}
              className="rounded-xl p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5"
            >
              <div className={`text-[11px] font-bold px-2 py-0.5 rounded-md border inline-block ${z.color}`}>
                {z.label}
              </div>
              <div className="text-[10px] font-mono text-zinc-500">{z.range}</div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug">{z.meaning}</p>
              <p className="text-[11px] text-amber-600 dark:text-amber-400 leading-snug">{z.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 6 Real-World Waveform Quick-Lookup Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
          <Sparkles className="w-4 h-4 text-amber-500" />
          6 種常見波形速查表（點任一張可直接載入上方模擬器練習！）
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredPatterns.map((p) => {
            const { bins: miniBins } = generateHistogramBins(p.peaks, p.defaultEvOffset, 24);
            const miniPath = `M0,44 L${miniBins
              .map((v, i) => `${((i / 23) * 140).toFixed(1)},${(44 - v * 38).toFixed(1)}`)
              .join(' L')} L140,44 Z`;
            return (
              <div
                key={p.id}
                onClick={() => {
                  handleSelectPattern(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/60 transition-all space-y-2.5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-md border ${p.badgeClass}`}>
                      {p.badge}
                    </span>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      {p.title}
                    </h4>
                  </div>
                  {/* Mini SVG Curve */}
                  <div className="w-28 h-12 rounded-lg bg-zinc-950 border border-zinc-800 p-1 shrink-0">
                    <svg viewBox="0 0 140 44" className="w-full h-full">
                      <path d={miniPath} fill="#fbbf24" fillOpacity="0.82" />
                    </svg>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.summary}</p>
                <div className="space-y-1 text-xs">
                  <div className="text-emerald-700 dark:text-emerald-300">
                    <strong>✓ 何時正常：</strong>
                    {p.whenNormal}
                  </div>
                  <div className="text-rose-600 dark:text-rose-300">
                    <strong>✕ 何時要注意：</strong>
                    {p.whenProblem}
                  </div>
                  <div className="text-zinc-800 dark:text-zinc-200 whitespace-pre-line pt-0.5">
                    <strong>⚡ 現場怎麼調：</strong>
                    {p.actionFix}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Deep-Dive Lessons (ETTR, RGB Channels, Myths) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
          <BookOpen className="w-4 h-4 text-sky-400" />
          直方圖實戰教導：4 個讓你曝光功力大增的關鍵心法
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredLessons.map((lesson) => (
            <article
              key={lesson.id}
              className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2.5 shadow-sm"
            >
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
                {lesson.tag}
              </span>
              <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 leading-snug">
                {lesson.title}
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {lesson.summary}
              </p>
              <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {lesson.bullets.map((b, i) => (
                  <li key={i} className="flex gap-1.5 leading-relaxed">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl p-2.5 bg-amber-500/10 border border-amber-500/25 text-xs font-medium text-amber-800 dark:text-amber-300">
                💡 {lesson.proTip}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
