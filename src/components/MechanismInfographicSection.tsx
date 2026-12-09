import { useState } from 'react';
import { Brain, Utensils, Timer, Droplets, Activity } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { EditorialMediaCaptions } from '../data/clinicalStudiesData';
import type {
  MechanismStepId,
  MedicalPresentationContent,
} from '../data/medicalTranslations';
import { EDITORIAL_MEDIA } from './editorialMedia';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';

interface MechanismInfographicSectionProps {
  medical: MedicalPresentationContent;
  captions: EditorialMediaCaptions;
}

const STEP_ICONS: Record<MechanismStepId, typeof Brain> = {
  appetite: Brain,
  satiety: Utensils,
  gastric: Timer,
  insulin: Droplets,
  glucose: Activity,
};

// Coordinates aligned precisely to the 3D anatomical sculpture (brain, gut-brain axis, stomach, pancreas, metabolic balance)
const ANATOMY_HOTSPOTS: Record<MechanismStepId, { top: string; left: string }> = {
  appetite: { top: '17%', left: '50%' },
  satiety: { top: '42%', left: '50%' },
  gastric: { top: '61%', left: '53%' },
  insulin: { top: '69%', left: '50%' },
  glucose: { top: '79%', left: '49%' },
};

export function MechanismInfographicSection({
  medical,
  captions,
}: MechanismInfographicSectionProps) {
  const [activeStepId, setActiveStepId] = useState<MechanismStepId>('appetite');
  const { mechanism } = medical;

  const activeIndex = Math.max(
    0,
    mechanism.steps.findIndex((step) => step.id === activeStepId)
  );
  const currentStep = mechanism.steps[activeIndex] ?? mechanism.steps[0];
  const ActiveIcon = STEP_ICONS[currentStep.id];

  return (
    <section
      id="mecanismo"
      className="scroll-mt-24 w-full bg-[#0E0A07] text-[#FAF5EB] py-18 sm:py-22 lg:py-26 border-y border-[#C5932C]/40"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Heading */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#C5932C]/25">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#DFB864]">
              {mechanism.indexLabel}
            </p>
            <h2 className="mt-3 font-display font-medium text-[2.05rem] sm:text-[2.55rem] leading-[1.13] text-[#FAF5EB] text-balance">
              {mechanism.title}
            </h2>
            <p className="mt-3.5 font-editorial text-[1.03rem] leading-[1.66] text-[#D7CEBE]">
              {mechanism.lead}
            </p>
          </div>
          <p className="font-editorial italic text-[0.88rem] text-[#CBB898] lg:text-right max-w-xs">
            {mechanism.interactiveHint}
          </p>
        </Reveal>

        {/* Museum-Grade 3D Anatomical Stage + Interactive 5-Step Physiological Pathway */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 5 cols: 3D Translucent Anatomical Sculpture with Interactive Hotspots */}
          <Reveal variant="scale" delayMs={60} className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col overflow-hidden rounded-xl border border-[#C5932C]/35 bg-[#090705]">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] overflow-hidden">
              <img
                src={EDITORIAL_MEDIA.anatomy3dMetabolic}
                alt={captions.anatomyCaption}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(9,7,5,0.58)_100%)]"
              />

              {/* 5 Interactive Anatomical Pins */}
              {mechanism.steps.map((step) => {
                const pos = ANATOMY_HOTSPOTS[step.id];
                const isSelected = step.id === currentStep.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepId(step.id)}
                    aria-label={`${step.number} — ${step.title}`}
                    aria-pressed={isSelected}
                    style={{ top: pos.top, left: pos.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border font-mono-tabular text-[0.72rem] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB] cursor-pointer ${
                      isSelected
                        ? 'scale-110 border-[#FAF5EB] bg-[#C5932C] text-[#110C08] shadow-[0_0_24px_rgba(223,184,100,0.6)] z-20'
                        : 'border-[#DFB864]/80 bg-[#140F0B]/85 text-[#EBC877] hover:scale-105 hover:bg-[#241A11] z-10'
                    }`}
                  >
                    {step.number}
                  </button>
                );
              })}

              {/* Top-left coordinate caption */}
              <div className="absolute top-4 left-4 font-mono-tabular text-[0.72rem] tracking-[0.06em] text-[#EBC877]/90">
                {captions.anatomyTag}
              </div>
            </div>
            <figcaption className="border-t border-[#C5932C]/25 bg-[#120D09] px-5 py-3.5 font-editorial italic text-[0.84rem] leading-[1.52] text-[#CFC4B2]">
              {captions.anatomyCaption}
            </figcaption>
            </figure>
          </Reveal>

          {/* Right 7 cols: 5 Interactive Step Tabs + Active Physiological Detail */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <StaggerGroup
              staggerDelay={0.055}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <div
                role="tablist"
                aria-label={mechanism.pathwayLabel}
                className="contents"
              >
                {mechanism.steps.map((step, idx) => {
                  const Icon = STEP_ICONS[step.id];
                  const isSelected = step.id === currentStep.id;
                  const isLastOdd = idx === mechanism.steps.length - 1;
                  return (
                    <StaggerItem
                      key={step.id}
                      className={isLastOdd ? 'sm:col-span-2' : ''}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveStepId(step.id)}
                        className={`flex h-full w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB864] cursor-pointer ${
                          isSelected
                            ? 'border-[#DFB864] bg-[#211810] shadow-[0_10px_28px_rgba(197,147,44,0.14)]'
                            : 'border-[#C5932C]/25 bg-[#16100B] hover:border-[#C5932C]/55 hover:bg-[#1C140E] hover:-translate-y-0.5'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isSelected
                              ? 'border-[#DFB864] bg-[#C5932C] text-[#110C08]'
                              : 'border-[#C5932C]/35 bg-[#0E0A07] text-[#DFB864]'
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[0.74rem] font-editorial text-[#BFA988]">
                            <span className="font-mono-tabular font-semibold text-[#DFB864]">
                              {step.number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{step.organLabel}</span>
                          </div>
                          <h3 className="mt-1 font-display font-semibold text-[1.03rem] leading-snug text-[#FAF5EB]">
                            {step.title}
                          </h3>
                        </div>
                      </button>
                    </StaggerItem>
                  );
                })}
              </div>
            </StaggerGroup>

            {/* Active Physiological Explanation Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                role="tabpanel"
                aria-label={currentStep.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[#C5932C]/40 bg-[#17110C] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C5932C]/20">
                  <div className="flex items-center gap-2.5 text-[0.82rem] font-editorial text-[#DFB864]">
                    <ActiveIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono-tabular">{currentStep.number} / 05</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentStep.organLabel}</span>
                  </div>
                  <span className="font-mono-tabular text-[0.76rem] text-[#EBC877]">
                    {currentStep.receptorTag}
                  </span>
                </div>

                <h3 className="mt-4 font-display font-medium text-[1.5rem] sm:text-[1.72rem] leading-snug text-[#FAF5EB]">
                  {currentStep.title}
                </h3>
                <p className="mt-3 font-editorial text-[1.04rem] leading-[1.6] text-[#F1E8D8]">
                  {currentStep.summary}
                </p>
                <p className="mt-3 font-editorial text-[0.95rem] leading-[1.7] text-[#CFC4B2]">
                  {currentStep.physiologyDetail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
