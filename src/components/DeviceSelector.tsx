import React, { useEffect, useRef, useState } from 'react';
import { Camera, Check, ChevronDown, Smartphone, X } from 'lucide-react';
import { BRAND_META, BRAND_ORDER, CAMERA_MAP, CAMERAS } from '../data/cameras';
import { BrandName, CameraId } from '../types';

interface Props {
  activeCamera: CameraId;
  onSelect: (id: CameraId) => void;
}

export const DeviceSelector: React.FC<Props> = ({ activeCamera, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [brandFilter, setBrandFilter] = useState<BrandName | 'all'>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  const active = CAMERA_MAP[activeCamera];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  const handleQuickBrandClick = (brand: BrandName) => {
    const models = CAMERAS.filter((c) => c.brand === brand);
    if (models.length === 1) {
      onSelect(models[0].id);
      setOpen(false);
      return;
    }
    setBrandFilter(brand);
    setOpen(true);
  };

  const visibleBrands =
    brandFilter === 'all' ? BRAND_ORDER : BRAND_ORDER.filter((b) => b === brandFilter);

  return (
    <div ref={containerRef} className="relative flex items-center gap-2 flex-wrap">
      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0 font-semibold">
        手上機種：
      </span>

      {/* Primary Interactive Brand-Grouped Dropdown Trigger */}
      <button
        type="button"
        onClick={() => {
          setBrandFilter('all');
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all shadow-2xs ${active.badgeBg} hover:brightness-105`}
      >
        {active.deviceType === 'phone' ? (
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Camera className="w-3.5 h-3.5 shrink-0" />
        )}
        <span className="text-[10px] uppercase tracking-wider opacity-75 font-bold">
          {active.brand}
        </span>
        <span className="font-bold">{active.name}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Quick Brand Jump Chips (Desktop/Tablet) */}
      <div className="hidden md:flex items-center gap-1.5 ml-1">
        {BRAND_ORDER.map((brand) => {
          const count = CAMERAS.filter((c) => c.brand === brand).length;
          const isCurrentBrand = active.brand === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => handleQuickBrandClick(brand)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors flex items-center gap-1.5 ${
                isCurrentBrand
                  ? 'bg-amber-500 text-zinc-950 border-amber-500 shadow-2xs'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
              title={count === 1 ? `立即切換至 ${brand}` : `檢視 ${brand} 機種（${count} 台）`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${BRAND_META[brand].dotColor}`} />
              {brand}
              <span className="opacity-65 text-[10px]">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Dropdown Popover (Desktop) / Bottom Sheet (Mobile) */}
      {open && (
        <>
          {/* Mobile dimmed backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs sm:hidden"
            onClick={() => setOpen(false)}
          />

          <div
            role="listbox"
            className="fixed sm:absolute inset-x-0 bottom-0 sm:bottom-auto sm:left-0 sm:right-auto sm:top-full sm:mt-2 z-50 w-full sm:w-[540px] max-h-[82vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white dark:bg-zinc-900 border-t sm:border border-zinc-200 dark:border-zinc-700 shadow-2xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  選擇手上機種（依品牌分類）
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  切換後會自動適配等效焦段／手機倍率、ISO 上限與選單操作路徑
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                aria-label="關閉選單"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Brand Filter Pills inside Popover */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setBrandFilter('all')}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  brandFilter === 'all'
                    ? 'bg-amber-500 text-zinc-950 border-amber-500'
                    : 'bg-zinc-100 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                }`}
              >
                全部品牌 ({CAMERAS.length})
              </button>
              {BRAND_ORDER.map((brand) => {
                const count = CAMERAS.filter((c) => c.brand === brand).length;
                const activeTab = brandFilter === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setBrandFilter(brand)}
                    className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                      activeTab
                        ? 'bg-amber-500 text-zinc-950 border-amber-500'
                        : 'bg-zinc-100 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${BRAND_META[brand].dotColor}`} />
                    {brand} ({count})
                  </button>
                );
              })}
            </div>

            {/* Grouped Brand Sections */}
            <div className="space-y-3">
              {visibleBrands.map((brand) => {
                const meta = BRAND_META[brand];
                const items = CAMERAS.filter((c) => c.brand === brand);
                return (
                  <div key={brand} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] px-1">
                      <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${meta.dotColor}`} />
                        {meta.label}
                      </span>
                      <span className="text-zinc-400">{meta.tagline}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {items.map((item) => {
                        const isSelected = item.id === activeCamera;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              onSelect(item.id);
                              setOpen(false);
                            }}
                            className={`text-left p-2.5 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                              isSelected
                                ? `${item.badgeBg} ring-1 ring-amber-500/40`
                                : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                {item.deviceType === 'phone' ? (
                                  <Smartphone className="w-3.5 h-3.5 shrink-0 opacity-80" />
                                ) : (
                                  <Camera className="w-3.5 h-3.5 shrink-0 opacity-80" />
                                )}
                                <span
                                  className={`text-xs font-bold truncate ${
                                    isSelected
                                      ? ''
                                      : 'text-zinc-900 dark:text-zinc-100'
                                  }`}
                                >
                                  {item.name}
                                </span>
                              </div>
                              <div className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                                {item.sensor}
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
