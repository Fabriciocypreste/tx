import {
  APPLICATION_TUTORIALS_TRANSLATIONS,
  type ApplicationTutorialsContent,
  type RotationZoneId,
} from '../data/applicationTutorialsData';
import {
  CLINICAL_STUDIES_TRANSLATIONS,
  type ClinicalStudiesSectionContent,
} from '../data/clinicalStudiesData';
import {
  MEDICAL_TRANSLATIONS,
  type MedicalPresentationContent,
} from '../data/medicalTranslations';
import {
  EDITORIAL_ENHANCEMENTS,
  type BmiCategory,
  type EditorialEnhancementsContent,
  type GlossaryTerm,
} from '../data/editorialEnhancements';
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

export function getMedicalContent(code: LanguageCode): MedicalPresentationContent {
  return MEDICAL_TRANSLATIONS[code] ?? MEDICAL_TRANSLATIONS[DEFAULT_LANGUAGE];
}

export function getClinicalStudiesContent(
  code: LanguageCode
): ClinicalStudiesSectionContent {
  return (
    CLINICAL_STUDIES_TRANSLATIONS[code] ??
    CLINICAL_STUDIES_TRANSLATIONS[DEFAULT_LANGUAGE]
  );
}

export function getEditorialEnhancements(
  code: LanguageCode
): EditorialEnhancementsContent {
  return EDITORIAL_ENHANCEMENTS[code] ?? EDITORIAL_ENHANCEMENTS[DEFAULT_LANGUAGE];
}

export function getApplicationTutorialsContent(
  code: LanguageCode
): ApplicationTutorialsContent {
  return (
    APPLICATION_TUTORIALS_TRANSLATIONS[code] ??
    APPLICATION_TUTORIALS_TRANSLATIONS[DEFAULT_LANGUAGE]
  );
}

export function buildQrDeepLinkUrl(origin: string, language: LanguageCode): string {
  const safeOrigin = origin.trim().replace(/\/+$/, '') || 'https://tz15-editorial.example';
  return `${safeOrigin}/?acesso=pos-prescricao&lang=${language}#guia-aplicacao`;
}

export function computeTutorialProgressPercent(
  stepIndex: number,
  totalSteps: number
): number {
  if (totalSteps <= 0 || !Number.isFinite(stepIndex)) return 0;
  const clamped = Math.max(0, Math.min(totalSteps - 1, Math.floor(stepIndex)));
  return Math.round(((clamped + 1) / totalSteps) * 100);
}

const ROTATION_ORDER: readonly RotationZoneId[] = ['abdomen', 'thigh', 'upper-arm'];

export function getNextRotationZone(current: RotationZoneId): RotationZoneId {
  const index = ROTATION_ORDER.indexOf(current);
  if (index === -1) return ROTATION_ORDER[0];
  return ROTATION_ORDER[(index + 1) % ROTATION_ORDER.length];
}

export function classifyBmi(bmi: number): BmiCategory {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 27) return 'overweight_low';
  if (bmi < 30) return 'overweight_clinical';
  return 'obesity';
}

export function calculateBmi(
  weightKg: number,
  heightCm: number
): { bmi: number; category: BmiCategory } | null {
  if (
    !Number.isFinite(weightKg) ||
    !Number.isFinite(heightCm) ||
    weightKg < 30 ||
    weightKg > 300 ||
    heightCm < 120 ||
    heightCm > 230
  ) {
    return null;
  }
  const heightMeters = heightCm / 100;
  const raw = weightKg / (heightMeters * heightMeters);
  const bmi = Math.round(raw * 10) / 10;
  return {
    bmi,
    category: classifyBmi(bmi),
  };
}

export function filterGlossaryTerms(
  terms: GlossaryTerm[],
  query: string
): GlossaryTerm[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return terms;
  return terms.filter((item) => {
    const haystack =
      `${item.term} ${item.fullName} ${item.category} ${item.definition}`.toLowerCase();
    return haystack.includes(normalized);
  });
}

export function formatConsultationChecklistText(
  title: string,
  items: { topic: string; detail: string; checked: boolean }[],
  footerNote: string
): string {
  const selected = items.filter((item) => item.checked);
  const targetItems = selected.length > 0 ? selected : items;
  const lines = [
    title,
    '',
    ...targetItems.map(
      (item, index) => `${index + 1}. [ ] ${item.topic}\n    ${item.detail}`
    ),
    '',
    footerNote,
  ];
  return lines.join('\n');
}

export function clampZoomLevel(zoom: number): number {
  if (!Number.isFinite(zoom)) return 1;
  return Math.max(1, Math.min(2.25, Math.round(zoom * 100) / 100));
}

export function computeChartBarPercent(value: number, maxMagnitude: number): number {
  if (maxMagnitude <= 0 || !Number.isFinite(value)) return 0;
  const ratio = (Math.abs(value) / maxMagnitude) * 100;
  return Math.max(0, Math.min(100, Math.round(ratio * 10) / 10));
}

export function computeScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const scrollable = scrollHeight - viewportHeight;
  if (scrollable <= 0) return 0;
  const pct = (scrollTop / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(pct * 10) / 10));
}

export function toggleFaqItem(currentOpenId: string | null, clickedId: string): string | null {
  return currentOpenId === clickedId ? null : clickedId;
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
