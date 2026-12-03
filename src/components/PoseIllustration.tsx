import React from 'react';
import { PoseCard } from '../types';

interface Props {
  type: PoseCard['diagramType'];
  className?: string;
}

/**
 * Clean, high-legibility minimalist pose illustration designed so the photographer
 * can glance at it in 1 second or show it directly to the model.
 */
export const PoseIllustration: React.FC<Props> = ({ type, className = 'w-full h-40' }) => {
  const strokeMain = '#fbbf24';
  const strokeSub = '#94a3b8';
  const accent = '#38bdf8';

  const renderDiagram = () => {
    switch (type) {
      case 'angle45':
        return (
          <g>
            {/* 45 degree floor guide */}
            <ellipse cx="100" cy="140" rx="44" ry="10" fill="none" stroke="#334155" strokeDasharray="4 3" />
            <path d="M100 140 L132 146" stroke={accent} strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="136" y="150" fill={accent} fontSize="9" fontWeight="600">45°</text>
            {/* Person turned 45 deg, weight on back foot */}
            <circle cx="96" cy="36" r="11" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            {/* Chin forward cue */}
            <path d="M108 39 L118 41" stroke={accent} strokeWidth="1.8" />
            {/* Torso slight S-curve */}
            <path d="M96 47 C90 66, 102 82, 95 96" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            {/* Arms with gap from body */}
            <path d="M95 56 L79 74 L89 90" fill="none" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M97 56 L114 72 L106 86" fill="none" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Legs: weight on back leg, front leg extended */}
            <path d="M95 96 L87 138" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M95 96 L112 120 L118 139" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="40" y="128" fill={strokeSub} fontSize="8.5">重心後腳</text>
            <text x="122" y="126" fill={strokeSub} fontSize="8.5">前腳點地</text>
          </g>
        );
      case 'lookback':
        return (
          <g>
            {/* Sun backlight */}
            <circle cx="156" cy="28" r="12" fill="#f59e0b" opacity="0.25" />
            <circle cx="156" cy="28" r="6" fill="#fbbf24" />
            {/* Back-facing body turning head back */}
            <circle cx="98" cy="38" r="11" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            {/* Turn arrow */}
            <path d="M112 29 C122 33, 122 44, 111 47" fill="none" stroke={accent} strokeWidth="2" />
            <text x="124" y="42" fill={accent} fontSize="8.5">回頭</text>
            {/* Shoulders & Torso */}
            <path d="M82 58 L114 55" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M98 56 L96 98" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            {/* Hair sweep */}
            <path d="M89 35 C78 46, 76 62, 84 72" fill="none" stroke="#fde68a" strokeWidth="2" strokeDasharray="3 2" />
            {/* Walking legs */}
            <path d="M96 98 L85 138" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M96 98 L108 136" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            <text x="26" y="100" fill={strokeSub} fontSize="8.5">背對微走</text>
          </g>
        );
      case 'leanWall':
        return (
          <g>
            {/* Wall */}
            <line x1="60" y1="16" x2="60" y2="146" stroke="#64748b" strokeWidth="4" />
            <line x1="52" y1="26" x2="60" y2="18" stroke="#475569" strokeWidth="1.5" />
            <line x1="52" y1="46" x2="60" y2="38" stroke="#475569" strokeWidth="1.5" />
            <line x1="52" y1="66" x2="60" y2="58" stroke="#475569" strokeWidth="1.5" />
            <line x1="52" y1="86" x2="60" y2="78" stroke="#475569" strokeWidth="1.5" />
            <line x1="52" y1="106" x2="60" y2="98" stroke="#475569" strokeWidth="1.5" />
            {/* Person leaning shoulder on wall */}
            <circle cx="80" cy="36" r="10.5" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            <path d="M74 52 L92 96" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M75 56 L66 78 L80 86" fill="none" stroke={strokeMain} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M92 96 L88 140" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M92 96 L112 118 L105 140" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            {/* Gaze line */}
            <line x1="94" y1="36" x2="148" y2="32" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="122" y="26" fill={accent} fontSize="8.5">視線看斜前方</text>
            <text x="114" y="138" fill={strokeSub} fontSize="8.5">外腳輕鬆屈膝</text>
          </g>
        );
      case 'handHair':
        return (
          <g>
            {/* Close-up bust frame */}
            <rect x="44" y="14" width="112" height="132" rx="8" fill="none" stroke="#334155" strokeDasharray="4 3" />
            {/* Head */}
            <circle cx="100" cy="54" r="20" fill="none" stroke={strokeMain} strokeWidth="2.8" />
            {/* Hair wave */}
            <path d="M82 46 C76 64, 78 86, 86 98" fill="none" stroke="#fde68a" strokeWidth="2.2" />
            <path d="M118 46 C126 62, 124 84, 114 98" fill="none" stroke="#fde68a" strokeWidth="2.2" />
            {/* Shoulders */}
            <path d="M68 122 C74 96, 126 96, 132 122" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            {/* Raised hand softly touching ear/hair */}
            <path d="M126 116 L136 86 L121 62" fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="120" cy="60" r="3" fill={accent} />
            <text x="128" y="64" fill={accent} fontSize="8.5">輕撥耳際</text>
            <text x="52" y="138" fill={strokeSub} fontSize="8.5">手腕側面朝鏡頭</text>
          </g>
        );
      case 'cafeSit':
        return (
          <g>
            {/* Table & Coffee */}
            <line x1="110" y1="86" x2="174" y2="86" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="142" y1="86" x2="142" y2="142" stroke="#475569" strokeWidth="3" />
            <rect x="128" y="72" width="14" height="14" rx="2" fill="none" stroke={accent} strokeWidth="2" />
            {/* Chair */}
            <path d="M48 64 L48 106 L88 106 M52 106 L52 142 M84 106 L84 142" fill="none" stroke="#475569" strokeWidth="2.5" />
            {/* Person sitting front 1/3 leaning slightly forward */}
            <circle cx="96" cy="40" r="10.5" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            <path d="M93 50 L80 96" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M89 60 L114 78 L127 79" fill="none" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
            {/* Legs diagonal */}
            <path d="M80 96 L108 108 L122 142" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="24" y="56" fill={strokeSub} fontSize="8">坐前 1/3</text>
            <text x="112" y="62" fill={accent} fontSize="8.5">捧杯微前傾</text>
          </g>
        );
      case 'walkCandid':
        return (
          <g>
            {/* Motion lines */}
            <line x1="32" y1="54" x2="58" y2="54" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="26" y1="78" x2="54" y2="78" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Walking figure */}
            <circle cx="102" cy="34" r="10.5" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            <path d="M100 45 L96 90" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            {/* Swinging arms */}
            <path d="M99 54 L80 78" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M99 54 L120 74" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
            {/* Striding legs */}
            <path d="M96 90 L76 124 L68 138" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M96 90 L116 118 L126 138" fill="none" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M134 134 L164 134" stroke={accent} strokeWidth="2" />
            <text x="128" y="126" fill={accent} fontSize="8.5">慢走連拍 →</text>
          </g>
        );
      case 'manPocket':
        return (
          <g>
            {/* Broader shoulder posture */}
            <circle cx="100" cy="34" r="11" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            <line x1="80" y1="54" x2="120" y2="54" stroke={strokeMain} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M84 54 L89 96 L111 96 L116 54" fill="none" stroke={strokeMain} strokeWidth="2.4" />
            {/* One hand hooked in pocket, one adjusting watch */}
            <path d="M80 54 L72 80 L88 94" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M120 54 L126 84 L118 96" fill="none" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
            {/* Stance */}
            <path d="M92 96 L86 140" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
            <path d="M108 96 L116 140" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
            <text x="20" y="92" fill={accent} fontSize="8.5">拇指勾口袋</text>
            <text x="130" y="72" fill={strokeSub} fontSize="8.5">微側 25°</text>
          </g>
        );
      case 'manCrossArms':
        return (
          <g>
            <circle cx="100" cy="36" r="12" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            {/* Broad shoulders */}
            <path d="M74 62 C82 54, 118 54, 126 62" fill="none" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
            <path d="M74 62 L78 134 M126 62 L122 134" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
            {/* Relaxed crossed arms */}
            <path d="M74 64 L72 90 L118 86" fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M126 64 L128 94 L82 94" fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="48" y="146" fill={strokeSub} fontSize="8.5">雙手輕搭不緊抓 · 上身微前傾</text>
          </g>
        );
      case 'coupleForehead':
        return (
          <g>
            {/* Left person (slightly taller) */}
            <circle cx="88" cy="40" r="11" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            <path d="M84 52 L78 100" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M82 64 L106 86" stroke={strokeMain} strokeWidth="2.3" strokeLinecap="round" />
            <path d="M78 100 L74 140 M78 100 L88 140" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            {/* Right person */}
            <circle cx="111" cy="44" r="10.5" fill="none" stroke="#f472b6" strokeWidth="2.6" />
            <path d="M114 55 L118 100" stroke="#f472b6" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M114 66 L94 74" stroke="#f472b6" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M118 100 L110 140 M118 100 L126 140" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
            {/* Forehead spark */}
            <circle cx="99.5" cy="41" r="3" fill={accent} />
            <text x="72" y="20" fill={accent} fontSize="8.5">額頭輕靠 · 同焦平面</text>
          </g>
        );
      case 'coupleWalk':
        return (
          <g>
            {/* Left person */}
            <circle cx="76" cy="36" r="10" fill="none" stroke={strokeMain} strokeWidth="2.5" />
            <path d="M76 46 L74 92 L64 138 M74 92 L84 136" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            {/* Right person */}
            <circle cx="122" cy="40" r="9.5" fill="none" stroke="#f472b6" strokeWidth="2.5" />
            <path d="M122 50 L122 94 L112 138 M122 94 L134 136" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
            {/* Holding hands */}
            <path d="M76 58 L98 84 L122 60" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="98" cy="84" r="3.5" fill={accent} />
            {/* Looking at each other */}
            <path d="M88 38 L108 40" stroke={accent} strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="64" y="20" fill={strokeSub} fontSize="8.5">牽手慢走 · 互相看對方聊天</text>
          </g>
        );
      case 'coupleBackHug':
        return (
          <g>
            {/* Back person */}
            <circle cx="88" cy="34" r="10.5" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            <path d="M86 45 L84 96 L78 140 M84 96 L92 140" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            {/* Front person */}
            <circle cx="106" cy="44" r="10" fill="none" stroke="#f472b6" strokeWidth="2.6" />
            <path d="M106 54 L106 98 L100 140 M106 98 L114 140" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
            {/* Hug arms wrapping around */}
            <path d="M86 58 C100 68, 114 72, 108 82" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
            <text x="124" y="46" fill={accent} fontSize="8.5">看遠方或回眸</text>
          </g>
        );
      case 'familyTriangle':
        return (
          <g>
            {/* Composition triangle */}
            <polygon points="100,22 46,130 154,130" fill="#f59e0b" fillOpacity="0.08" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Tallest center-back */}
            <circle cx="100" cy="38" r="10" fill="none" stroke={strokeMain} strokeWidth="2.5" />
            <path d="M100 48 L100 94" stroke={strokeMain} strokeWidth="2.5" />
            {/* Side adult 1 */}
            <circle cx="72" cy="54" r="9.5" fill="none" stroke="#f472b6" strokeWidth="2.5" />
            <path d="M72 64 L70 112" stroke="#f472b6" strokeWidth="2.5" />
            {/* Side adult 2 */}
            <circle cx="128" cy="56" r="9.5" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
            <path d="M128 66 L130 112" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Child front */}
            <circle cx="96" cy="84" r="8" fill="none" stroke="#34d399" strokeWidth="2.5" />
            <path d="M96 92 L96 124" stroke="#34d399" strokeWidth="2.5" />
            <text x="48" y="146" fill={strokeSub} fontSize="8.5">頭部高低錯落成三角形 · f/5.6–f/8</text>
          </g>
        );
      case 'lowFullBody':
        return (
          <g>
            {/* Frame outline */}
            <rect x="64" y="10" width="72" height="134" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            {/* 35% Sky label */}
            <line x1="64" y1="48" x2="136" y2="48" stroke={accent} strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="142" y="34" fill={accent} fontSize="8.5">留 35% 天空</text>
            {/* Person standing with feet near very bottom */}
            <circle cx="100" cy="58" r="8" fill="none" stroke={strokeMain} strokeWidth="2.4" />
            <path d="M100 66 L98 96" stroke={strokeMain} strokeWidth="2.5" />
            <path d="M98 96 L92 138" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M98 96 L108 118 L113 140" fill="none" stroke={strokeMain} strokeWidth="2.6" strokeLinecap="round" />
            {/* Camera icon low */}
            <rect x="20" y="114" width="18" height="12" rx="2" fill="none" stroke={accent} strokeWidth="2" />
            <path d="M38 118 L60 106" stroke={accent} strokeWidth="1.6" strokeDasharray="3 2" />
            <text x="10" y="138" fill={strokeSub} fontSize="8">低機位微仰</text>
            <text x="142" y="140" fill="#fbbf24" fontSize="8.5">腳貼底邊！</text>
          </g>
        );
      case 'windowSide':
        return (
          <g>
            {/* Window on left with soft light rays */}
            <rect x="20" y="20" width="14" height="110" fill="#38bdf8" fillOpacity="0.2" stroke={accent} strokeWidth="2" />
            <line x1="36" y1="36" x2="86" y2="56" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="36" y1="60" x2="84" y2="74" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="36" y1="84" x2="86" y2="94" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Person facing 45 deg to window */}
            <circle cx="110" cy="50" r="14" fill="none" stroke={strokeMain} strokeWidth="2.6" />
            {/* Lit half of face */}
            <path d="M110 36 A14 14 0 0 0 110 64" fill="#fbbf24" fillOpacity="0.3" />
            <path d="M110 64 L114 126" stroke={strokeMain} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M110 74 L92 94 L104 106" fill="none" stroke={strokeMain} strokeWidth="2.3" strokeLinecap="round" />
            <text x="130" y="54" fill={strokeSub} fontSize="8.5">半臉吃光</text>
            <text x="130" y="68" fill={accent} fontSize="8.5">出眼神光</text>
            <text x="16" y="144" fill={accent} fontSize="8.5">關室內頂燈！</text>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 200 156"
      className={className}
      role="img"
      aria-label="人物擺姿示意圖"
    >
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={accent} />
        </marker>
      </defs>
      {renderDiagram()}
    </svg>
  );
};
