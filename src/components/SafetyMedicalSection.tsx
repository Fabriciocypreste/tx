import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import type { EditorialMediaCaptions } from '../data/clinicalStudiesData';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import type { MedicalPresentationContent } from '../data/medicalTranslations';
import { EDITORIAL_MEDIA } from './editorialMedia';
import { MedicalCareJourney } from './MedicalCareJourney';
import { Reveal } from './Reveal';

interface SafetyMedicalSectionProps {
  medical: MedicalPresentationContent;
  captions: EditorialMediaCaptions;
  careTimeline: EditorialEnhancementsContent['careTimeline'];
  consultationGuide: EditorialEnhancementsContent['consultationGuide'];
  glossaryButtonLabel: string;
  onOpenGlossary: (termId?: string) => void;
}

export function SafetyMedicalSection({
  medical,
  captions,
  careTimeline,
  consultationGuide,
  glossaryButtonLabel,
  onOpenGlossary,
}: SafetyMedicalSectionProps) {
  const { safety } = medical;
  const { medicalSupervision } = safety;

  return (
    <section
      id="seguranca"
      className="scroll-mt-24 w-full bg-[#F7F1E7] py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16 lg:space-y-20">
        {/* Section Heading */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#8C5E14]">
              {safety.indexLabel}
            </p>
            <h2 className="mt-3 font-display font-medium text-[2.05rem] sm:text-[2.5rem] leading-[1.14] text-[#1C1611] text-balance">
              {safety.title}
            </h2>
            <p className="mt-4 font-editorial text-[1.03rem] leading-[1.66] text-[#4E4337]">
              {safety.lead}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenGlossary('cmt-nem2')}
            className="inline-flex min-h-[42px] items-center gap-2 self-start lg:self-end rounded-lg border border-[#DFC48C] bg-[#FBF7F0] px-4 py-2 font-editorial text-[0.9rem] font-medium text-[#1C1611] transition-colors hover:border-[#C5932C] hover:bg-[#F3E9D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="h-4 w-4 text-[#8C5E14]" strokeWidth={1.8} aria-hidden="true" />
            <span>{glossaryButtonLabel} · CMT / NEM 2</span>
          </button>
        </Reveal>

        {/* Contraindications & Precautions + Possible Side Effects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 6 cols: Contraindications */}
          <Reveal className="lg:col-span-6 rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-8 shadow-[0_4px_18px_rgba(140,94,20,0.05)]">
            <div className="flex items-start gap-3.5 pb-5 border-b border-[#DFC48C]/70">
              <ShieldAlert
                className="h-6 w-6 text-[#8C5E14] shrink-0 mt-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display font-semibold text-[1.32rem] text-[#1C1611]">
                  {safety.contraindicationsTitle}
                </h3>
                <p className="mt-1.5 font-editorial text-[0.93rem] leading-[1.55] text-[#4E4337]">
                  {safety.contraindicationsIntro}
                </p>
              </div>
            </div>

            <ul className="divide-y divide-[#E7D5AE]/80">
              {safety.contraindications.map((item, idx) => (
                <li key={item.id} className="py-4 first:pt-5 last:pb-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs font-medium text-[#8C5E14]">
                      0{idx + 1}.
                    </span>
                    <h4 className="font-display font-semibold text-[1.03rem] text-[#1C1611]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-1 pl-6 font-editorial text-[0.91rem] leading-[1.56] text-[#4E4337]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 pt-4 border-t border-[#DFC48C]/70 font-editorial italic text-[0.86rem] leading-[1.55] text-[#5C4F41]">
              {safety.contraindicationsFootnote}
            </p>
          </Reveal>

          {/* Right 6 cols: Possible Side Effects + Urgent Medical Care Alert */}
          <Reveal delayMs={60} className="lg:col-span-6 space-y-6">
            <div className="rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-8 shadow-[0_4px_18px_rgba(140,94,20,0.05)]">
              <h3 className="font-display font-semibold text-[1.32rem] text-[#1C1611]">
                {safety.sideEffectsTitle}
              </h3>
              <p className="mt-2 font-editorial text-[0.93rem] leading-[1.55] text-[#4E4337]">
                {safety.sideEffectsIntro}
              </p>

              <div className="mt-5 divide-y divide-[#E7D5AE]/80">
                {safety.sideEffects.map((effect) => (
                  <div key={effect.id} className="py-3.5 first:pt-2 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display font-semibold text-[1.02rem] text-[#1C1611]">
                        {effect.name}
                      </span>
                      <span className="font-editorial text-[0.8rem] text-[#8C5E14]">
                        {effect.category}
                      </span>
                    </div>
                    <p className="mt-1 font-editorial text-[0.9rem] leading-[1.52] text-[#4E4337]">
                      {effect.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Urgent Care Guidance Callout */}
            <div
              role="note"
              className="rounded-xl border border-[#B5543B]/45 bg-[#FDF5F2] p-6"
            >
              <div className="flex items-start gap-3.5">
                <AlertTriangle
                  className="h-5 w-5 text-[#9B3B24] shrink-0 mt-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-display font-semibold text-[1.06rem] text-[#6E2312]">
                    {safety.urgentAlertTitle}
                  </h4>
                  <p className="mt-1.5 font-editorial text-[0.92rem] leading-[1.6] text-[#4F251A]">
                    {safety.urgentAlertBody}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 06. Acompanhamento médico — Documentary Consultation Editorial Monograph */}
        <Reveal variant="scale" className="overflow-hidden rounded-xl border border-[#C5932C]/50 bg-[#140F0B] text-[#FAF5EB] shadow-[0_16px_42px_rgba(17,12,8,0.16)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Documentary Medical Consultation Photo */}
            <figure className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-[#C5932C]/25 bg-[#0E0A07]">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] overflow-hidden">
                <img
                  src={EDITORIAL_MEDIA.medicalConsultationEditorial}
                  alt={captions.consultationCaption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0E0A07] to-transparent"
                />
                <span className="absolute bottom-3.5 left-5 font-mono-tabular text-[0.72rem] tracking-[0.06em] text-[#EBC877]">
                  {captions.consultationTag}
                </span>
              </div>
              <figcaption className="px-5 py-3.5 font-editorial italic text-[0.84rem] leading-[1.55] text-[#CFC4B2]">
                {captions.consultationCaption}
              </figcaption>
            </figure>

            {/* Clinical Supervision Principles */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#DFB864]">
                  <Stethoscope
                    className="h-5 w-5 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em]">
                    {medicalSupervision.indexLabel}
                  </p>
                </div>
                <h3 className="mt-3 font-display font-medium text-[1.75rem] sm:text-[2.1rem] leading-[1.18] text-[#FAF5EB] text-balance">
                  {medicalSupervision.title}
                </h3>
                <p className="mt-4 font-editorial text-[1.01rem] leading-[1.68] text-[#E6DDD0]">
                  {medicalSupervision.body}
                </p>

                <div className="mt-6 space-y-3">
                  {medicalSupervision.pillars.map((pillar) => (
                    <div key={pillar} className="flex items-start gap-3">
                      <CheckCircle2
                        className="h-5 w-5 text-[#DFB864] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <p className="font-editorial text-[0.95rem] leading-[1.52] text-[#F1E8D8]">
                        {pillar}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-7 pt-4 border-t border-[#C5932C]/30 font-editorial italic text-[0.94rem] text-[#EBC877]">
                {medicalSupervision.noSelfMedicationNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Medical Care Timeline & Printable Consultation Checklist */}
        <Reveal className="consultation-journey-wrapper">
          <MedicalCareJourney
            careTimeline={careTimeline}
            consultationGuide={consultationGuide}
          />
        </Reveal>
      </div>
    </section>
  );
}
