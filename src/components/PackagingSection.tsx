import { useState } from 'react';
import type { PackagingViewId, SiteContent } from '../data/translations';
import { getPackagingViewsOrder } from '../utils/presentationLogic';

interface PackagingSectionProps {
  content: SiteContent;
}

export function PackagingSection({ content }: PackagingSectionProps) {
  const [activeView, setActiveView] = useState<PackagingViewId>('pair');
  const [activePointIndex, setActivePointIndex] = useState<number>(0);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  const { packagingSection } = content;
  const viewOrder = getPackagingViewsOrder();
  const currentView = packagingSection.views[activeView];

  const handleSelectView = (viewId: PackagingViewId) => {
    setActiveView(viewId);
    setActivePointIndex(0);
  };

  return (
    <section
      id="embalagens"
      className="scroll-mt-24 w-full bg-[#110C08] text-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-y border-[#C5932C]/50"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header + Interactive View Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-editorial text-[0.88rem] font-medium tracking-[0.04em] text-[#DFB864]">
              {packagingSection.indexLabel}
            </p>
            <h2 className="mt-2 font-display font-medium text-[2rem] sm:text-[2.45rem] leading-[1.16] text-[#FAF5EB] text-balance">
              {packagingSection.title}
            </h2>
            <p className="mt-3.5 font-editorial text-[1.03rem] leading-[1.62] text-[#D7CEBE]">
              {packagingSection.lead}
            </p>
          </div>

          {/* Interactive segmented tab switcher */}
          <div
            role="tablist"
            aria-label={packagingSection.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#C5932C]/35 bg-[#1B140E] p-1.5 self-start lg:self-end"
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
                  className={`min-h-[40px] rounded-lg px-4 py-2 font-editorial text-[0.92rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB864] cursor-pointer ${
                    isSelected
                      ? 'bg-[#C5932C] text-[#110C08]'
                      : 'text-[#DDD3C1] hover:text-[#FAF5EB] hover:bg-[#271E15]'
                  }`}
                >
                  {view.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2-column Packaging Inspector */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 cols: Adaptive studio showcase (dark editorial for ensemble, clinical-white packshot studio for isolated vial & carton) */}
          <div
            className={`lg:col-span-7 relative flex items-center justify-center overflow-hidden rounded-xl border h-[400px] sm:h-[470px] lg:h-[520px] ${
              activeView === 'pair'
                ? 'border-[#C5932C]/35 bg-[#090705]'
                : 'border-[#DFC48C] bg-white'
            }`}
          >
            {!imageError[currentView.imageSrc] ? (
              <img
                key={currentView.imageSrc}
                src={currentView.imageSrc}
                alt={currentView.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImageError((prev) => ({ ...prev, [currentView.imageSrc]: true }))
                }
                className={
                  activeView === 'pair'
                    ? 'h-full w-full object-contain object-center pb-14 pt-2 transition-opacity duration-300'
                    : 'max-h-[290px] sm:max-h-[310px] w-auto object-contain object-center -mt-12 mix-blend-multiply transition-opacity duration-300'
                }
              />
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
                  ? 'bg-gradient-to-t from-[#090705]/95 via-[#090705]/70 to-transparent'
                  : 'border-t border-[#E6D3AA] bg-[#FAF6EE]/95'
              }`}
            >
              <p
                className={`font-display font-medium text-[1.12rem] ${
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
          </div>

          {/* Right 5 cols: Interactive structural details + dimensional specs */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#C5932C]/30 bg-[#17110C] p-6 sm:p-7">
            <div>
              <h3 className="font-display font-medium text-[1.45rem] leading-snug text-[#FAF5EB]">
                {currentView.title}
              </h3>
              <p className="mt-2.5 font-editorial text-[0.96rem] leading-[1.6] text-[#D7CEBE]">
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
                      className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB864] cursor-pointer ${
                        isActive
                          ? 'border-[#C5932C]/80 bg-[#231A12]'
                          : 'border-[#C5932C]/20 bg-transparent hover:border-[#C5932C]/45 hover:bg-[#1E160F]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display font-medium text-[1.02rem] text-[#FAF5EB]">
                          {point.title}
                        </span>
                        <span className="font-mono-tabular text-[0.76rem] text-[#DFB864] whitespace-nowrap shrink-0">
                          {point.spec}
                        </span>
                      </div>
                      <p className="mt-1.5 font-editorial text-[0.89rem] leading-[1.52] text-[#CFC4B2]">
                        {point.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tabular structural metadata footer */}
            <dl className="mt-6 pt-5 border-t border-[#C5932C]/25 space-y-3 text-[0.88rem]">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-editorial text-[#B6A792]">
                  {packagingSection.specLabels.material}
                </dt>
                <dd className="font-editorial text-[#FAF5EB] sm:text-right">
                  {currentView.material}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="font-editorial text-[#B6A792]">
                  {packagingSection.specLabels.finish}
                </dt>
                <dd className="font-editorial text-[#FAF5EB] sm:text-right">
                  {currentView.finish}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
