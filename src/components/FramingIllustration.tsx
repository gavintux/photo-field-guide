import React from 'react';
import { FramingRule } from '../types';

interface Props {
  type: FramingRule['diagramType'];
  className?: string;
}

export const FramingIllustration: React.FC<Props> = ({ type, className = 'w-full h-36' }) => {
  const renderVisual = () => {
    switch (type) {
      case 'cropJoints':
        return (
          <g>
            {/* Simple standing silhouette */}
            <circle cx="100" cy="24" r="10" fill="none" stroke="#e4e4e7" strokeWidth="2.4" />
            <line x1="100" y1="34" x2="100" y2="80" stroke="#e4e4e7" strokeWidth="2.6" />
            <line x1="78" y1="46" x2="122" y2="46" stroke="#e4e4e7" strokeWidth="2.4" />
            <line x1="78" y1="46" x2="72" y2="86" stroke="#e4e4e7" strokeWidth="2.2" />
            <line x1="122" y1="46" x2="128" y2="86" stroke="#e4e4e7" strokeWidth="2.2" />
            <line x1="94" y1="80" x2="90" y2="142" stroke="#e4e4e7" strokeWidth="2.6" />
            <line x1="106" y1="80" x2="110" y2="142" stroke="#e4e4e7" strokeWidth="2.6" />
            {/* Safe green lines */}
            <line x1="36" y1="56" x2="164" y2="56" stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 2" />
            <line x1="36" y1="74" x2="164" y2="74" stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 2" />
            <line x1="36" y1="98" x2="164" y2="98" stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 2" />
            <text x="168" y="59" fill="#34d399" fontSize="8">✓ 胸中</text>
            <text x="168" y="77" fill="#34d399" fontSize="8">✓ 腰部</text>
            <text x="168" y="101" fill="#34d399" fontSize="8">✓ 大腿中</text>
            {/* Danger red lines */}
            <line x1="36" y1="38" x2="164" y2="38" stroke="#f43f5e" strokeWidth="1.8" />
            <line x1="36" y1="112" x2="164" y2="112" stroke="#f43f5e" strokeWidth="1.8" />
            <line x1="36" y1="138" x2="164" y2="138" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="6" y="41" fill="#fb7185" fontSize="8">✕ 脖子</text>
            <text x="6" y="115" fill="#fb7185" fontSize="8">✕ 膝蓋</text>
            <text x="6" y="141" fill="#fb7185" fontSize="8">✕ 腳踝</text>
          </g>
        );
      case 'headroomLookroom':
        return (
          <g>
            <rect x="20" y="14" width="160" height="124" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            <line x1="73" y1="14" x2="73" y2="138" stroke="#334155" strokeDasharray="3 3" />
            <line x1="127" y1="14" x2="127" y2="138" stroke="#334155" strokeDasharray="3 3" />
            <line x1="20" y1="55" x2="180" y2="55" stroke="#334155" strokeDasharray="3 3" />
            {/* Subject on left third looking right */}
            <circle cx="68" cy="56" r="14" fill="none" stroke="#fbbf24" strokeWidth="2.6" />
            <path d="M52 138 C54 96, 82 96, 86 138" fill="none" stroke="#fbbf24" strokeWidth="2.6" />
            {/* Look direction space */}
            <line x1="86" y1="54" x2="164" y2="54" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" />
            <polygon points="164,54 156,49 156,59" fill="#38bdf8" />
            <text x="98" y="46" fill="#38bdf8" fontSize="9">視線前方留 2/3 空間</text>
            <text x="26" y="30" fill="#34d399" fontSize="8">頭頂適度留白</text>
          </g>
        );
      case 'thirds':
        return (
          <g>
            <rect x="20" y="16" width="160" height="120" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            {/* Grid */}
            <line x1="73" y1="16" x2="73" y2="136" stroke="#64748b" strokeDasharray="4 3" />
            <line x1="127" y1="16" x2="127" y2="136" stroke="#64748b" strokeDasharray="4 3" />
            <line x1="20" y1="56" x2="180" y2="56" stroke="#64748b" strokeDasharray="4 3" />
            <line x1="20" y1="96" x2="180" y2="96" stroke="#38bdf8" strokeWidth="1.8" />
            {/* Sun at power point */}
            <circle cx="127" cy="56" r="8" fill="#fbbf24" />
            <circle cx="127" cy="56" r="14" fill="none" stroke="#fbbf24" strokeWidth="1.2" opacity="0.5" />
            {/* Mountains along lower third */}
            <path d="M20 96 L58 76 L92 96 L142 82 L180 96" fill="none" stroke="#e4e4e7" strokeWidth="2" />
            <text x="28" y="114" fill="#38bdf8" fontSize="8.5">地平線壓在下 1/3</text>
          </g>
        );
      case 'leadingLines':
        return (
          <g>
            <rect x="20" y="16" width="160" height="120" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            {/* Converging road/bridge lines */}
            <line x1="20" y1="136" x2="112" y2="56" stroke="#38bdf8" strokeWidth="2.4" />
            <line x1="164" y1="136" x2="120" y2="56" stroke="#38bdf8" strokeWidth="2.4" />
            <line x1="20" y1="88" x2="110" y2="56" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="4 3" />
            {/* Subject at convergence */}
            <circle cx="116" cy="52" r="5" fill="#fbbf24" />
            <line x1="116" y1="57" x2="116" y2="70" stroke="#fbbf24" strokeWidth="2.6" />
            <text x="30" y="42" fill="#fbbf24" fontSize="8.5">線條引導視線至主角</text>
          </g>
        );
      case 'frameInFrame':
        return (
          <g>
            <rect x="20" y="16" width="160" height="120" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
            {/* Dark outer archway */}
            <path d="M20 136 L20 16 L180 16 L180 136 L142 136 L142 62 C142 38, 58 38, 58 62 L58 136 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            {/* Subject cleanly inside frame */}
            <circle cx="100" cy="78" r="8" fill="none" stroke="#fbbf24" strokeWidth="2.4" />
            <line x1="100" y1="86" x2="100" y2="118" stroke="#fbbf24" strokeWidth="2.6" />
            <text x="64" y="130" fill="#38bdf8" fontSize="8.5">門框 / 拱門包住主體</text>
          </g>
        );
      case 'foregroundDepth':
        return (
          <g>
            <rect x="20" y="16" width="160" height="120" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            {/* Far mountains */}
            <path d="M20 72 L62 42 L106 68 L148 36 L180 64" fill="none" stroke="#64748b" strokeWidth="1.8" />
            {/* Midground winding river */}
            <path d="M74 136 C96 106, 78 92, 112 72" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
            {/* Foreground rocks/flowers */}
            <path d="M20 136 Q42 96 70 136 Z" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2" />
            <text x="26" y="128" fill="#fbbf24" fontSize="8">前景</text>
            <text x="114" y="96" fill="#38bdf8" fontSize="8">中景</text>
            <text x="134" y="34" fill="#94a3b8" fontSize="8">遠景</text>
          </g>
        );
      case 'lowAngle':
        return (
          <g>
            <rect x="20" y="16" width="160" height="120" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            {/* Low horizon */}
            <line x1="20" y1="118" x2="180" y2="118" stroke="#64748b" strokeDasharray="3 2" />
            {/* Tall imposing silhouette */}
            <circle cx="100" cy="40" r="9" fill="none" stroke="#fbbf24" strokeWidth="2.6" />
            <line x1="100" y1="49" x2="100" y2="86" stroke="#fbbf24" strokeWidth="2.8" />
            <line x1="100" y1="86" x2="90" y2="132" stroke="#fbbf24" strokeWidth="2.8" />
            <line x1="100" y1="86" x2="112" y2="132" stroke="#fbbf24" strokeWidth="2.8" />
            {/* Upward arrow */}
            <path d="M46 122 L46 66" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="46,62 41,70 51,70" fill="#38bdf8" />
            <text x="122" y="72" fill="#38bdf8" fontSize="8.5">避開雜亂背景</text>
            <text x="122" y="86" fill="#fbbf24" fontSize="8.5">顯腿長有氣勢</text>
          </g>
        );
      case 'symmetry':
        return (
          <g>
            <rect x="20" y="16" width="160" height="120" rx="4" fill="none" stroke="#475569" strokeWidth="1.6" />
            {/* Center mirror line */}
            <line x1="20" y1="76" x2="180" y2="76" stroke="#38bdf8" strokeWidth="2" />
            {/* Top peaks */}
            <path d="M40 76 L76 34 L104 60 L132 28 L164 76" fill="none" stroke="#fbbf24" strokeWidth="2.4" />
            {/* Mirrored reflection */}
            <path d="M40 76 L76 118 L104 92 L132 124 L164 76" fill="none" stroke="#fbbf24" strokeWidth="2" opacity="0.45" strokeDasharray="3 2" />
            <text x="26" y="71" fill="#38bdf8" fontSize="8.5">50/50 完美中分對稱</text>
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 200 152" className={className} role="img" aria-label="取景構圖示意圖">
      {renderVisual()}
    </svg>
  );
};
