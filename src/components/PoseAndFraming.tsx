import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Hand,
  MessageSquareQuote,
  Users,
} from 'lucide-react';
import { CAMERA_MAP, formatFocalForCamera } from '../data/cameras';
import { FRAMING_RULES, HAND_RESCUE_TIPS, POSES } from '../data/poses';
import { CameraId, PoseCategory } from '../types';
import { FramingIllustration } from './FramingIllustration';
import { PoseIllustration } from './PoseIllustration';

interface Props {
  activeCamera: CameraId;
  searchQuery: string;
  highlightPoseId?: string | null;
  onClearHighlight?: () => void;
}

const POSE_CATEGORIES: { id: PoseCategory | 'all'; label: string }[] = [
  { id: 'all', label: '全部姿勢' },
  { id: 'woman', label: '女生單人' },
  { id: 'man', label: '男生單人' },
  { id: 'couple', label: '情侶雙人' },
  { id: 'family', label: '親子 / 團體' },
  { id: 'sitting', label: '坐姿 / 咖啡廳' },
  { id: 'walking', label: '動態散步' },
];

export const PoseAndFraming: React.FC<Props> = ({
  activeCamera,
  searchQuery,
  highlightPoseId,
  onClearHighlight,
}) => {
  const [subTab, setSubTab] = useState<'poses' | 'framing'>('poses');
  const [poseCat, setPoseCat] = useState<PoseCategory | 'all'>('all');
  const [showHands, setShowHands] = useState(false);

  const cam = CAMERA_MAP[activeCamera];

  useEffect(() => {
    if (highlightPoseId) {
      setSubTab('poses');
      setPoseCat('all');
      const timer = setTimeout(() => {
        const el = document.getElementById(`pose-${highlightPoseId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [highlightPoseId]);

  const q = searchQuery.trim().toLowerCase();

  const filteredPoses = useMemo(() => {
    return POSES.filter((p) => {
      if (poseCat !== 'all' && p.category !== poseCat) return false;
      if (!q) return true;
      return [p.title, p.bestFor, p.sayToSubject, ...p.keyPoints].join(' ').toLowerCase().includes(q);
    });
  }, [poseCat, q]);

  const filteredFraming = useMemo(() => {
    return FRAMING_RULES.filter((r) => {
      if (!q) return true;
      return [r.title, r.subtitle, r.whenToUse, ...r.howToDo, r.avoid]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [q]);

  return (
    <div className="space-y-4">
      {/* Sub-mode switcher */}
      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setSubTab('poses')}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            subTab === 'poses'
              ? 'bg-white dark:bg-zinc-800 text-amber-600 dark:text-amber-400 shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Users className="w-4 h-4" />
          人物擺姿與引導台詞
        </button>
        <button
          onClick={() => setSubTab('framing')}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            subTab === 'framing'
              ? 'bg-white dark:bg-zinc-800 text-sky-600 dark:text-sky-400 shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Compass className="w-4 h-4" />
          取景與構圖圖解
        </button>
      </div>

      {subTab === 'poses' ? (
        <div className="space-y-4">
          {/* Quick Hand Rescue Accordion */}
          <div className="rounded-2xl bg-gradient-to-r from-pink-500/10 to-amber-500/10 border border-pink-500/25 overflow-hidden">
            <button
              onClick={() => setShowHands((v) => !v)}
              className="w-full px-4 py-3 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-2">
                <Hand className="w-4 h-4 text-pink-400" />
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  現場冷場救星：「對方問我手要放哪裡？」8 招速答
                </span>
              </div>
              {showHands ? (
                <ChevronUp className="w-4 h-4 text-zinc-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-400" />
              )}
            </button>
            {showHands && (
              <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {HAND_RESCUE_TIPS.map((tip, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-2.5 bg-white/80 dark:bg-zinc-950/70 border border-pink-500/15 text-xs"
                  >
                    <div className="font-bold text-pink-600 dark:text-pink-300">{tip.title}</div>
                    <div className="text-zinc-700 dark:text-zinc-300 mt-0.5">{tip.action}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pose Category Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {POSE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setPoseCat(c.id);
                  onClearHighlight?.();
                }}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  poseCat === c.id
                    ? 'bg-amber-500 text-zinc-950 border-amber-500'
                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Pose Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPoses.map((pose) => {
              const isHighlighted = highlightPoseId === pose.id;
              return (
                <article
                  key={pose.id}
                  id={`pose-${pose.id}`}
                  className={`rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border transition-all shadow-sm ${
                    isHighlighted
                      ? 'border-amber-500 ring-2 ring-amber-500/40'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {/* Visual Diagram Area */}
                  <div className="bg-zinc-950 px-4 pt-3 pb-2 border-b border-zinc-800 relative">
                    <PoseIllustration type={pose.diagramType} className="w-full h-36 mx-auto" />
                    <span className="absolute top-2.5 right-3 text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                      可直接給對方看圖模仿
                    </span>
                  </div>

                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                        {pose.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {pose.bestFor}
                      </p>
                    </div>

                    {/* Direct Verbal Cue Bubble */}
                    <div className="rounded-xl p-3 bg-amber-500/10 border border-amber-500/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                        <MessageSquareQuote className="w-3.5 h-3.5" />
                        不知道怎麼指導？直接照這句唸：
                      </div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                        {pose.sayToSubject}
                      </p>
                    </div>

                    {/* Camera Height & Adapted Focal Length */}
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center gap-1">
                        <Camera className="w-3 h-3 text-sky-400" />
                        {formatFocalForCamera(pose.focalLength.replace('等效 ', ''), cam.cropFactor, activeCamera)}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">
                        📐 機位：{pose.cameraHeight}
                      </span>
                    </div>

                    {/* Key Points */}
                    <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                      {pose.keyPoints.map((kp, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Avoid */}
                    <div className="rounded-xl p-2.5 bg-rose-500/5 border border-rose-500/20 space-y-1">
                      {pose.avoid.map((av, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-1.5 text-xs text-rose-600 dark:text-rose-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>避雷：{av}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* Framing & Composition Rules Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFraming.map((rule) => (
            <article
              key={rule.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800">
                <FramingIllustration type={rule.diagramType} className="w-full h-36 mx-auto" />
              </div>
              <div className="p-4 space-y-2.5">
                <div>
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                    {rule.title}
                  </h3>
                  <p className="text-xs font-medium text-sky-600 dark:text-sky-400 mt-0.5">
                    {rule.subtitle}
                  </p>
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold">適用時機：</span>
                  {rule.whenToUse}
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                  {rule.howToDo.map((step, i) => (
                    <li key={i} className="flex gap-1.5 leading-relaxed">
                      <span className="text-sky-500 font-bold">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl p-2.5 bg-rose-500/5 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-300 leading-relaxed">
                  {rule.avoid}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
