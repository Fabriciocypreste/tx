import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  type LanguageCode,
  type SiteContent,
} from '../data/translations';
import { getLanguageOption } from '../utils/presentationLogic';

interface HeaderProps {
  language: LanguageCode;
  content: SiteContent;
  activeSection: string;
  onSelectLanguage: (code: LanguageCode) => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({
  language,
  content,
  activeSection,
  onSelectLanguage,
  onNavigate,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = getLanguageOption(language);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems = [
    { id: 'identidade', label: content.nav.identity },
    { id: 'embalagens', label: content.nav.packaging },
    { id: 'informacoes', label: content.nav.information },
  ];

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F1E7]/95 backdrop-blur-sm border-b border-[#D4AF5A]/80">
      <div className="mx-auto flex h-[72px] md:h-[82px] max-w-[1320px] items-center justify-between gap-4 md:gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Wordmark + subtle gold vertical divider */}
        <div className="flex items-center gap-6 lg:gap-8 shrink-0">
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
              className="h-7 sm:h-9 w-auto object-contain select-none"
            />
            <span className="font-editorial text-[0.76rem] font-semibold text-[#96681B] -mt-0.5 ml-0.5 leading-none">
              ®
            </span>
          </a>
          <span
            aria-hidden="true"
            className="hidden md:block h-8 w-px bg-[#D3AF61]/70"
          />
        </div>

        {/* Zone 2: Clean single-line editorial serif navigation links */}
        <nav
          aria-label="Principal"
          className="hidden md:flex items-center gap-10 lg:gap-14"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1.5 font-editorial text-[1.06rem] font-medium tracking-[0.005em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] rounded-sm ${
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

        {/* Zone 3: Language selector dropdown (+ mobile drawer button on narrow viewports) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={dropdownOpen}
              aria-label={`${content.nav.languageLabel}: ${currentLang.label}`}
              className="inline-flex min-h-[42px] items-center gap-2.5 rounded-lg border border-[#C69E4E] bg-[#FAF6EE] px-3.5 sm:px-4 py-2 font-editorial text-[0.95rem] font-medium text-[#1C1611] shadow-[0_1px_2px_rgba(140,94,20,0.08)] transition-colors duration-150 hover:border-[#A97B23] hover:bg-[#F5ECDC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-[#3A2E22]" strokeWidth={1.6} aria-hidden="true" />
              <span>{currentLang.label}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#4B3D2E] transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label={content.nav.languageLabel}
                className="absolute right-0 mt-2 w-[176px] overflow-hidden rounded-xl border border-[#DFC48C] bg-[#FAF6EE] p-1.5 shadow-[0_14px_34px_rgba(14,10,6,0.22)] z-50"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const selected = option.code === language;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onSelectLanguage(option.code);
                        setDropdownOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left font-editorial text-[0.95rem] transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-[#F3DFBA] font-semibold text-[#1C1611]'
                          : 'font-normal text-[#2D241B] hover:bg-[#F3E9D7]'
                      }`}
                    >
                      <span className="flex h-4 w-4 items-center justify-center shrink-0">
                        {selected && (
                          <Check className="h-3.5 w-3.5 text-[#1C1611]" strokeWidth={2.4} aria-hidden="true" />
                        )}
                      </span>
                      <span className="whitespace-nowrap">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? content.nav.menuCloseLabel : content.nav.menuOpenLabel}
            className="inline-flex md:hidden h-[42px] w-[42px] items-center justify-center rounded-lg border border-[#D4B678] bg-[#FAF6EE] text-[#1C1611] transition-colors hover:bg-[#F2E7D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden border-t border-[#DFC48C]/70 bg-[#FAF6EE] px-5 py-3 shadow-lg"
        >
          <div className="flex flex-col gap-1">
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
