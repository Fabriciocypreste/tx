/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { PackagingSection } from './components/PackagingSection';
import { TechnicalSection } from './components/TechnicalSection';
import type { LanguageCode } from './data/translations';
import {
  DEFAULT_LANGUAGE,
  getLanguageOption,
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

  const content = getSiteContent(language);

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
    const sectionIds = ['inicio', 'identidade', 'embalagens', 'informacoes'];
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
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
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
        onSelectLanguage={setLanguage}
        onNavigate={handleNavigate}
      />
      <main className="flex-1">
        <HeroSection content={content} onNavigate={handleNavigate} />
        <IdentitySection content={content} />
        <PackagingSection content={content} />
        <TechnicalSection content={content} />
      </main>
      <Footer content={content} onNavigate={handleNavigate} />
    </div>
  );
}
