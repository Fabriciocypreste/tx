import { useState } from 'react';
import {
  Activity,
  HeartPulse,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  FileText,
} from 'lucide-react';
import { motion } from 'motion/react';
import type {
  ClinicalStudiesSectionContent,
  ClinicalStudyId,
} from '../data/clinicalStudiesData';
import type { MedicalPresentationContent } from '../data/medicalTranslations';
import { computeChartBarPercent } from '../utils/presentationLogic';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';

interface ClinicalStudiesSectionProps {
  clinical: ClinicalStudiesSectionContent;
  medical: MedicalPresentationContent;
}

const BENEFIT_ICONS = [
  TrendingDown,
  Sparkles,
  Scale,
  Activity,
  ShieldCheck,
  HeartPulse,
];

export function ClinicalStudiesSection({
  clinical,
  medical,
}: ClinicalStudiesSectionProps) {
  const [activeStudyId, setActiveStudyId] = useState<ClinicalStudyId>('surmount1');
  const [selectedPointId, setSelectedPointId] = useState<string>('tz-15');

  const study = clinical.studies[activeStudyId];
  const activePoint =
    study.dataPoints.find((point) => point.id === selectedPointId) ??
    study.dataPoints[study.dataPoints.length - 1];

  const handleSelectStudy = (id: ClinicalStudyId) => {
    setActiveStudyId(id);
    const nextStudy = clinical.studies[id];
    setSelectedPointId(
      nextStudy.dataPoints[nextStudy.dataPoints.length - 1]?.id ?? 'tz-15'
    );
  };

  const { benefits } = medical;

  return (
    <section
      id="estudos"
      className="scroll-mt-24 w-full bg-[#FBF7F0] py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-16 lg:space-y-20">
        {/* Header + Study Switcher */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFC48C]/85">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#8C5E14]">
              {clinical.indexLabel}
            </p>
            <h2 className="mt-3 font-display font-medium text-[2.05rem] sm:text-[2.55rem] leading-[1.13] text-[#1C1611] text-balance">
              {clinical.title}
            </h2>
            <p className="mt-3.5 font-editorial text-[1.03rem] leading-[1.66] text-[#4E4337]">
              {clinical.lead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={clinical.title}
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DFC48C] bg-[#F4EDE0] p-1.5 self-start lg:self-end"
          >
            {(['surmount1', 'surpass2'] as const).map((studyId) => {
              const item = clinical.studies[studyId];
              const isSelected = activeStudyId === studyId;
              return (
                <button
                  key={studyId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectStudy(studyId)}
                  className={`rounded-lg px-4 py-2.5 font-editorial text-[0.9rem] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#140F0B] text-[#EBC877] shadow-sm'
                      : 'text-[#3F352B] hover:text-[#1C1611] hover:bg-[#EAE0CD]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mandatory Institutional Attribution Notice */}
        <Reveal delayMs={60}>
          <div
            role="note"
            className="rounded-xl border border-[#C5932C]/65 bg-[#F4EAD6]/70 px-6 py-5"
          >
          <div className="flex items-start gap-3.5">
            <FileText
              className="h-5 w-5 text-[#8C5E14] shrink-0 mt-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display font-semibold text-[1.02rem] text-[#1C1611]">
                {clinical.attributionBannerTitle}
              </h3>
              <p className="mt-1 font-editorial text-[0.92rem] leading-[1.6] text-[#3A2E22]">
                {clinical.attributionBannerBody}
              </p>
            </div>
          </div>
          </div>
        </Reveal>

        {/* Interactive Published Trial Chart + Scientific Context Inspector */}
        <div
          key={study.id}
          role="tabpanel"
          aria-label={study.programName}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch animate-panel-in"
        >
          {/* Left 7 cols: Precision Scientific Bar Visualization */}
          <div className="lg:col-span-7 rounded-xl border border-[#DFC48C] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[0.8rem] font-mono-tabular text-[#8C5E14]">
                <span className="font-semibold">{study.programName}</span>
                <span aria-hidden="true">·</span>
                <span>{study.durationLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{study.sampleSize}</span>
              </div>

              <h3 className="mt-2.5 font-display font-semibold text-[1.35rem] sm:text-[1.5rem] leading-snug text-[#1C1611]">
                {study.endpointTitle}
              </h3>
              <p className="mt-1.5 font-editorial text-[0.9rem] leading-[1.55] text-[#5C4F41]">
                {study.endpointSubtitle}
              </p>
            </div>

            {/* Interactive Precision Horizontal Scientific Bars with Reference Scale */}
            <div className="mt-7 space-y-4">
              {/* Top Scale Axis aligned precisely to bar track width */}
              <div className="hidden sm:grid grid-cols-12 items-center px-3.5 text-[0.72rem] font-mono-tabular text-[#7A6B5A] pb-1.5 border-b border-[#E8D9BA]">
                <div className="col-span-4" />
                <div className="col-span-8 flex items-center gap-3">
                  <div className="flex-1 flex items-center justify-between">
                    {study.axisTicks.map((tick) => (
                      <span key={tick}>{tick}</span>
                    ))}
                  </div>
                  <span aria-hidden="true" className="min-w-[78px]" />
                </div>
              </div>

              {study.dataPoints.map((point) => {
                const widthPct = computeChartBarPercent(
                  point.value,
                  study.maxMagnitude
                );
                const isSelected = activePoint.id === point.id;
                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => setSelectedPointId(point.id)}
                    aria-pressed={isSelected}
                    className={`w-full rounded-lg border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                      isSelected
                        ? 'border-[#C5932C] bg-[#FBF7F0]'
                        : 'border-[#EDE2CB] bg-[#FDFBF7] hover:border-[#DFC48C]'
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <div className="sm:col-span-4">
                        <p className="font-display font-semibold text-[0.98rem] text-[#1C1611]">
                          {point.label}
                        </p>
                        <p className="font-editorial text-[0.78rem] text-[#6B5D4D]">
                          {point.doseNote}
                        </p>
                      </div>

                      <div className="sm:col-span-8">
                        <div className="flex items-center gap-3">
                          <div className="relative h-7 flex-1 rounded-md bg-[#F2E9D8] overflow-hidden">
                            {/* Subtle vertical grid lines */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 grid grid-cols-5"
                            >
                              {[0, 1, 2, 3, 4].map((gridIdx) => (
                                <span
                                  key={gridIdx}
                                  className="border-r border-[#DFC48C]/45 last:border-r-0"
                                />
                              ))}
                            </div>
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{
                                duration: 0.75,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className={`relative h-full origin-left rounded-md transition-colors duration-300 ${
                                point.isComparator
                                  ? 'bg-[#6F6254]'
                                  : isSelected
                                  ? 'bg-gradient-to-r from-[#8C5E14] via-[#C5932C] to-[#DFB864]'
                                  : 'bg-[#1D1610]'
                              }`}
                              style={{ width: `${Math.max(widthPct, 8)}%` }}
                            />
                          </div>
                          <span className="font-mono-tabular text-[0.92rem] font-semibold text-[#1C1611] min-w-[78px] text-right">
                            {point.displayValue}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-[#EAE0CD] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.8rem] text-[#6B5D4D]">
              <span className="font-editorial italic">{clinical.chartHint}</span>
              <span className="font-mono-tabular whitespace-nowrap">
                {study.journalCitation}
              </span>
            </div>
          </div>

          {/* Right 5 cols: Editorial Data Readout + Methodology Context */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex-1 flex flex-col justify-between rounded-xl border border-[#C5932C]/55 bg-[#140F0B] p-6 sm:p-8 text-[#FAF5EB]">
              <div>
                <p className="font-mono-tabular text-[0.78rem] tracking-[0.04em] text-[#DFB864]">
                  {clinical.selectedBarLabel}
                </p>

                <div className="mt-4 flex items-baseline justify-between gap-4 pb-5 border-b border-[#C5932C]/25">
                  <div>
                    <h4 className="font-display font-medium text-[1.45rem] text-[#FAF5EB]">
                      {activePoint.label}
                    </h4>
                    <p className="mt-0.5 font-editorial text-[0.86rem] text-[#CFC4B2]">
                      {activePoint.doseNote}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono-tabular text-[2rem] font-semibold leading-none text-[#EBC877]">
                      {activePoint.displayValue}
                    </p>
                    <p className="mt-1 font-mono-tabular text-[0.72rem] text-[#BFA988]">
                      {activePoint.unit}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-editorial text-[0.98rem] leading-[1.68] text-[#E6DDD0]">
                  {activePoint.detail}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#C5932C]/20 font-editorial text-[0.9rem] leading-[1.62] text-[#BFB3A0]">
                {study.summary}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFC48C] bg-[#F7F1E7] p-6">
              <p className="font-mono-tabular text-[0.78rem] font-semibold tracking-[0.04em] text-[#8C5E14]">
                {clinical.methodologyHeading}
              </p>
              <p className="mt-2 font-editorial text-[0.92rem] leading-[1.62] text-[#3F352B]">
                {study.methodologyNote}
              </p>
            </div>
          </div>
        </div>

        {/* Clinical Benefits Editorial Matrix (Claim-to-Proof Adjacency) */}
        <Reveal className="pt-14 border-t border-[#DFC48C]/85">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#8C5E14]">
              {benefits.indexLabel}
            </p>
            <h3 className="mt-2.5 font-display font-medium text-[1.85rem] sm:text-[2.2rem] leading-[1.18] text-[#1C1611] text-balance">
              {benefits.title}
            </h3>
            <p className="mt-3 font-editorial text-[0.98rem] leading-[1.64] text-[#4E4337]">
              {benefits.lead}
            </p>
          </div>

          <StaggerGroup className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
            {benefits.items.map((item, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <StaggerItem
                  key={item.id}
                  className="border-t border-[#DFC48C] pt-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#8C5E14]">
                        0{idx + 1}.
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#B07B1E]"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-3 font-display font-semibold text-[1.1rem] leading-snug text-[#1C1611]">
                      {item.title}
                    </h4>
                    <p className="mt-2 font-editorial text-[0.92rem] leading-[1.58] text-[#4E4337]">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#DFC48C] bg-[#F3E9D6]/65 px-6 py-4">
            <p className="font-display font-semibold text-[0.98rem] text-[#1C1611] whitespace-nowrap">
              {benefits.variabilityNoticeTitle}
            </p>
            <p className="font-editorial text-[0.92rem] text-[#3F352B]">
              {benefits.variabilityNoticeBody}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
