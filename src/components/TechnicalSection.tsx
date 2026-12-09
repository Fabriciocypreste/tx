import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import {
  hasValidationErrors,
  validateEvaluationForm,
  type EvaluationDecision,
  type EvaluationFormValues,
  type EvaluationSubmission,
  type EvaluationValidationErrors,
} from '../utils/presentationLogic';

interface TechnicalSectionProps {
  content: SiteContent;
}

const INITIAL_FORM_VALUES: EvaluationFormValues = {
  name: '',
  email: '',
  decision: 'approve',
  notes: '',
};

export function TechnicalSection({ content }: TechnicalSectionProps) {
  const [formValues, setFormValues] = useState<EvaluationFormValues>(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState<EvaluationValidationErrors>({});
  const [submission, setSubmission] = useState<EvaluationSubmission | null>(null);

  const { technicalSection } = content;
  const { evaluation } = technicalSection;

  const decisionOptions: { id: EvaluationDecision; label: string }[] = [
    { id: 'approve', label: evaluation.decisions.approve },
    { id: 'revisions', label: evaluation.decisions.revisions },
    { id: 'meeting', label: evaluation.decisions.meeting },
  ];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEvaluationForm(formValues, content);
    if (hasValidationErrors(validation)) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmission({
      ...formValues,
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      notes: formValues.notes.trim(),
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const handleReset = () => {
    setSubmission(null);
    setFormValues(INITIAL_FORM_VALUES);
    setErrors({});
  };

  return (
    <section
      id="informacoes"
      className="scroll-mt-24 w-full bg-[#F7F1E7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="font-editorial text-[0.88rem] font-medium tracking-[0.04em] text-[#8C5E14]">
            {technicalSection.indexLabel}
          </p>
          <h2 className="mt-2 font-display font-medium text-[2rem] sm:text-[2.45rem] leading-[1.16] text-[#1C1611] text-balance">
            {technicalSection.title}
          </h2>
          <p className="mt-4 font-editorial text-[1.04rem] leading-[1.65] text-[#4E4337]">
            {technicalSection.lead}
          </p>
        </div>

        {/* 2-column grid: Technical Spec Table + Private Client Evaluation Form */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 cols: Technical Specification Ledger */}
          <div className="lg:col-span-7">
            <h3 className="font-display font-semibold text-[1.22rem] text-[#1C1611] mb-4">
              {technicalSection.tableHeading}
            </h3>

            <div className="overflow-x-auto rounded-xl border border-[#DFC48C] bg-[#FBF7F0]">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DFC48C] bg-[#F3E9D6]/75">
                    <th className="px-5 py-3.5 font-editorial text-[0.84rem] font-semibold text-[#6F4C14]">
                      {technicalSection.tableHeaders.parameter}
                    </th>
                    <th className="px-5 py-3.5 font-editorial text-[0.84rem] font-semibold text-[#6F4C14]">
                      {technicalSection.tableHeaders.specification}
                    </th>
                    <th className="hidden sm:table-cell px-5 py-3.5 font-editorial text-[0.84rem] font-semibold text-[#6F4C14]">
                      {technicalSection.tableHeaders.application}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7D5AE]/80">
                  {technicalSection.specs.map((row) => (
                    <tr
                      key={row.label}
                      className="transition-colors hover:bg-[#F6EDE0]/60"
                    >
                      <td className="px-5 py-4 font-editorial text-[0.94rem] font-medium text-[#1C1611]">
                        {row.label}
                      </td>
                      <td className="px-5 py-4 font-mono-tabular text-[0.86rem] text-[#2B2219]">
                        {row.value}
                      </td>
                      <td className="hidden sm:table-cell px-5 py-4 font-editorial text-[0.9rem] text-[#55493C]">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right 5 cols: Private Client Evaluation Form */}
          <div className="lg:col-span-5 rounded-xl border border-[#DFC48C] bg-[#FBF7F0] p-6 sm:p-8 shadow-[0_4px_18px_rgba(140,94,20,0.06)]">
            <h3 className="font-display font-semibold text-[1.28rem] text-[#1C1611]">
              {evaluation.heading}
            </h3>
            <p className="mt-2 font-editorial text-[0.93rem] leading-[1.55] text-[#4E4337]">
              {evaluation.description}
            </p>

            {submission ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 space-y-5"
              >
                <div className="flex items-start gap-3 rounded-lg border border-[#C5932C]/60 bg-[#F5EAD3]/75 p-4">
                  <CheckCircle2
                    className="h-5 w-5 text-[#8C5E14] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display font-semibold text-[1.05rem] text-[#1C1611]">
                      {evaluation.successTitle}
                    </p>
                    <p className="mt-1 font-editorial text-[0.9rem] text-[#4E4337]">
                      {evaluation.successBody}
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#E7D5AE] text-[0.92rem]">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6B5D4D]">{evaluation.summaryLabels.reviewer}</dt>
                    <dd className="font-medium text-[#1C1611] text-right">
                      {submission.name} · {submission.email}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#6B5D4D]">{evaluation.summaryLabels.decision}</dt>
                    <dd className="font-medium text-[#8C5E14] text-right">
                      {evaluation.decisions[submission.decision]}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-[#6B5D4D] mb-1">{evaluation.summaryLabels.notes}</dt>
                    <dd className="text-[#2D241B] leading-relaxed">{submission.notes}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full min-h-[44px] rounded-lg border border-[#C5932C] bg-transparent px-4 py-2.5 font-editorial text-[0.94rem] font-medium text-[#7A5010] transition-colors hover:bg-[#F3E5C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
                >
                  {evaluation.resetButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="tz15-eval-name"
                    className="block font-editorial text-[0.88rem] font-medium text-[#2A2118] mb-1.5"
                  >
                    {evaluation.nameLabel}
                  </label>
                  <input
                    id="tz15-eval-name"
                    type="text"
                    value={formValues.name}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={evaluation.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-lg border bg-[#FFFDF9] px-3.5 py-2.5 font-editorial text-[0.95rem] text-[#1C1611] placeholder:text-[#968775] focus:outline-none focus:ring-2 focus:ring-[#B68327] ${
                      errors.name ? 'border-[#A63A2B]' : 'border-[#D9BE87]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 font-editorial text-[0.82rem] text-[#A63A2B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="tz15-eval-email"
                    className="block font-editorial text-[0.88rem] font-medium text-[#2A2118] mb-1.5"
                  >
                    {evaluation.emailLabel}
                  </label>
                  <input
                    id="tz15-eval-email"
                    type="email"
                    value={formValues.email}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={evaluation.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-lg border bg-[#FFFDF9] px-3.5 py-2.5 font-editorial text-[0.95rem] text-[#1C1611] placeholder:text-[#968775] focus:outline-none focus:ring-2 focus:ring-[#B68327] ${
                      errors.email ? 'border-[#A63A2B]' : 'border-[#D9BE87]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 font-editorial text-[0.82rem] text-[#A63A2B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="block font-editorial text-[0.88rem] font-medium text-[#2A2118] mb-2">
                    {evaluation.decisionLabel}
                  </legend>
                  <div className="grid grid-cols-1 gap-2">
                    {decisionOptions.map((opt) => {
                      const checked = formValues.decision === opt.id;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 font-editorial text-[0.92rem] cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#B68327] bg-[#F3E2BE]/70 font-medium text-[#1C1611]'
                              : 'border-[#DFC48C]/80 bg-[#FFFDF9] text-[#3F352B] hover:border-[#C5932C]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="decision"
                            value={opt.id}
                            checked={checked}
                            onChange={() =>
                              setFormValues((prev) => ({ ...prev, decision: opt.id }))
                            }
                            className="h-4 w-4 accent-[#9A6A19]"
                          />
                          <span>{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="tz15-eval-notes"
                    className="block font-editorial text-[0.88rem] font-medium text-[#2A2118] mb-1.5"
                  >
                    {evaluation.notesLabel}
                  </label>
                  <textarea
                    id="tz15-eval-notes"
                    rows={3}
                    value={formValues.notes}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, notes: e.target.value }));
                      if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                    }}
                    placeholder={evaluation.notesPlaceholder}
                    aria-invalid={Boolean(errors.notes)}
                    className={`w-full rounded-lg border bg-[#FFFDF9] px-3.5 py-2.5 font-editorial text-[0.94rem] text-[#1C1611] placeholder:text-[#968775] focus:outline-none focus:ring-2 focus:ring-[#B68327] resize-y ${
                      errors.notes ? 'border-[#A63A2B]' : 'border-[#D9BE87]'
                    }`}
                  />
                  {errors.notes && (
                    <p role="alert" className="mt-1.5 font-editorial text-[0.82rem] text-[#A63A2B]">
                      {errors.notes}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-lg bg-[#1A140E] px-5 py-3 font-editorial text-[0.95rem] font-medium text-[#FAF5EB] transition-colors duration-150 hover:bg-[#8C5E14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7F0] cursor-pointer"
                >
                  {evaluation.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
