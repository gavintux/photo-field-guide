import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Sliders, Sparkles, Wrench } from 'lucide-react';
import { CAMERA_FEATURES } from '../data/cameraFeatures';
import { CAMERA_MAP } from '../data/cameras';
import {
  AMBIENT_LIGHTS,
  computePhotoShift,
  kelvinToSwatch,
  WB_RESCUE_CARDS,
} from '../data/kelvin';
import { CameraId } from '../types';

interface Props {
  activeCamera: CameraId;
  initialKelvin?: number | null;
}

export const KelvinLab: React.FC<Props> = ({ activeCamera, initialKelvin }) => {
  const [ambientId, setAmbientId] = useState<string>('nightmarket');
  const [cameraK, setCameraK] = useState<number>(initialKelvin || 5200);
  const [gmShift, setGmShift] = useState<number>(0);

  useEffect(() => {
    if (initialKelvin) {
      setCameraK(initialKelvin);
    }
  }, [initialKelvin]);

  const ambient = AMBIENT_LIGHTS.find((a) => a.id === ambientId) || AMBIENT_LIGHTS[1];
  const shift = computePhotoShift(ambient.kelvin, cameraK, gmShift);
  const cam = CAMERA_MAP[activeCamera];
  const kelvinFeature = CAMERA_FEATURES.find((f) => f.id === 'kelvin-wb');

  return (
    <div className="space-y-5">
      {/* Golden Anti-Intuitive Rule Banner */}
      <div className="rounded-2xl p-4 bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-sky-500/15 border border-amber-500/30">
        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-300 font-bold text-sm">
          <Sparkles className="w-4 h-4" />
          3 秒破解色溫最大誤區（背起來就無敵！）
        </div>
        <p className="mt-1.5 text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
          相機設定的 <strong>K 值越高 → 照片越黃（暖）</strong>；
          <strong>K 值越低 → 照片越藍（冷）</strong>！
        </p>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl p-2.5 bg-white/70 dark:bg-zinc-950/60 border border-amber-500/20">
            🏮 <strong>現場很黃想拍乾淨</strong>（夜市/黃燈）→ 相機 K 值要<strong>往下調低</strong>（約 3000–3600K）
          </div>
          <div className="rounded-xl p-2.5 bg-white/70 dark:bg-zinc-950/60 border border-sky-500/20">
            🌅 <strong>想留住夕陽金黃或消陰天藍</strong> → 相機 K 值要<strong>往上拉高</strong>（約 6000–7000K）
          </div>
        </div>
      </div>

      {/* Interactive Live Simulator */}
      <div className="rounded-2xl p-4 sm:p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-sm">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-bold text-base flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
            <Sliders className="w-4 h-4 text-amber-500" />
            互動色溫視覺模擬器
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCameraK(Math.min(10000, Math.max(2500, Math.round(ambient.kelvin / 100) * 100)));
                setGmShift(0);
              }}
              className="text-xs px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-500/20 text-zinc-700 dark:text-zinc-200 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              一鍵還原中性白
            </button>
          </div>
        </div>

        {/* Step 1: Select Real Ambient Environment */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            ① 先選你現在身處的現場光源：
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {AMBIENT_LIGHTS.map((item) => {
              const active = item.id === ambientId;
              return (
                <button
                  key={item.id}
                  onClick={() => setAmbientId(item.id)}
                  className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                    active
                      ? 'bg-amber-500/15 border-amber-500 text-zinc-900 dark:text-zinc-100 shadow-xs'
                      : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base">{item.emoji}</span>
                    <span className="font-mono text-[10px] opacity-75">~{item.kelvin}K</span>
                  </div>
                  <div className="font-medium mt-1 line-clamp-1">{item.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Simulated Photo Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden border border-zinc-300 dark:border-zinc-700 bg-zinc-900 aspect-[16/10]">
            {/* Base Neutral Portrait + Cafe/Sky Scene SVG */}
            <svg viewBox="0 0 320 200" className="w-full h-full block">
              {/* Sky / Backdrop */}
              <defs>
                <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="55%" stopColor="#e2e8f0" />
                  <stop offset="100%" stopColor="#cbd5e1" />
                </linearGradient>
              </defs>
              <rect width="320" height="200" fill="url(#bgGrad)" />
              {/* Distant hills & city */}
              <path d="M0 135 Q80 95 165 125 T320 115 L320 200 L0 200 Z" fill="#64748b" />
              <rect x="22" y="96" width="24" height="44" fill="#475569" />
              <rect x="52" y="108" width="18" height="32" fill="#334155" />
              {/* White cloud & white shirt reference (crucial for judging WB!) */}
              <ellipse cx="255" cy="42" rx="34" ry="12" fill="#ffffff" />
              <ellipse cx="272" cy="46" rx="22" ry="9" fill="#ffffff" />
              {/* Portrait silhouette with neutral skin tone + white collar */}
              <g transform="translate(115, 36)">
                {/* Hair */}
                <circle cx="45" cy="48" r="30" fill="#27272a" />
                {/* Face neutral skin */}
                <ellipse cx="45" cy="54" rx="22" ry="26" fill="#f2cbb6" />
                {/* Eyes & smile */}
                <circle cx="37" cy="52" r="2.2" fill="#18181b" />
                <circle cx="53" cy="52" r="2.2" fill="#18181b" />
                <path d="M38 64 Q45 70 52 64" fill="none" stroke="#b96d5a" strokeWidth="2" strokeLinecap="round" />
                {/* Neck */}
                <rect x="38" y="77" width="14" height="14" fill="#e6b89f" />
                {/* Crisp WHITE shirt (true white balance anchor) */}
                <path d="M5 164 C10 102, 26 90, 45 90 C64 90, 80 102, 85 164 Z" fill="#ffffff" stroke="#e4e4e7" />
                {/* Warm coffee cup prop */}
                <rect x="66" y="124" width="24" height="26" rx="4" fill="#f8fafc" stroke="#94a3b8" />
                <rect x="70" y="132" width="16" height="10" rx="2" fill="#92400e" />
              </g>
              {/* Neutral Gray Card reference strip in bottom-left */}
              <g transform="translate(12, 166)">
                <rect width="20" height="20" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
                <rect x="24" width="20" height="20" rx="3" fill="#9ca3af" stroke="#64748b" strokeWidth="0.8" />
                <rect x="48" width="20" height="20" rx="3" fill="#18181b" stroke="#64748b" strokeWidth="0.8" />
              </g>
            </svg>

            {/* Realistic Warm/Cool Color Shift Overlay */}
            <div
              className="absolute inset-0 pointer-events-none transition-colors duration-150"
              style={{ backgroundColor: shift.overlayColor, mixBlendMode: 'color' }}
            />
            <div
              className="absolute inset-0 pointer-events-none transition-colors duration-150"
              style={{ backgroundColor: shift.overlayColor, opacity: 0.45 }}
            />
            {/* G-M Shift Overlay */}
            <div
              className="absolute inset-0 pointer-events-none transition-colors duration-150"
              style={{ backgroundColor: shift.gmColor }}
            />

            {/* HUD Overlay Labels */}
            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded-md bg-black/70 text-white backdrop-blur-xs">
                現場光 {ambient.kelvin}K → 相機設 {cameraK}K
              </span>
              <span
                className={`px-2 py-0.5 rounded-md font-sans font-semibold backdrop-blur-xs ${
                  shift.verdictTone === 'neutral'
                    ? 'bg-emerald-500/85 text-zinc-950'
                    : shift.verdictTone === 'warm'
                      ? 'bg-amber-500/90 text-zinc-950'
                      : 'bg-sky-500/90 text-zinc-950'
                }`}
              >
                {shift.verdict}
              </span>
            </div>
            <div className="absolute bottom-2 right-2.5 text-[10px] px-2 py-0.5 rounded bg-black/60 text-zinc-200">
              觀察「白襯衫」與「膚色」變化
            </div>
          </div>

          {/* Step 2: Interactive Sliders */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                  ② 拖動相機色溫（K 值）
                </label>
                <span className="font-mono font-bold text-base text-amber-500 flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-full border border-black/20 inline-block"
                    style={{ backgroundColor: kelvinToSwatch(cameraK) }}
                  />
                  {cameraK}K
                </span>
              </div>
              <input
                type="range"
                min={2500}
                max={10000}
                step={100}
                value={cameraK}
                onChange={(e) => setCameraK(Number(e.target.value))}
                className="w-full kelvin-slider"
              />
              <div className="flex justify-between text-[11px] text-zinc-500 font-mono">
                <span>2500K (更藍冷)</span>
                <span>5500K</span>
                <span>10000K (更黃暖)</span>
              </div>
            </div>

            {/* G-M Tint Shift Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                  白平衡微調（綠 G ↔ 洋紅 M）
                </label>
                <span className="font-mono text-xs font-bold text-purple-400">
                  {gmShift === 0 ? '0（標準）' : gmShift > 0 ? `M +${gmShift}（去綠偏）` : `G ${gmShift}`}
                </span>
              </div>
              <input
                type="range"
                min={-4}
                max={4}
                step={1}
                value={gmShift}
                onChange={(e) => setGmShift(Number(e.target.value))}
                className="w-full gm-slider"
              />
              <div className="flex justify-between text-[10px] text-zinc-500">
                <span>偏綠 G</span>
                <span>中性 0</span>
                <span>洋紅 M（救日光燈綠臉！）</span>
              </div>
            </div>

            {/* Ambient Light Guidance */}
            <div className="rounded-xl p-3 bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1">
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                {ambient.emoji} {ambient.name}
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{ambient.description}</p>
              <div className="pt-1 space-y-0.5 text-zinc-700 dark:text-zinc-300">
                <div>• <span className="font-medium">還原真實色：</span>{ambient.neutralSetting}</div>
                <div>• <span className="font-medium text-amber-600 dark:text-amber-400">氛圍創作感：</span>{ambient.creativeSetting}</div>
                <div>• <span className="font-medium text-purple-600 dark:text-purple-400">微調提醒：</span>{ambient.tintTip}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How to change Kelvin on ACTIVE camera */}
      {kelvinFeature && (
        <div className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
              <Wrench className="w-4 h-4 text-amber-500" />
              怎麼在 <span className={cam.accentColor}>{cam.name}</span> 調色溫 K 值與 G-M？
            </h3>
            {kelvinFeature.cameras[activeCamera].shortcut && (
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 font-medium">
                {kelvinFeature.cameras[activeCamera].shortcut}
              </span>
            )}
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-line leading-relaxed">
            {kelvinFeature.cameras[activeCamera].path}
          </p>
          {kelvinFeature.cameras[activeCamera].note && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              💡 {kelvinFeature.cameras[activeCamera].note}
            </p>
          )}
        </div>
      )}

      {/* Symptom Rescue Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          現場拍完螢幕看起來怪怪的？對症下藥速查
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {WB_RESCUE_CARDS.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2"
            >
              <span
                className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg border ${card.badgeColor}`}
              >
                {card.symptom}
              </span>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                原因：{card.cause}
              </p>
              <div className="flex items-start gap-1.5 text-sm text-zinc-900 dark:text-zinc-100 font-medium leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{card.instantFix}</span>
              </div>
              <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                {card.targetExample}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
