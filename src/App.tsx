/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ApplicationTutorialsSection } from './components/ApplicationTutorialsSection';
import { ClinicalStudiesSection } from './components/ClinicalStudiesSection';
import { FaqReferencesSection } from './components/FaqReferencesSection';
import { Footer } from './components/Footer';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IndicationsSection } from './components/IndicationsSection';
import { MechanismInfographicSection } from './components/MechanismInfographicSection';
import { PackagingSection } from './components/PackagingSection';
import { SafetyMedicalSection } from './components/SafetyMedicalSection';
import { TirzepatideOverviewSection } from './components/TirzepatideOverviewSection';
import type { LanguageCode } from './data/translations';
import {
  DEFAULT_LANGUAGE,
  computeScrollProgress,
  getApplicationTutorialsContent,
  getClinicalStudiesContent,
  getEditorialEnhancements,
  getLanguageOption,
  getMedicalContent,
  getSiteContent,
  isValidLanguageCode,
} from './utils/presentationLogic';

const STORAGE_KEY = 'tz15_presentation_lang';

function readInitialLanguage(): LanguageCode {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (isValidLanguageCode(queryLang)) {
      return queryLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguageCode(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage/URL access errors in restricted environments
  }
  return DEFAULT_LANGUAGE;
}

function readInitialQrArrival(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return (
      params.get('acesso') === 'pos-prescricao' ||
      window.location.hash === '#guia-aplicacao'
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(readInitialLanguage);
  const [arrivedViaQr] = useState<boolean>(readInitialQrArrival);
  const [activeSection, setActiveSection] = useState<string>(
    arrivedViaQr ? 'guia-aplicacao' : 'inicio'
  );
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [glossaryOpen, setGlossaryOpen] = useState<boolean>(false);
  const [glossaryTermId, setGlossaryTermId] = useState<string | null>(null);

  const content = getSiteContent(language);
  const medical = getMedicalContent(language);
  const clinical = getClinicalStudiesContent(language);
  const enhancements = getEditorialEnhancements(language);
  const tutorials = getApplicationTutorialsContent(language);

  useEffect(() => {
    const option = getLanguageOption(language);
    document.documentElement.lang = option.htmlLang;
    document.title = content.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language, content.metaTitle]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const pct = computeScrollProgress(
          window.scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight
        );
        setScrollProgress(pct);
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!arrivedViaQr) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById('guia-aplicacao');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [arrivedViaQr]);

  useEffect(() => {
    const sectionIds = [
      'inicio',
      'tirzepatida',
      'mecanismo',
      'estudos',
      'indicacoes',
      'seguranca',
      'faq',
      'guia-aplicacao',
      'embalagens',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.08, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenGlossary = useCallback((termId?: string) => {
    setGlossaryTermId(termId ?? null);
    setGlossaryOpen(true);
  }, []);

  const handleCloseGlossary = useCallback(() => {
    setGlossaryOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F1E7] text-[#1C1611] overflow-x-clip">
        <Header
          language={language}
          content={content}
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          onSelectLanguage={setLanguage}
          onNavigate={handleNavigate}
        />
        <main className="flex-1">
          <HeroSection
            language={language}
            content={content}
            onNavigate={handleNavigate}
          />
          <TirzepatideOverviewSection
            medical={medical}
            captions={clinical.captions}
            glossary={enhancements.glossary}
            onOpenGlossary={handleOpenGlossary}
          />
          <MechanismInfographicSection
            medical={medical}
            captions={clinical.captions}
          />
          <ClinicalStudiesSection clinical={clinical} medical={medical} />
          <IndicationsSection
            medical={medical}
            captions={clinical.captions}
            bmiCalculator={enhancements.bmiCalculator}
          />
          <SafetyMedicalSection
            medical={medical}
            captions={clinical.captions}
            careTimeline={enhancements.careTimeline}
            consultationGuide={enhancements.consultationGuide}
            glossaryButtonLabel={enhancements.glossary.buttonLabel}
            onOpenGlossary={handleOpenGlossary}
          />
          <FaqReferencesSection
            medical={medical}
            officialReferenceLinks={enhancements.officialReferenceLinks}
            glossaryButtonLabel={enhancements.glossary.buttonLabel}
            onOpenGlossary={handleOpenGlossary}
          />
          <ApplicationTutorialsSection
            language={language}
            tutorials={tutorials}
            arrivedViaQr={arrivedViaQr}
          />
          <PackagingSection
            content={content}
            packagingZoom={enhancements.packagingZoom}
          />
        </main>
        <Footer
          language={language}
          content={content}
          footerPremium={enhancements.footerPremium}
          officialReferenceLinks={enhancements.officialReferenceLinks}
          glossaryButtonLabel={enhancements.glossary.buttonLabel}
          tutorialsShortcutLabel={tutorials.footerShortcutLabel}
          onSelectLanguage={setLanguage}
          onNavigate={handleNavigate}
          onOpenGlossary={handleOpenGlossary}
        />
        <GlossaryDrawer
          isOpen={glossaryOpen}
          initialTermId={glossaryTermId}
          glossary={enhancements.glossary}
          onClose={handleCloseGlossary}
        />
      </div>
    </MotionConfig>
  );
}
