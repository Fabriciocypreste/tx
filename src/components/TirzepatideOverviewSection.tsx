import { useState } from 'react';
import { BookOpen, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { EditorialMediaCaptions } from '../data/clinicalStudiesData';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import type { MedicalPresentationContent } from '../data/medicalTranslations';
import { EDITORIAL_MEDIA } from './editorialMedia';
import { GoldRuleReveal, Reveal } from './Reveal';

interface TirzepatideOverviewSectionProps {
  medical: MedicalPresentationContent;
  captions: EditorialMediaCaptions;
  glossary: EditorialEnhancementsContent['glossary'];
  onOpenGlossary: (termId?: string) => void;
}

type ReceptorTabId = 'dual' | 'gip' | 'glp1';

export function TirzepatideOverviewSection({
  medical,
  captions,
  glossary,
  onOpenGlossary,
}: TirzepatideOverviewSectionProps) {
  const { overview } = medical;
  const [receptorTab, setReceptorTab] = useState<ReceptorTabId>('dual');

  const activeReceptorSummary =
    receptorTab === 'gip'
      ? { title: overview.gipTitle, text: overview.gipDescription }
      : receptorTab === 'glp1'
      ? { title: overview.glp1Title, text: overview.glp1Description }
      : { title: overview.dualReceptorTitle, text: overview.convergenceLabel };

  return (
    <section
      id="tirzepatida"
      className="scroll-mt-24 w-full bg-[#F7F1E7] py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-18 lg:space-y-22">
        {/* Editorial Magazine Spread: Drop-Cap Narrative + 3D Molecular Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#8C5E14]">
                {overview.indexLabel}
              </p>
              <h2 className="mt-3 font-display font-medium text-[2.1rem] sm:text-[2.6rem] leading-[1.12] text-[#1C1611] text-balance">
                {overview.title}
              </h2>

              <GoldRuleReveal
                delayMs={120}
                className="mt-6 h-px w-full bg-gradient-to-r from-[#C5932C]/70 via-[#DFC48C]/60 to-transparent"
              />

              {/* Museum-grade editorial drop cap lead */}
              <p className="mt-6 font-editorial text-[1.08rem] leading-[1.74] text-[#241C14] max-w-[62ch] first-letter:font-display first-letter:text-[3.4rem] first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#8C5E14]">
                {overview.introLead}
              </p>

              <p className="mt-4 font-editorial text-[1rem] leading-[1.72] text-[#4E4337] max-w-[62ch]">
                {overview.introBody}
              </p>
            </div>

            {/* Interactive Receptor Focus Control */}
            <div className="mt-8 pt-6 border-t border-[#DFC48C]/80">
              <div
                role="tablist"
                aria-label={overview.dualReceptorTitle}
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#DFC48C] bg-[#FBF7F0] p-1"
              >
                {(
                  [
                    { id: 'dual', label: 'GIP + GLP-1' },
                    { id: 'gip', label: overview.gipTitle },
                    { id: 'glp1', label: overview.glp1Title },
                  ] as const
                ).map((tab) => {
                  const isSelected = receptorTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setReceptorTab(tab.id)}
                      className={`rounded-md px-3.5 py-2 font-editorial text-[0.88rem] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-[#140F0B] text-[#EBC877]'
                          : 'text-[#4E4337] hover:text-[#1C1611] hover:bg-[#F3E9D7]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={receptorTab}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4"
                >
                  <h3 className="font-display font-semibold text-[1.12rem] text-[#1C1611]">
                    {activeReceptorSummary.title}
                  </h3>
                  <p className="mt-1.5 font-editorial text-[0.95rem] leading-[1.6] text-[#4E4337] max-w-[58ch]">
                    {activeReceptorSummary.text}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Clean Editorial Scientific Glossary Index */}
              <div className="mt-6 pt-4 border-t border-[#E6D5B3]/80 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[0.75rem] font-medium text-[#8C5E14]">
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span>{glossary.quickAccessLabel}</span>
                </span>
                {glossary.terms.slice(0, 5).map((termItem) => (
                  <button
                    key={termItem.id}
                    type="button"
                    onClick={() => onOpenGlossary(termItem.id)}
                    className="font-editorial text-[0.88rem] text-[#1C1611] underline decoration-[#C5932C]/80 decoration-dotted underline-offset-4 transition-colors hover:text-[#8C5E14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] rounded-xs whitespace-nowrap cursor-pointer"
                  >
                    {termItem.term}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onOpenGlossary()}
                  className="ml-auto font-mono-tabular text-[0.76rem] font-medium text-[#8C5E14] underline underline-offset-4 hover:text-[#5F3D08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] rounded-xs whitespace-nowrap cursor-pointer"
                >
                  {glossary.buttonLabel} →
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right 6 cols: Framed 3D Molecular Illustration */}
          <Reveal variant="scale" delayMs={100} className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col overflow-hidden rounded-xl border border-[#DFC48C] bg-[#140F0B] shadow-[0_16px_40px_rgba(17,12,8,0.14)]">
              <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] overflow-hidden bg-[#100D0B]">
                <img
                  src={EDITORIAL_MEDIA.molecularGipGlp1}
                  alt={captions.molecularCaption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#140F0B] via-[#140F0B]/45 to-transparent"
                />
                {/* Overlay Receptor Coordinates */}
                <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-[0.78rem] font-mono-tabular text-[#EBC877]">
                  <span>{captions.molecularTag}</span>
                  <span>GIP · GLP-1</span>
                </div>
              </div>
              <figcaption className="border-t border-[#C5932C]/25 bg-[#140F0B] px-6 py-4 font-editorial italic text-[0.87rem] leading-[1.55] text-[#D7CEBE]">
                {captions.molecularCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Documentary Research Lab Feature + Editorial Pull Quote */}
        <Reveal className="pt-14 border-t border-[#DFC48C]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <figure className="lg:col-span-7 overflow-hidden rounded-xl border border-[#DFC48C] bg-[#FBF7F0]">
              <div className="aspect-[16/9] overflow-hidden bg-[#1D1610]">
                <img
                  src={EDITORIAL_MEDIA.researchLabEditorial}
                  alt={captions.labCaption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5 border-t border-[#E6D5B3] bg-[#FBF7F0]">
                <span className="font-mono-tabular text-[0.74rem] font-medium text-[#8C5E14] whitespace-nowrap">
                  {captions.labTag}
                </span>
                <span className="font-editorial italic text-[0.84rem] text-[#5C4F41]">
                  {captions.labCaption}
                </span>
              </figcaption>
            </figure>

            <div className="lg:col-span-5 space-y-6">
              {/* Quiet Editorial Pull Quote */}
              <blockquote className="py-5 border-y border-[#C5932C]/50">
                <p className="font-display italic text-[1.65rem] sm:text-[1.9rem] leading-[1.22] text-[#1C1611]">
                  “{captions.editorialMotto}”
                </p>
              </blockquote>

              {/* Institutional Scientific Separation Note */}
              <div className="rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Info
                    className="h-4 w-4 text-[#8C5E14] shrink-0 mt-1"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display font-semibold text-[1rem] text-[#1C1611]">
                      {overview.distinctionTitle}
                    </h3>
                    <p className="mt-2 font-editorial text-[0.9rem] leading-[1.62] text-[#4E4337]">
                      {overview.distinctionBody}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
