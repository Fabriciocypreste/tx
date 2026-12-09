import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  type LanguageCode,
  type PackagingViewId,
  type SiteContent,
} from '../data/translations';

export type EvaluationDecision = 'approve' | 'revisions' | 'meeting';

export interface EvaluationFormValues {
  name: string;
  email: string;
  decision: EvaluationDecision;
  notes: string;
}

export interface EvaluationValidationErrors {
  name?: string;
  email?: string;
  notes?: string;
}

export interface EvaluationSubmission extends EvaluationFormValues {
  submittedAt: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = 'pt';

export function isValidLanguageCode(value: unknown): value is LanguageCode {
  return value === 'pt' || value === 'es' || value === 'de';
}

export function resolveLanguageCode(preferred?: string | null): LanguageCode {
  if (!preferred) return DEFAULT_LANGUAGE;
  const normalized = preferred.trim().toLowerCase().slice(0, 2);
  return isValidLanguageCode(normalized) ? normalized : DEFAULT_LANGUAGE;
}

export function getLanguageOption(code: LanguageCode) {
  return LANGUAGE_OPTIONS.find((item) => item.code === code) ?? LANGUAGE_OPTIONS[0];
}

export function getSiteContent(code: LanguageCode): SiteContent {
  return TRANSLATIONS[code] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}

export function getPackagingViewsOrder(): PackagingViewId[] {
  return ['pair', 'vial', 'carton'];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEvaluationForm(
  values: EvaluationFormValues,
  content: SiteContent
): EvaluationValidationErrors {
  const errors: EvaluationValidationErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedNotes = values.notes.trim();

  if (trimmedName.length < 2) {
    errors.name = content.technicalSection.evaluation.errors.nameRequired;
  }

  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = content.technicalSection.evaluation.errors.emailInvalid;
  }

  if (trimmedNotes.length < 10) {
    errors.notes = content.technicalSection.evaluation.errors.notesRequired;
  }

  return errors;
}

export function hasValidationErrors(errors: EvaluationValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
