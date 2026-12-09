import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  type LanguageCode,
  type SiteContent,
} from '../data/translations';

interface HeaderProps {
  language: LanguageCode;
  content: SiteContent;
  activeSection: string;
  scrollProgress: number;
  onSelectLanguage: (code: LanguageCode) => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({
  language,
  content,
  activeSection,
  scrollProgress,
  onSelectLanguage,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { id: 'inicio', label: content.nav.home },
    { id: 'tirzepatida', label: content.nav.tirzepatide },
    { id: 'mecanismo', label: content.nav.mechanism },
    { id: 'estudos', label: content.nav.clinicalStudies },
    { id: 'indicacoes', label: content.nav.indications },
    { id: 'seguranca', label: content.nav.safety },
    { id: 'faq', label: content.nav.faq },
  ];

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F1E7]/95 backdrop-blur-md border-b border-[#D4AF5A]/65">
      <div className="mx-auto flex h-[68px] lg:h-[78px] max-w-[1380px] items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, 'inicio')}
          className="inline-flex items-start whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F1E7] rounded-sm"
          aria-label="TZ15®"
        >
          <img
            src="/assets/aistudio/logo_adf653fa.png"
            alt="TZ15"
            referrerPolicy="no-referrer"
            className="h-7 sm:h-8 w-auto object-contain select-none"
          />
          <span className="font-editorial text-[0.72rem] font-semibold text-[#96681B] -mt-0.5 ml-0.5 leading-none">
            ®
          </span>
        </a>

        {/* Zone 2: Complete 7-link Editorial Navigation */}
        <nav
          aria-label="Principal"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1.5 font-editorial text-[0.93rem] xl:text-[0.98rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] rounded-sm ${
                  isActive
                    ? 'text-[#8C5E14]'
                    : 'text-[#1C1611] hover:text-[#8C5E14]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C5932C] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Refined Inline PT · ES · DE Language Selector + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={content.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#D4B472] bg-[#FBF7F0] px-1.5 py-1"
          >
            {LANGUAGE_OPTIONS.map((option, index) => {
              const selected = option.code === language;
              return (
                <div key={option.code} className="inline-flex items-center">
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-label={option.label}
                    onClick={() => onSelectLanguage(option.code)}
                    className={`min-h-[32px] min-w-[34px] rounded-md px-2 py-1 font-mono-tabular text-[0.76rem] font-semibold tracking-[0.08em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-[#140F0B] text-[#EBC877]'
                        : 'text-[#4E4337] hover:text-[#1C1611] hover:bg-[#F2E6D2]'
                    }`}
                  >
                    {option.code.toUpperCase()}
                  </button>
                  {index < LANGUAGE_OPTIONS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mx-0.5 text-[0.72rem] text-[#C5A467] select-none"
                    >
                      ·
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? content.nav.menuCloseLabel
                : content.nav.menuOpenLabel
            }
            className="inline-flex lg:hidden h-[40px] w-[40px] items-center justify-center rounded-lg border border-[#D4B472] bg-[#FBF7F0] text-[#1C1611] transition-colors hover:bg-[#F2E7D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Hairline Metallic Gold Editorial Reading Progress Rail */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#DFC48C]/25 overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#8C5E14] via-[#C5932C] to-[#E8C778] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="lg:hidden border-t border-[#DFC48C]/70 bg-[#FAF6EE] px-5 py-3 shadow-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`rounded-lg px-3.5 py-2.5 font-editorial text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F3DFBA] text-[#1C1611]'
                      : 'text-[#2D241B] hover:bg-[#F3E9D7]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
