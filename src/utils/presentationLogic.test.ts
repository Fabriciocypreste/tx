import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  buildQrDeepLinkUrl,
  calculateBmi,
  clampZoomLevel,
  classifyBmi,
  computeChartBarPercent,
  computeScrollProgress,
  computeTutorialProgressPercent,
  filterGlossaryTerms,
  formatConsultationChecklistText,
  getApplicationTutorialsContent,
  getClinicalStudiesContent,
  getEditorialEnhancements,
  getLanguageOption,
  getMedicalContent,
  getNextRotationZone,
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

test('all three languages supply complete 7-item nav, brand, clinical studies, medical, safety, mechanism, FAQ, and editorial enhancement content', () => {
  for (const code of ['pt', 'es', 'de'] as const) {
    const content = getSiteContent(code);
    const medical = getMedicalContent(code);
    const clinical = getClinicalStudiesContent(code);
    const enhancements = getEditorialEnhancements(code);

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

    assert.equal(enhancements.glossary.terms.length, 8);
    assert.equal(enhancements.careTimeline.steps.length, 4);
    assert.equal(enhancements.consultationGuide.items.length, 6);
    for (const refItem of medical.references.items) {
      const links = enhancements.officialReferenceLinks[refItem.id];
      assert.ok(links && links.length >= 1);
      for (const link of links) {
        assert.ok(link.url.startsWith('https://'));
      }
    }
    assert.equal(enhancements.officialReferenceLinks['peer-reviewed'].length, 2);
    assert.ok(enhancements.footerPremium.colophonKicker.length > 0);
    assert.ok(enhancements.footerPremium.editorialSummary.length > 0);
    assert.ok(enhancements.footerPremium.navigationHeading.length > 0);
    assert.ok(enhancements.footerPremium.resourcesHeading.length > 0);
    assert.ok(enhancements.footerPremium.backToTopLabel.length > 0);

    const tutorials = getApplicationTutorialsContent(code);
    assert.equal(tutorials.modules.length, 3);
    assert.deepEqual(
      tutorials.modules.map((m) => m.steps.length),
      [5, 4, 4]
    );
    assert.equal(tutorials.rotationPlanner.zones.length, 3);
    assert.equal(tutorials.sharpsSummary.rules.length, 3);
    assert.ok(tutorials.qrCard.title.length > 0);
    assert.ok(tutorials.qrCard.scanCaption.length > 0);
    assert.ok(tutorials.qrCard.modalTitle.length > 0);
    assert.ok(tutorials.footerShortcutLabel.length > 0);
  }
});

test('BMI educational calculator classifies regulatory thresholds accurately and rejects out-of-range inputs', () => {
  assert.equal(classifyBmi(17.9), 'underweight');
  assert.equal(classifyBmi(22.4), 'normal');
  assert.equal(classifyBmi(26.2), 'overweight_low');
  assert.equal(classifyBmi(28.5), 'overweight_clinical');
  assert.equal(classifyBmi(31.1), 'obesity');

  const obeseResult = calculateBmi(92, 172);
  assert.deepEqual(obeseResult, { bmi: 31.1, category: 'obesity' });

  const clinicalOverweight = calculateBmi(82, 170);
  assert.deepEqual(clinicalOverweight, { bmi: 28.4, category: 'overweight_clinical' });

  assert.equal(calculateBmi(0, 172), null);
  assert.equal(calculateBmi(90, 90), null);
  assert.equal(calculateBmi(Number.NaN, 175), null);
});

test('glossary search, consultation checklist formatter, and zoom clamping behave deterministically', () => {
  const ptEnhancements = getEditorialEnhancements('pt');

  assert.equal(filterGlossaryTerms(ptEnhancements.glossary.terms, '').length, 8);
  const hba1cMatches = filterGlossaryTerms(ptEnhancements.glossary.terms, 'HbA1c');
  assert.equal(hba1cMatches.length, 1);
  assert.equal(hba1cMatches[0].id, 'hba1c');
  assert.equal(filterGlossaryTerms(ptEnhancements.glossary.terms, 'xyz-unknown').length, 0);

  const formatted = formatConsultationChecklistText(
    'Roteiro',
    [
      { topic: 'Item A', detail: 'Detalhe A', checked: true },
      { topic: 'Item B', detail: 'Detalhe B', checked: false },
    ],
    'Nota final'
  );
  assert.ok(formatted.includes('1. [ ] Item A'));
  assert.ok(!formatted.includes('Item B'));
  assert.ok(formatted.includes('Nota final'));

  assert.equal(clampZoomLevel(0.5), 1);
  assert.equal(clampZoomLevel(1.5), 1.5);
  assert.equal(clampZoomLevel(4), 2.25);
  assert.equal(clampZoomLevel(Number.NaN), 1);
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

test('post-prescription tutorial helpers build QR deep-links, bound progress, and cycle rotation zones deterministically', () => {
  assert.equal(
    buildQrDeepLinkUrl('https://tz15.example.com/', 'pt'),
    'https://tz15.example.com/?acesso=pos-prescricao&lang=pt#guia-aplicacao'
  );
  assert.equal(
    buildQrDeepLinkUrl('http://localhost:3000', 'de'),
    'http://localhost:3000/?acesso=pos-prescricao&lang=de#guia-aplicacao'
  );

  assert.equal(computeTutorialProgressPercent(0, 5), 20);
  assert.equal(computeTutorialProgressPercent(2, 5), 60);
  assert.equal(computeTutorialProgressPercent(4, 5), 100);
  assert.equal(computeTutorialProgressPercent(10, 5), 100);
  assert.equal(computeTutorialProgressPercent(0, 0), 0);

  assert.equal(getNextRotationZone('abdomen'), 'thigh');
  assert.equal(getNextRotationZone('thigh'), 'upper-arm');
  assert.equal(getNextRotationZone('upper-arm'), 'abdomen');
});

test('rendered editorial copy across PT, ES, and DE omits design-study and private-concept meta language', () => {
  const forbidden = /estudo privado|estudo de design|estudo conceitual|estudo visual conceitual|designstudie|estudio privado de diseño|estudio conceptual|proposta privada de design|apresentação privada/i;
  for (const code of ['pt', 'es', 'de'] as const) {
    const site = getSiteContent(code);
    const medical = getMedicalContent(code);
    const clinical = getClinicalStudiesContent(code);
    const enhancements = getEditorialEnhancements(code);
    const tutorials = getApplicationTutorialsContent(code);

    const renderedText = [
      site.hero.kicker,
      site.hero.subtitleLineOne,
      site.hero.subtitleLineTwo,
      site.hero.footnote,
      site.hero.secondaryCta,
      site.pillars.identity.title,
      site.pillars.identity.description,
      site.pillars.packaging.title,
      site.pillars.packaging.description,
      site.pillars.technical.title,
      site.pillars.technical.description,
      site.footer.disclaimer,
      site.footer.copyright,
      medical.overview.distinctionTitle,
      medical.overview.distinctionBody,
      medical.references.brandSeparationBody,
      clinical.attributionBannerBody,
      enhancements.footerPremium.colophonKicker,
      enhancements.footerPremium.editorialSummary,
      tutorials.postPrescriptionBannerBody,
      tutorials.qrCard.kicker,
      tutorials.qrCard.packagingOriginNote,
    ].join(' | ');

    assert.equal(
      forbidden.test(renderedText),
      false,
      `Found leftover design-study phrase in locale "${code}"`
    );
  }
});
