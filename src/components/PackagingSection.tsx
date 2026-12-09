import { useEffect, useState } from 'react';
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import type { PackagingViewId, SiteContent } from '../data/translations';
import {
  clampZoomLevel,
  getPackagingViewsOrder,
} from '../utils/presentationLogic';
import { Reveal } from './Reveal';

interface PackagingSectionProps {
  content: SiteContent;
  packagingZoom: EditorialEnhancementsContent['packagingZoom'];
}

export function PackagingSection({
  content,
  packagingZoom,
}: PackagingSectionProps) {
  const [activeView, setActiveView] = useState<PackagingViewId>('pair');
  const [activePointIndex, setActivePointIndex] = useState<number>(0);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const { packagingSection } = content;
  const viewOrder = getPackagingViewsOrder();
  const currentView = packagingSection.views[activeView];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
        setZoomLevel(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const handleSelectView = (viewId: PackagingViewId) => {
    setActiveView(viewId);
    setActivePointIndex(0);
    setZoomLevel(1);
  };

  const openLightbox = () => {
    setZoomLevel(1);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoomLevel(1);
  };

  return (
    <section
      id="embalagens"
      className="scroll-mt-24 w-full bg-[#F7F1E7] text-[#1C1611] py-18 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header + Interactive View Selector */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#8C5E14]">
              {packagingSection.indexLabel}
            </p>
            <h2 className="mt-2.5 font-display font-medium text-[2rem] sm:text-[2.45rem] leading-[1.16] text-[#1C1611] text-balance">
              {packagingSection.title}
            </h2>
            <p className="mt-3.5 font-editorial text-[1.03rem] leading-[1.64] text-[#4E4337]">
              {packagingSection.lead}
            </p>
          </div>

          {/* Interactive segmented tab switcher */}
          <div
            role="tablist"
            aria-label={packagingSection.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#DFC48C] bg-[#F1E8D8] p-1.5 self-start lg:self-end"
          >
            {viewOrder.map((viewId) => {
              const view = packagingSection.views[viewId];
              const isSelected = viewId === activeView;
              return (
                <button
                  key={viewId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectView(viewId)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 font-editorial text-[0.92rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                    isSelected
                      ? 'bg-[#140F0B] text-[#EBC877]'
                      : 'text-[#3F352B] hover:text-[#1C1611] hover:bg-[#E7DAC2]'
                  }`}
                >
                  {view.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Balanced 2-column Packaging Inspector */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 cols: Adaptive studio showcase with HD Zoom affordance */}
          <Reveal
            variant="scale"
            className={`lg:col-span-7 relative flex items-center justify-center overflow-hidden rounded-xl border h-[420px] sm:h-[490px] lg:h-[540px] transition-colors duration-300 ${
              activeView === 'pair'
                ? 'border-[#C5932C]/50 bg-[#090705] shadow-[0_14px_38px_rgba(17,12,8,0.14)]'
                : 'border-[#DFC48C] bg-white shadow-[0_8px_24px_rgba(140,94,20,0.06)]'
            }`}
          >
            {/* HD Lightbox Trigger Button */}
            <button
              type="button"
              onClick={openLightbox}
              className={`absolute top-4 right-4 z-10 inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 font-editorial text-[0.84rem] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap cursor-pointer ${
                activeView === 'pair'
                  ? 'border-[#C5932C]/55 bg-[#140F0B]/90 text-[#EBC877] hover:bg-[#1E1610]'
                  : 'border-[#DFC48C] bg-[#FAF6EE]/95 text-[#1C1611] hover:bg-[#F1E8D8]'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{packagingZoom.openButtonLabel}</span>
            </button>

            {!imageError[currentView.imageSrc] ? (
              <button
                type="button"
                onClick={openLightbox}
                aria-label={`${packagingZoom.openButtonLabel}: ${currentView.title}`}
                className="flex h-full w-full items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5932C]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentView.imageSrc}
                    src={currentView.imageSrc}
                    alt={currentView.imageAlt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    onError={() =>
                      setImageError((prev) => ({
                        ...prev,
                        [currentView.imageSrc]: true,
                      }))
                    }
                    className={
                      activeView === 'pair'
                        ? 'h-full w-full object-contain object-center pb-20 pt-4 transition-transform duration-300 hover:scale-[1.015]'
                        : 'max-h-[290px] sm:max-h-[315px] w-auto object-contain object-center -mt-12 mix-blend-multiply transition-transform duration-300 hover:scale-[1.03]'
                    }
                  />
                </AnimatePresence>
              </button>
            ) : (
              <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C140D] to-[#0B0805] p-8 text-center">
                <img
                  src="/assets/aistudio/logo_adf653fa.png"
                  alt="TZ15®"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
                <p className="mt-3 font-editorial text-sm text-[#D7CEBE]">
                  {currentView.title}
                </p>
              </div>
            )}

            {/* Studio caption footer bar matching dark/light backdrop */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 px-6 py-4 ${
                activeView === 'pair'
                  ? 'border-t border-[#C5932C]/25 bg-[#090705]/92'
                  : 'border-t border-[#E6D3AA] bg-[#FAF6EE]/95'
              }`}
            >
              <p
                className={`font-display font-medium text-[1.1rem] ${
                  activeView === 'pair' ? 'text-[#FAF5EB]' : 'text-[#1C1611]'
                }`}
              >
                {currentView.title}
              </p>
              <p
                className={`mt-0.5 font-mono-tabular text-[0.78rem] ${
                  activeView === 'pair' ? 'text-[#DFB864]' : 'text-[#8C5E14]'
                }`}
              >
                {currentView.dimensions}
              </p>
            </div>
          </Reveal>

          {/* Right 5 cols: Interactive structural details + dimensional specs */}
          <Reveal delayMs={80} className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-7 shadow-[0_4px_18px_rgba(140,94,20,0.05)]">
            <div>
              <h3 className="font-display font-semibold text-[1.45rem] leading-snug text-[#1C1611]">
                {currentView.title}
              </h3>
              <p className="mt-2.5 font-editorial text-[0.96rem] leading-[1.6] text-[#4E4337]">
                {currentView.subtitle}
              </p>

              {/* Interactive structural detail selectors */}
              <div className="mt-6 space-y-2.5">
                {currentView.points.map((point, index) => {
                  const isActive = index === activePointIndex;
                  return (
                    <button
                      key={point.id}
                      type="button"
                      onClick={() => setActivePointIndex(index)}
                      aria-expanded={isActive}
                      className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                        isActive
                          ? 'border-[#C5932C] bg-[#F3E9D6]/75'
                          : 'border-[#E6D6B5] bg-[#FFFFFF] hover:border-[#C5932C]/65'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display font-semibold text-[1.02rem] text-[#1C1611]">
                          {point.title}
                        </span>
                        <span className="font-mono-tabular text-[0.76rem] text-[#8C5E14] whitespace-nowrap shrink-0">
                          {point.spec}
                        </span>
                      </div>
                      <p className="mt-1.5 font-editorial text-[0.89rem] leading-[1.52] text-[#4E4337]">
                        {point.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tabular structural metadata footer */}
            <dl className="mt-6 pt-5 border-t border-[#DFC48C]/80 space-y-3 text-[0.88rem]">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-editorial text-[#6B5D4D]">
                  {packagingSection.specLabels.material}
                </dt>
                <dd className="font-editorial font-medium text-[#1C1611] sm:text-right">
                  {currentView.material}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-editorial text-[#6B5D4D]">
                  {packagingSection.specLabels.finish}
                </dt>
                <dd className="font-editorial font-medium text-[#1C1611] sm:text-right">
                  {currentView.finish}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>

      {/* Full-Screen High-Definition Packaging Zoom Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0805]/88 p-4 sm:p-6 backdrop-blur-xs print:hidden"
            onClick={closeLightbox}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={packagingZoom.dialogAriaLabel}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="flex h-full max-h-[860px] w-full max-w-[1160px] flex-col overflow-hidden rounded-xl border border-[#C5932C]/55 bg-[#120D09] text-[#FAF5EB] shadow-[0_28px_72px_rgba(0,0,0,0.6)]"
            >
            {/* Top Bar: View Switcher + Zoom Controls + Close */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5932C]/30 px-5 py-3.5 sm:px-6">
              <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#C5932C]/35 bg-[#1A130D] p-1">
                {viewOrder.map((viewId) => {
                  const view = packagingSection.views[viewId];
                  const isSelected = viewId === activeView;
                  return (
                    <button
                      key={viewId}
                      type="button"
                      onClick={() => handleSelectView(viewId)}
                      aria-pressed={isSelected}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 font-editorial text-[0.86rem] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#C5932C] text-[#120D09]'
                          : 'text-[#D7CEBE] hover:text-[#FAF5EB]'
                      }`}
                    >
                      {view.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => clampZoomLevel(z - 0.25))}
                  disabled={zoomLevel <= 1}
                  aria-label={packagingZoom.zoomOutLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C5932C]/40 bg-[#1A130D] text-[#EBC877] transition-colors hover:bg-[#261C14] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>

                <span className="min-w-[54px] text-center font-mono-tabular text-[0.82rem] font-medium text-[#FAF5EB]">
                  {Math.round(zoomLevel * 100)}%
                </span>

                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => clampZoomLevel(z + 0.25))}
                  disabled={zoomLevel >= 2.25}
                  aria-label={packagingZoom.zoomInLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C5932C]/40 bg-[#1A130D] text-[#EBC877] transition-colors hover:bg-[#261C14] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  aria-label={packagingZoom.resetZoomLabel}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#C5932C]/40 bg-[#1A130D] px-3 font-mono-tabular text-[0.76rem] text-[#D7CEBE] transition-colors hover:text-[#FAF5EB] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="hidden sm:inline">{packagingZoom.resetZoomLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={packagingZoom.closeButtonLabel}
                  className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C5932C]/55 bg-[#231910] text-[#FAF5EB] transition-colors hover:bg-[#C5932C] hover:text-[#120D09] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Zoomable Studio Stage */}
            <div
              className={`flex-1 overflow-auto flex items-center justify-center p-6 sm:p-10 ${
                activeView === 'pair' ? 'bg-[#090705]' : 'bg-white'
              }`}
            >
              <img
                src={currentView.imageSrc}
                alt={currentView.imageAlt}
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${zoomLevel})` }}
                className={`max-h-[580px] w-auto object-contain transition-transform duration-200 ease-out origin-center ${
                  activeView === 'pair' ? '' : 'mix-blend-multiply'
                }`}
              />
            </div>

            {/* Bottom Caption Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#C5932C]/30 bg-[#120D09] px-5 py-3.5 sm:px-6">
              <div>
                <p className="font-display text-[1rem] font-medium text-[#FAF5EB]">
                  {currentView.title}
                </p>
                <p className="font-mono-tabular text-[0.76rem] text-[#DFB864]">
                  {currentView.dimensions}
                </p>
              </div>
              <p className="font-editorial italic text-[0.84rem] text-[#CFC4B2]">
                {packagingZoom.hintText}
              </p>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
