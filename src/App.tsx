/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ClinicalStudiesSection } from './components/ClinicalStudiesSection';
import { FaqReferencesSection } from './components/FaqReferencesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { IndicationsSection } from './components/IndicationsSection';
import { MechanismInfographicSection } from './components/MechanismInfographicSection';
import { PackagingSection } from './components/PackagingSection';
import { SafetyMedicalSection } from './components/SafetyMedicalSection';
import { TechnicalSection } from './components/TechnicalSection';
import { TirzepatideOverviewSection } from './components/TirzepatideOverviewSection';
import type { LanguageCode } from './data/translations';
import {
  DEFAULT_LANGUAGE,
  computeScrollProgress,
  getClinicalStudiesContent,
  getLanguageOption,
  getMedicalContent,
  getSiteContent,
  isValidLanguageCode,
} from './utils/presentationLogic';

const STORAGE_KEY = 'tz15_presentation_lang';

function readInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguageCode(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return DEFAULT_LANGUAGE;
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(readInitialLanguage);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const content = getSiteContent(language);
  const medical = getMedicalContent(language);
  const clinical = getClinicalStudiesContent(language);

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
    const sectionIds = [
      'inicio',
      'tirzepatida',
      'mecanismo',
      'estudos',
      'indicacoes',
      'seguranca',
      'faq',
      'embalagens',
      'identidade',
      'informacoes',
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E7] text-[#1C1611]">
      <Header
        language={language}
        content={content}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onSelectLanguage={setLanguage}
        onNavigate={handleNavigate}
      />
      <main className="flex-1">
        <HeroSection content={content} onNavigate={handleNavigate} />
        <TirzepatideOverviewSection
          medical={medical}
          captions={clinical.captions}
        />
        <MechanismInfographicSection
          medical={medical}
          captions={clinical.captions}
        />
        <ClinicalStudiesSection clinical={clinical} medical={medical} />
        <IndicationsSection medical={medical} captions={clinical.captions} />
        <SafetyMedicalSection medical={medical} captions={clinical.captions} />
        <FaqReferencesSection medical={medical} />
        <PackagingSection content={content} />
        <IdentitySection content={content} />
        <TechnicalSection content={content} />
      </main>
      <Footer content={content} onNavigate={handleNavigate} />
    </div>
  );
}
