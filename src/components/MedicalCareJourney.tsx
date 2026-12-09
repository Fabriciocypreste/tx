import { useState } from 'react';
import {
  Check,
  ClipboardCheck,
  Copy,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import { formatConsultationChecklistText } from '../utils/presentationLogic';

interface MedicalCareJourneyProps {
  careTimeline: EditorialEnhancementsContent['careTimeline'];
  consultationGuide: EditorialEnhancementsContent['consultationGuide'];
}

export function MedicalCareJourney({
  careTimeline,
  consultationGuide,
}: MedicalCareJourneyProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<boolean>(false);

  const activeStep = careTimeline.steps[activeStepIndex] ?? careTimeline.steps[0];
  const selectedCount = Object.values(checkedIds).filter(Boolean).length;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setCopied(false);
  };

  const handleCopyChecklist = async () => {
    const formatted = formatConsultationChecklistText(
      `${consultationGuide.title}\n${consultationGuide.printHeaderNote}`,
      consultationGuide.items.map((item) => ({
        topic: item.topic,
        detail: item.detail,
        checked: Boolean(checkedIds[item.id]),
      })),
      consultationGuide.printFooterNote
    );

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formatted);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-12 lg:space-y-14">
      {/* Interactive 4-Step Medical Care Timeline */}
      <div className="rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-8 shadow-[0_4px_18px_rgba(140,94,20,0.05)]">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-[0.78rem] font-medium tracking-[0.04em] text-[#8C5E14]">
            {careTimeline.kicker}
          </p>
          <h3 className="mt-2 font-display text-[1.6rem] sm:text-[1.95rem] font-medium leading-[1.18] text-[#1C1611] text-balance">
            {careTimeline.title}
          </h3>
          <p className="mt-2.5 font-editorial text-[0.97rem] leading-[1.62] text-[#4E4337]">
            {careTimeline.lead}
          </p>
        </div>

        {/* 4-Phase Horizontal Stepper Rail */}
        <div
          role="tablist"
          aria-label={careTimeline.title}
          className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {careTimeline.steps.map((step, index) => {
            const isSelected = index === activeStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStepIndex(index)}
                className={`rounded-xl border px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                  isSelected
                    ? 'border-[#140F0B] bg-[#140F0B] text-[#FAF5EB]'
                    : 'border-[#E4D1AA] bg-white text-[#1C1611] hover:border-[#C5932C]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono-tabular text-[0.78rem] font-semibold ${
                      isSelected ? 'text-[#EBC877]' : 'text-[#8C5E14]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <span
                    className={`font-editorial text-[0.8rem] ${
                      isSelected ? 'text-[#CFC4B2]' : 'text-[#6A5C4C]'
                    }`}
                  >
                    {step.phase}
                  </span>
                </div>
                <p
                  className={`mt-2 font-display text-[1.03rem] font-semibold leading-snug ${
                    isSelected ? 'text-[#FAF5EB]' : 'text-[#1C1611]'
                  }`}
                >
                  {step.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Step Expanded Clinical Detail */}
        {activeStep && (
          <div
            key={activeStep.id}
            role="tabpanel"
            aria-label={activeStep.title}
            className="mt-6 pt-6 border-t border-[#DFC48C]/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-panel-in"
          >
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-[0.76rem] text-[#8C5E14]">
                {activeStep.stepNumber} / 04 · {activeStep.phase}
              </p>
              <h4 className="mt-1.5 font-display text-[1.32rem] font-semibold text-[#1C1611]">
                {activeStep.title}
              </h4>
              <p className="mt-2 font-editorial text-[0.95rem] leading-[1.64] text-[#4E4337]">
                {activeStep.summary}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="border-t border-[#DFC48C] pt-3.5">
                <p className="font-mono-tabular text-[0.75rem] font-medium text-[#8C5E14]">
                  {careTimeline.medicalFocusLabel}
                </p>
                <p className="mt-2 font-editorial text-[0.92rem] leading-[1.6] text-[#352C23]">
                  {activeStep.medicalFocus}
                </p>
              </div>
              <div className="border-t border-[#DFC48C] pt-3.5">
                <p className="font-mono-tabular text-[0.75rem] font-medium text-[#8C5E14]">
                  {careTimeline.patientFocusLabel}
                </p>
                <p className="mt-2 font-editorial text-[0.92rem] leading-[1.6] text-[#352C23]">
                  {activeStep.patientFocus}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Printable Consultation Guide & Checklist */}
      <div
        id="consultation-guide-printable"
        className="printable-consultation-guide rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-8 shadow-[0_4px_18px_rgba(140,94,20,0.05)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#DFC48C]/80">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-[#8C5E14]">
              <ClipboardCheck
                className="h-4 w-4 shrink-0 print:hidden"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <p className="font-mono-tabular text-[0.78rem] font-medium tracking-[0.04em]">
                {consultationGuide.kicker}
              </p>
            </div>
            <h3 className="mt-2 font-display text-[1.55rem] sm:text-[1.85rem] font-medium leading-[1.18] text-[#1C1611]">
              {consultationGuide.title}
            </h3>
            <p className="mt-2 font-editorial text-[0.95rem] leading-[1.6] text-[#4E4337]">
              {consultationGuide.lead}
            </p>
          </div>

          <div className="flex w-full lg:w-auto flex-col items-start lg:items-end gap-2.5 lg:shrink-0 print:hidden">
            <span className="font-mono-tabular text-[0.78rem] text-[#6B5D4D]">
              {selectedCount} / {consultationGuide.items.length}{' '}
              {consultationGuide.selectedCountLabel}
            </span>

            <div className="flex flex-wrap items-center gap-2.5">
              {selectedCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCheckedIds({});
                    setCopied(false);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DFC48C] bg-white px-3.5 py-2 font-editorial text-[0.86rem] text-[#4E4337] transition-colors hover:border-[#8C5E14] hover:text-[#1C1611] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span>{consultationGuide.resetSelectionLabel}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyChecklist}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#C5932C] bg-white px-4 py-2 font-editorial text-[0.88rem] font-medium text-[#1C1611] transition-colors hover:bg-[#F3E9D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#8C5E14]" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-[#8C5E14]" strokeWidth={1.8} aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? consultationGuide.copiedLabel
                    : consultationGuide.copyButtonLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#140F0B] px-4 py-2 font-editorial text-[0.88rem] font-medium text-[#EBC877] transition-colors hover:bg-[#261D15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>{consultationGuide.printButtonLabel}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {consultationGuide.items.map((item) => {
            const isChecked = Boolean(checkedIds[item.id]);
            const inputId = `consultation-check-${item.id}`;
            return (
              <label
                key={item.id}
                htmlFor={inputId}
                className={`flex items-start gap-3.5 rounded-lg border p-4 transition-colors duration-150 cursor-pointer ${
                  isChecked
                    ? 'border-[#C5932C] bg-[#F3E9D6]/65'
                    : 'border-[#E6D6B5] bg-white hover:border-[#C5932C]/70'
                }`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-[#C5932C] accent-[#8C5E14] focus:ring-[#B68327] cursor-pointer"
                />
                <span>
                  <span className="block font-display text-[1rem] font-semibold leading-snug text-[#1C1611]">
                    {item.topic}
                  </span>
                  <span className="mt-1 block font-editorial text-[0.88rem] leading-[1.54] text-[#4E4337]">
                    {item.detail}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <p className="mt-5 pt-4 border-t border-[#E6D6B5] font-editorial italic text-[0.84rem] text-[#5C4F41]">
          {consultationGuide.printFooterNote}
        </p>
      </div>
    </div>
  );
}
