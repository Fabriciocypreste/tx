import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  computeChartBarPercent,
  computeScrollProgress,
  getClinicalStudiesContent,
  getLanguageOption,
  getMedicalContent,
  getPackagingViewsOrder,
  getSiteContent,
  hasValidationErrors,
  isValidLanguageCode,
  resolveLanguageCode,
  toggleFaqItem,
  validateEvaluationForm,
} from './presentationLogic';

test('language resolution validates supported locales and falls back to Portuguese', () => {
  assert.equal(DEFAULT_LANGUAGE, 'pt');
  assert.equal(isValidLanguageCode('pt'), true);
  assert.equal(isValidLanguageCode('es'), true);
  assert.equal(isValidLanguageCode('de'), true);
  assert.equal(isValidLanguageCode('fr'), false);
  assert.equal(resolveLanguageCode('es-MX'), 'es');
  assert.equal(resolveLanguageCode('DE'), 'de');
  assert.equal(resolveLanguageCode('en-US'), 'pt');
  assert.equal(resolveLanguageCode(undefined), 'pt');
  assert.equal(getLanguageOption('de').label, 'Deutsch');
});

test('all three languages supply complete 7-item nav, brand, clinical studies, medical, safety, mechanism, and FAQ content', () => {
  for (const code of ['pt', 'es', 'de'] as const) {
    const content = getSiteContent(code);
    const medical = getMedicalContent(code);
    const clinical = getClinicalStudiesContent(code);

    assert.ok(content.hero.motto.length > 0);
    assert.ok(content.nav.home.length > 0);
    assert.ok(content.nav.tirzepatide.length > 0);
    assert.ok(content.nav.mechanism.length > 0);
    assert.ok(content.nav.clinicalStudies.length > 0);
    assert.ok(content.nav.indications.length > 0);
    assert.ok(content.nav.safety.length > 0);
    assert.ok(content.nav.faq.length > 0);
    assert.equal(content.identitySection.swatches.length, 4);
    assert.equal(content.technicalSection.specs.length, 6);

    for (const viewId of getPackagingViewsOrder()) {
      const view = content.packagingSection.views[viewId];
      assert.ok(view.imageSrc.startsWith('/assets/aistudio/'));
      assert.equal(view.points.length, 3);
    }

    assert.equal(medical.benefits.items.length, 6);
    assert.equal(medical.indications.items.length, 3);
    assert.equal(medical.mechanism.steps.length, 5);
    assert.equal(medical.safety.contraindications.length, 6);
    assert.equal(medical.safety.sideEffects.length, 6);
    assert.equal(medical.faq.items.length, 7);
    assert.equal(medical.references.items.length, 3);
    assert.ok(medical.references.items.some((r) => r.organization === 'Anvisa'));
    assert.ok(medical.references.items.some((r) => r.organization === 'EMA'));

    assert.equal(clinical.studies.surmount1.dataPoints.length, 4);
    assert.equal(clinical.studies.surpass2.dataPoints.length, 4);
    assert.ok(clinical.captions.editorialMotto.length > 0);
  }
});

test('clinical chart scaling and scroll progress calculations stay accurately bounded', () => {
  assert.equal(computeChartBarPercent(-20.9, 25), 83.6);
  assert.equal(computeChartBarPercent(-2.3, 2.5), 92);
  assert.equal(computeChartBarPercent(-40, 25), 100);
  assert.equal(computeChartBarPercent(0, 25), 0);
  assert.equal(computeChartBarPercent(-10, 0), 0);

  assert.equal(computeScrollProgress(0, 4000, 900), 0);
  assert.equal(computeScrollProgress(1550, 4000, 900), 50);
  assert.equal(computeScrollProgress(5000, 4000, 900), 100);
  assert.equal(computeScrollProgress(100, 800, 900), 0);
});

test('FAQ accordion toggle opens a closed item and collapses an already open item', () => {
  assert.equal(toggleFaqItem(null, 'what-is'), 'what-is');
  assert.equal(toggleFaqItem('what-is', 'what-is'), null);
  assert.equal(toggleFaqItem('what-is', 'how-works'), 'how-works');
});

test('evaluation form validation rejects empty/invalid fields and accepts valid input', () => {
  const ptContent = getSiteContent('pt');

  const emptyErrors = validateEvaluationForm(
    { name: ' ', email: 'invalid-email', decision: 'approve', notes: 'curto' },
    ptContent
  );
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.equal(emptyErrors.name, ptContent.technicalSection.evaluation.errors.nameRequired);
  assert.equal(emptyErrors.email, ptContent.technicalSection.evaluation.errors.emailInvalid);
  assert.equal(emptyErrors.notes, ptContent.technicalSection.evaluation.errors.notesRequired);

  const validErrors = validateEvaluationForm(
    {
      name: 'Dr. Henrique Almeida',
      email: 'henrique@gfpharma.com.br',
      decision: 'approve',
      notes: 'Direção visual aprovada com excelente contraste no frasco e cartucho.',
    },
    ptContent
  );
  assert.equal(hasValidationErrors(validErrors), false);
});
