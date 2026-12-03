import React from 'react';
import { CheckSquare, RotateCcw, Square, X } from 'lucide-react';
import { PRE_SHOOT_CHECKLIST } from '../data/checklist';

interface Props {
  open: boolean;
  checkedIds: string[];
  onToggle: (id: string) => void;
  onReset: () => void;
  onClose: () => void;
}

export const ChecklistModal: React.FC<Props> = ({
  open,
  checkedIds,
  onToggle,
  onReset,
  onClose,
}) => {
  if (!open) return null;

  const groups: Array<'出門前' | '開拍前歸零' | '夜拍與腳架'> = [
    '出門前',
    '開拍前歸零',
    '夜拍與腳架',
  ];

  const doneCount = checkedIds.length;
  const total = PRE_SHOOT_CHECKLIST.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-zinc-900 border-t sm:border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h2 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
              出發與開拍前 10 秒檢查清單
            </h2>
            <p className="text-xs text-zinc-500">
              已完成 {doneCount} / {total} 項（避免忘記帶卡、沒歸零 ISO/WB 等慘案）
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onReset}
              className="p-2 rounded-xl text-zinc-400 hover:text-amber-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              title="全部重設"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {groups.map((grp) => (
            <div key={grp} className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                {grp}
              </h3>
              <div className="space-y-2">
                {PRE_SHOOT_CHECKLIST.filter((i) => i.group === grp).map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => onToggle(item.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                        checked
                          ? 'bg-emerald-500/10 border-emerald-500/30 opacity-75'
                          : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div
                          className={`text-sm font-medium ${
                            checked
                              ? 'line-through text-zinc-500'
                              : 'text-zinc-900 dark:text-zinc-100'
                          }`}
                        >
                          {item.text}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                          {item.hint}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
