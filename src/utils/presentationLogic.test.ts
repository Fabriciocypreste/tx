import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  getLanguageOption,
  getPackagingViewsOrder,
  getSiteContent,
  hasValidationErrors,
  isValidLanguageCode,
  resolveLanguageCode,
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

test('all three languages supply complete hero, pillars, packaging, and technical content', () => {
  for (const code of ['pt', 'es', 'de'] as const) {
    const content = getSiteContent(code);
    assert.ok(content.hero.headlineEmphasis.length > 0);
    assert.ok(content.pillars.identity.title.length > 0);
    assert.ok(content.pillars.packaging.title.length > 0);
    assert.ok(content.pillars.technical.title.length > 0);
    assert.equal(content.identitySection.swatches.length, 4);
    assert.equal(content.technicalSection.specs.length, 6);
    for (const viewId of getPackagingViewsOrder()) {
      const view = content.packagingSection.views[viewId];
      assert.ok(view.imageSrc.startsWith('/assets/'));
      assert.equal(view.points.length, 3);
    }
  }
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
