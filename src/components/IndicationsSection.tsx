import type { EditorialMediaCaptions } from '../data/clinicalStudiesData';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import type { MedicalPresentationContent } from '../data/medicalTranslations';
import { BmiEducationalTool } from './BmiEducationalTool';
import { EDITORIAL_MEDIA } from './editorialMedia';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';

interface IndicationsSectionProps {
  medical: MedicalPresentationContent;
  captions: EditorialMediaCaptions;
  bmiCalculator: EditorialEnhancementsContent['bmiCalculator'];
}

export function IndicationsSection({
  medical,
  captions,
  bmiCalculator,
}: IndicationsSectionProps) {
  const { indications } = medical;

  return (
    <section
      id="indicacoes"
      className="scroll-mt-24 w-full bg-[#120D09] text-[#FAF5EB] py-18 sm:py-22 lg:py-26 border-y border-[#C5932C]/40"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 5 cols: Editorial Healthy Habits Photography */}
          <Reveal variant="scale" className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col overflow-hidden rounded-xl border border-[#C5932C]/35 bg-[#19120C]">
              <div className="relative flex-1 min-h-[290px] sm:min-h-[360px] overflow-hidden">
                <img
                  src={EDITORIAL_MEDIA.healthyHabitsEditorial}
                  alt={captions.habitsCaption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#19120C] via-[#19120C]/35 to-transparent"
                />
                <span className="absolute bottom-4 left-5 font-mono-tabular text-[0.74rem] tracking-[0.06em] text-[#EBC877]">
                  {captions.habitsTag}
                </span>
              </div>
              <figcaption className="border-t border-[#C5932C]/25 px-5 py-4 font-editorial italic text-[0.86rem] leading-[1.58] text-[#D7CEBE]">
                {captions.habitsCaption}
              </figcaption>
            </figure>
          </Reveal>

          {/* Right 7 cols: Clinical Indications Architectural Specification */}
          <Reveal delayMs={60} className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#DFB864]">
                {indications.indexLabel}
              </p>
              <h2 className="mt-3 font-display font-medium text-[2.05rem] sm:text-[2.5rem] leading-[1.13] text-[#FAF5EB] text-balance">
                {indications.title}
              </h2>
              <p className="mt-4 font-editorial text-[1.02rem] leading-[1.66] text-[#D7CEBE] max-w-2xl">
                {indications.lead}
              </p>

              {/* Architectural Horizontal Criteria Rows */}
              <StaggerGroup className="mt-8 divide-y divide-[#C5932C]/30 border-y border-[#C5932C]/30">
                {indications.items.map((item) => (
                  <StaggerItem
                    key={item.id}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-mono-tabular text-[1.05rem] font-semibold tracking-[0.04em] text-[#EBC877]">
                        {item.code}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-display font-medium text-[1.24rem] text-[#FAF5EB]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 font-editorial text-[0.95rem] leading-[1.62] text-[#CFC4B2]">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <p className="mt-7 font-editorial italic text-[0.98rem] leading-[1.65] text-[#EBC877]">
              {indications.lifestyleNotice}
            </p>
          </Reveal>
        </div>

        {/* Educational BMI Reference Simulator */}
        <Reveal delayMs={90}>
          <BmiEducationalTool bmiCalculator={bmiCalculator} />
        </Reveal>
      </div>
    </section>
  );
}
