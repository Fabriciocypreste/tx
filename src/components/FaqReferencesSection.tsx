import { useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  ChevronDown,
  ExternalLink,
  Scale,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import type { MedicalPresentationContent } from '../data/medicalTranslations';
import { toggleFaqItem } from '../utils/presentationLogic';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';

interface FaqReferencesSectionProps {
  medical: MedicalPresentationContent;
  officialReferenceLinks: EditorialEnhancementsContent['officialReferenceLinks'];
  glossaryButtonLabel: string;
  onOpenGlossary: (termId?: string) => void;
}

export function FaqReferencesSection({
  medical,
  officialReferenceLinks,
  glossaryButtonLabel,
  onOpenGlossary,
}: FaqReferencesSectionProps) {
  const { faq, references } = medical;
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    faq.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      className="scroll-mt-24 w-full bg-[#0E0A07] text-[#FAF5EB] py-18 sm:py-22 lg:py-26 border-y border-[#C5932C]/40"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16 lg:space-y-20">
        {/* Interactive FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#DFB864]">
              {faq.indexLabel}
            </p>
            <h2 className="mt-3 font-display font-medium text-[2.05rem] sm:text-[2.4rem] leading-[1.15] text-[#FAF5EB] text-balance">
              {faq.title}
            </h2>
            <p className="mt-4 font-editorial text-[1rem] leading-[1.66] text-[#D7CEBE]">
              {faq.lead}
            </p>

            <button
              type="button"
              onClick={() => onOpenGlossary()}
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#C5932C]/45 bg-[#16100B] px-4 py-2 font-editorial text-[0.9rem] font-medium text-[#EBC877] transition-all duration-200 hover:border-[#EBC877] hover:bg-[#1E1610] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB864] whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>{glossaryButtonLabel}</span>
            </button>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-8 divide-y divide-[#C5932C]/25 rounded-xl border border-[#C5932C]/35 bg-[#15100B] px-6 sm:px-8">
            {faq.items.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId((prev) => toggleFaqItem(prev, item.id))
                      }
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB864] rounded-sm cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono-tabular text-xs font-medium text-[#DFB864] shrink-0">
                          0{idx + 1}.
                        </span>
                        <span className="font-display font-medium text-[1.08rem] sm:text-[1.15rem] leading-snug text-[#FAF5EB]">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#DFB864] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-5 pl-8 pr-4 font-editorial text-[0.96rem] leading-[1.7] text-[#DDD3C1]"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>

        {/* Institutional References: Anvisa, EMA, Peer-Reviewed Literature */}
        <div className="pt-14 border-t border-[#C5932C]/25">
          <div className="flex items-start gap-3 max-w-2xl">
            <BookOpenCheck
              className="h-5 w-5 text-[#DFB864] shrink-0 mt-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display font-medium text-[1.4rem] text-[#FAF5EB]">
                {references.heading}
              </h3>
              <p className="mt-1.5 font-editorial text-[0.96rem] leading-[1.62] text-[#D7CEBE]">
                {references.lead}
              </p>
            </div>
          </div>

          <StaggerGroup className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {references.items.map((refItem) => {
              const links = officialReferenceLinks[refItem.id] ?? [];
              return (
                <StaggerItem
                  key={refItem.id}
                  className="flex flex-col justify-between rounded-xl border border-[#C5932C]/30 bg-[#16100B] p-5 sm:p-6 transition-colors duration-200 hover:border-[#C5932C]/55"
                >
                  <div>
                    <p className="font-display font-semibold text-[1.14rem] text-[#EBC877]">
                      {refItem.organization}
                    </p>
                    <p className="mt-0.5 font-editorial text-[0.86rem] font-medium text-[#FAF5EB]">
                      {refItem.fullName}
                    </p>
                    <p className="mt-2.5 font-editorial text-[0.9rem] leading-[1.58] text-[#CFC4B2]">
                      {refItem.scope}
                    </p>
                  </div>

                  {links.length > 0 && (
                    <div className="mt-4 pt-3.5 border-t border-[#C5932C]/25 flex flex-col gap-2">
                      {links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between gap-2 font-mono-tabular text-[0.76rem] font-medium text-[#EBC877] transition-colors hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB864] rounded-xs"
                        >
                          <span className="truncate">{link.label}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Transparent Separation Note: Tirzepatide vs. TZ15 Brand */}
          <div className="mt-6 rounded-xl border border-[#C5932C]/45 bg-[#1B140E] p-6">
            <div className="flex items-start gap-3.5">
              <Scale
                className="h-5 w-5 text-[#DFB864] shrink-0 mt-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div>
                <h4 className="font-display font-semibold text-[1.04rem] text-[#FAF5EB]">
                  {references.brandSeparationTitle}
                </h4>
                <p className="mt-1.5 font-editorial text-[0.92rem] leading-[1.62] text-[#D7CEBE]">
                  {references.brandSeparationBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
