import { useState, type FormEvent } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import { calculateBmi } from '../utils/presentationLogic';

interface BmiEducationalToolProps {
  bmiCalculator: EditorialEnhancementsContent['bmiCalculator'];
}

export function BmiEducationalTool({
  bmiCalculator,
}: BmiEducationalToolProps) {
  const [weightInput, setWeightInput] = useState<string>('');
  const [heightInput, setHeightInput] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateBmi>>(null);

  const handleCalculate = (event: FormEvent) => {
    event.preventDefault();
    const parsedWeight = Number(weightInput.replace(',', '.'));
    const parsedHeight = Number(heightInput.replace(',', '.'));
    const computed = calculateBmi(parsedWeight, parsedHeight);

    if (!computed) {
      setResult(null);
      setErrorMessage(bmiCalculator.invalidInputMessage);
      return;
    }

    setErrorMessage(null);
    setResult(computed);
  };

  const handleReset = () => {
    setWeightInput('');
    setHeightInput('');
    setErrorMessage(null);
    setResult(null);
  };

  const activeCategory = result
    ? bmiCalculator.categories[result.category]
    : null;

  // Position on a 15–40 kg/m² educational reference scale
  const markerPercent = result
    ? Math.max(0, Math.min(100, ((result.bmi - 15) / (40 - 15)) * 100))
    : 0;

  return (
    <div className="mt-12 rounded-xl border border-[#C5932C]/35 bg-[#19120C] p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left 5 cols: Educational context + Inputs */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-[#DFB864]">
            <Calculator className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <p className="font-mono-tabular text-[0.76rem] font-medium tracking-[0.04em]">
              {bmiCalculator.kicker}
            </p>
          </div>
          <h3 className="mt-2 font-display text-[1.45rem] font-medium leading-snug text-[#FAF5EB]">
            {bmiCalculator.title}
          </h3>
          <p className="mt-2 font-editorial text-[0.93rem] leading-[1.6] text-[#CFC4B2]">
            {bmiCalculator.description}
          </p>

          <form onSubmit={handleCalculate} noValidate className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="bmi-weight-input"
                  className="block font-editorial text-[0.86rem] font-medium text-[#E6DDD0]"
                >
                  {bmiCalculator.weightLabel}
                </label>
                <input
                  id="bmi-weight-input"
                  type="text"
                  inputMode="decimal"
                  value={weightInput}
                  onChange={(event) => setWeightInput(event.target.value)}
                  placeholder={bmiCalculator.weightPlaceholder}
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#C5932C]/40 bg-[#110C08] px-3.5 py-2 font-mono-tabular text-[0.95rem] text-[#FAF5EB] placeholder:text-[#8E8170] focus:border-[#EBC877] focus:outline-none focus:ring-2 focus:ring-[#DFB864]/35"
                />
              </div>

              <div>
                <label
                  htmlFor="bmi-height-input"
                  className="block font-editorial text-[0.86rem] font-medium text-[#E6DDD0]"
                >
                  {bmiCalculator.heightLabel}
                </label>
                <input
                  id="bmi-height-input"
                  type="text"
                  inputMode="decimal"
                  value={heightInput}
                  onChange={(event) => setHeightInput(event.target.value)}
                  placeholder={bmiCalculator.heightPlaceholder}
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#C5932C]/40 bg-[#110C08] px-3.5 py-2 font-mono-tabular text-[0.95rem] text-[#FAF5EB] placeholder:text-[#8E8170] focus:border-[#EBC877] focus:outline-none focus:ring-2 focus:ring-[#DFB864]/35"
                />
              </div>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="font-editorial text-[0.88rem] text-[#F2A48D]"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="min-h-[42px] rounded-lg bg-[#C5932C] px-5 py-2 font-editorial text-[0.92rem] font-semibold text-[#120D09] transition-colors duration-150 hover:bg-[#DFB864] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {bmiCalculator.calculateLabel}
              </button>

              {(weightInput || heightInput || result || errorMessage) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#C5932C]/35 px-4 py-2 font-editorial text-[0.88rem] text-[#DFB864] transition-colors duration-150 hover:border-[#DFB864] hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span>{bmiCalculator.resetLabel}</span>
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right 7 cols: Educational Readout & Scale */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#C5932C]/30 bg-[#120D09] p-5 sm:p-6 min-h-[250px]">
          {result && activeCategory ? (
            <div className="animate-panel-in">
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#C5932C]/25">
                <div>
                  <p className="font-mono-tabular text-[0.76rem] text-[#DFB864]">
                    {bmiCalculator.resultLabel} · {activeCategory.rangeLabel}
                  </p>
                  <h4 className="mt-1 font-display text-[1.35rem] font-medium text-[#FAF5EB]">
                    {activeCategory.label}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="font-mono-tabular text-[2.1rem] font-semibold leading-none text-[#EBC877]">
                    {result.bmi.toFixed(1).replace('.', ',')}
                  </span>
                  <span className="ml-1.5 font-mono-tabular text-[0.82rem] text-[#CFC4B2]">
                    {bmiCalculator.unitLabel}
                  </span>
                </div>
              </div>

              {/* Clean Reference Scale Bar (15 to 40 kg/m²) with exact proportional ticks */}
              <div className="mt-5">
                <div className="relative h-2.5 w-full rounded-full bg-[#241A12] overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#4A3C2E]"
                    style={{ width: '40%' }}
                  />
                  <div
                    className="absolute inset-y-0 bg-[#7A5E32]"
                    style={{ left: '40%', width: '8%' }}
                  />
                  <div
                    className="absolute inset-y-0 bg-[#B68327]"
                    style={{ left: '48%', width: '12%' }}
                  />
                  <div
                    className="absolute inset-y-0 right-0 bg-[#EBC877]"
                    style={{ left: '60%' }}
                  />
                </div>
                <div className="relative mt-1.5 h-3">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 h-3 w-0.5 -translate-x-1/2 bg-[#FAF5EB] shadow-[0_0_6px_rgba(250,245,235,0.65)]"
                    style={{ left: `${markerPercent}%` }}
                  />
                </div>
                <div className="relative h-4 font-mono-tabular text-[0.72rem] text-[#B7A994]">
                  <span className="absolute -translate-x-1/2" style={{ left: '14%' }}>
                    18,5
                  </span>
                  <span className="absolute -translate-x-1/2" style={{ left: '40%' }}>
                    25
                  </span>
                  <span
                    className="absolute -translate-x-1/2 text-[#DFB864]"
                    style={{ left: '48%' }}
                  >
                    27
                  </span>
                  <span
                    className="absolute -translate-x-1/2 text-[#EBC877] font-semibold"
                    style={{ left: '60%' }}
                  >
                    30
                  </span>
                  <span className="absolute right-0">40</span>
                </div>
              </div>

              <p className="mt-4 font-mono-tabular text-[0.76rem] font-medium text-[#DFB864]">
                {activeCategory.criterionNote}
              </p>
              <p className="mt-1.5 font-editorial text-[0.93rem] leading-[1.6] text-[#DDD3C1]">
                {activeCategory.guidance}
              </p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-center py-4">
              <p className="font-display text-[1.22rem] text-[#FAF5EB]">
                IMC ≥ 27 · IMC ≥ 30 kg/m²
              </p>
              <p className="mt-2 font-editorial text-[0.94rem] leading-[1.62] text-[#CFC4B2] max-w-lg">
                {bmiCalculator.emptyPrompt}
              </p>
            </div>
          )}

          <p className="mt-5 pt-4 border-t border-[#C5932C]/20 font-editorial italic text-[0.83rem] leading-[1.55] text-[#B7A994]">
            {bmiCalculator.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
