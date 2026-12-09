import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  ExternalLink,
  Globe,
  QrCode,
  Scale,
} from 'lucide-react';
import type { EditorialEnhancementsContent } from '../data/editorialEnhancements';
import {
  LANGUAGE_OPTIONS,
  type LanguageCode,
  type SiteContent,
} from '../data/translations';
import { GoldRuleReveal, Reveal, StaggerGroup, StaggerItem } from './Reveal';

interface FooterProps {
  language: LanguageCode;
  content: SiteContent;
  footerPremium: EditorialEnhancementsContent['footerPremium'];
  officialReferenceLinks: EditorialEnhancementsContent['officialReferenceLinks'];
  glossaryButtonLabel: string;
  tutorialsShortcutLabel: string;
  onSelectLanguage: (language: LanguageCode) => void;
  onNavigate: (sectionId: string) => void;
  onOpenGlossary: (termId?: string) => void;
}

export function Footer({
  language,
  content,
  footerPremium,
  officialReferenceLinks,
  glossaryButtonLabel,
  tutorialsShortcutLabel,
  onSelectLanguage,
  onNavigate,
  onOpenGlossary,
}: FooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  const handleBackToTop = () => {
    onNavigate('inicio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const indexLinks = [
    { num: '00', id: 'inicio', label: content.nav.home },
    { num: '01', id: 'tirzepatida', label: content.nav.tirzepatide },
    { num: '02', id: 'mecanismo', label: content.nav.mechanism },
    { num: '03', id: 'estudos', label: content.nav.clinicalStudies },
    { num: '04', id: 'indicacoes', label: content.nav.indications },
    { num: '05', id: 'seguranca', label: content.nav.safety },
    { num: '06', id: 'faq', label: content.nav.faq },
    { num: '07', id: 'guia-aplicacao', label: tutorialsShortcutLabel },
    { num: '08', id: 'embalagens', label: footerPremium.packagingLinkLabel },
  ];

  const flattenedRefs = [
    ...(officialReferenceLinks.anvisa ?? []),
    ...(officialReferenceLinks.ema ?? []),
    ...(officialReferenceLinks['peer-reviewed'] ?? []),
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-[#0B0805] text-[#FAF5EB]">
      {/* Metallic Gold Horizon Rule */}
      <GoldRuleReveal className="h-[2px] w-full gold-border-line" />

      {/* Subtle Ambient Golden Studio Glow matching the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-72 w-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,165,64,0.14)_0%,rgba(165,112,28,0.04)_52%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-64 w-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,147,44,0.10)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-16 pb-10 sm:pt-20 sm:pb-12">
        {/* Upper Editorial Colophon Grid */}
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#C5932C]/25">
          {/* Brand Colophon & Language Switcher (5 cols) */}
          <StaggerItem className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono-tabular text-[0.74rem] tracking-[0.08em] text-[#DFB864]">
                {footerPremium.colophonKicker}
              </p>

              <div className="mt-5 flex items-center gap-4">
                <a
                  href="#inicio"
                  onClick={(e) => handleLink(e, 'inicio')}
                  className="inline-flex items-start whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] rounded-xs"
                  aria-label="TZ15®"
                >
                  <img
                    src="/assets/aistudio/logo_adf653fa.png"
                    alt="TZ15"
                    referrerPolicy="no-referrer"
                    className="h-9 sm:h-10 w-auto object-contain select-none"
                  />
                  <span className="font-editorial text-[0.8rem] font-semibold text-[#DFB864] -mt-0.5 ml-0.5 leading-none">
                    ®
                  </span>
                </a>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-16 gold-rule-gradient"
                />
              </div>

              <p className="mt-5 font-display italic text-[1.65rem] sm:text-[1.95rem] leading-[1.2] text-[#FAF5EB] text-balance">
                “{content.hero.motto}”
              </p>

              <p className="mt-4 font-editorial text-[0.95rem] leading-[1.68] text-[#D7CEBE]/90 max-w-[46ch]">
                {footerPremium.editorialSummary}
              </p>
            </div>

            {/* Inline Editorial Language Selector */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-[0.74rem] font-mono-tabular tracking-[0.06em] text-[#BFA988] mb-2.5">
                <Globe className="h-3.5 w-3.5 text-[#DFB864]" strokeWidth={1.8} aria-hidden="true" />
                <span>{footerPremium.languageHeading}</span>
              </div>
              <div
                role="group"
                aria-label={content.nav.languageLabel}
                className="inline-flex items-center gap-1 rounded-lg border border-[#C5932C]/40 bg-[#140F0B] p-1"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = option.code === language;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => onSelectLanguage(option.code)}
                      aria-pressed={isActive}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 font-editorial text-[0.86rem] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] ${
                        isActive
                          ? 'bg-[#C5932C] text-[#110C08] font-semibold'
                          : 'text-[#D7CEBE] hover:text-[#FAF5EB] hover:bg-[#1E1610]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </StaggerItem>

          {/* Editorial Dossier Index (3 cols) */}
          <StaggerItem className="lg:col-span-3">
            <h2 className="font-display font-medium text-[1.12rem] text-[#EBC877] pb-3.5 border-b border-[#C5932C]/25">
              {footerPremium.navigationHeading}
            </h2>
            <nav aria-label="Rodapé" className="mt-4">
              <ul className="space-y-1">
                {indexLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLink(e, link.id)}
                      className="group flex items-center justify-between gap-3 py-2 text-[#D7CEBE] transition-colors duration-200 hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] rounded-xs"
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono-tabular text-[0.72rem] text-[#C5932C] group-hover:text-[#EBC877] transition-colors">
                          {link.num}
                        </span>
                        <span className="font-editorial text-[0.94rem] truncate">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#C5932C]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EBC877]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerItem>

          {/* Scientific Tools & Official Sources (4 cols) */}
          <StaggerItem className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <h2 className="font-display font-medium text-[1.12rem] text-[#EBC877] pb-3.5 border-b border-[#C5932C]/25">
                {footerPremium.resourcesHeading}
              </h2>

              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onOpenGlossary()}
                  className="group flex w-full items-center justify-between gap-3 rounded-lg border border-[#C5932C]/30 bg-[#140F0B] px-4 py-3 text-left transition-all duration-200 hover:border-[#DFB864]/70 hover:bg-[#1B140E] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <BookOpen
                      className="h-4 w-4 shrink-0 text-[#DFB864]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-[0.92rem] text-[#FAF5EB] truncate">
                      {glossaryButtonLabel}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#DFB864] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('indicacoes')}
                  className="group flex w-full items-center justify-between gap-3 rounded-lg border border-[#C5932C]/30 bg-[#140F0B] px-4 py-3 text-left transition-all duration-200 hover:border-[#DFB864]/70 hover:bg-[#1B140E] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Calculator
                      className="h-4 w-4 shrink-0 text-[#DFB864]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-[0.92rem] text-[#FAF5EB] truncate">
                      {footerPremium.bmiToolLinkLabel}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#DFB864] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('seguranca')}
                  className="group flex w-full items-center justify-between gap-3 rounded-lg border border-[#C5932C]/30 bg-[#140F0B] px-4 py-3 text-left transition-all duration-200 hover:border-[#DFB864]/70 hover:bg-[#1B140E] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <ClipboardCheck
                      className="h-4 w-4 shrink-0 text-[#DFB864]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-[0.92rem] text-[#FAF5EB] truncate">
                      {footerPremium.checklistLinkLabel}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#DFB864] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('guia-aplicacao')}
                  className="group flex w-full items-center justify-between gap-3 rounded-lg border border-[#C5932C]/30 bg-[#140F0B] px-4 py-3 text-left transition-all duration-200 hover:border-[#DFB864]/70 hover:bg-[#1B140E] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <QrCode
                      className="h-4 w-4 shrink-0 text-[#DFB864]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-[0.92rem] text-[#FAF5EB] truncate">
                      {tutorialsShortcutLabel}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#DFB864] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Verified External Official Links */}
            <div>
              <p className="font-mono-tabular text-[0.72rem] tracking-[0.06em] text-[#BFA988] mb-3">
                {footerPremium.referencesHeading}
              </p>
              <ul className="space-y-2">
                {flattenedRefs.map((refLink) => (
                  <li key={refLink.url}>
                    <a
                      href={refLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono-tabular text-[0.76rem] text-[#DFB864] transition-colors hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] rounded-xs max-w-full"
                    >
                      <span>{refLink.label}</span>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* Governance & Institutional Disclaimer Band */}
        <Reveal delayMs={80} className="mt-8 rounded-xl border border-[#C5932C]/28 bg-[#120D09] px-5 py-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3.5">
            <Scale
              className="h-4 w-4 shrink-0 text-[#DFB864] mt-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-display font-medium text-[0.98rem] text-[#FAF5EB]">
                {footerPremium.governanceTitle}
              </p>
              <p className="font-editorial italic text-[0.87rem] leading-[1.64] text-[#CFC4B2]">
                {content.footer.disclaimer}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright & Return-to-Top Bar */}
        <div className="mt-8 pt-6 border-t border-[#C5932C]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.82rem] text-[#BFA988]">
            <span className="font-editorial text-[#D7CEBE]">
              {content.footer.copyright}
            </span>
            <span aria-hidden="true" className="text-[#C5932C]/60">
              ·
            </span>
            <span className="font-mono-tabular text-[0.74rem] text-[#BFA988]">
              {footerPremium.editionNote}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex min-h-[40px] items-center gap-2 self-start sm:self-auto rounded-lg border border-[#C5932C]/45 bg-[#140F0B] px-4 py-2 font-editorial text-[0.86rem] font-medium text-[#EBC877] transition-all duration-200 hover:border-[#EBC877] hover:bg-[#1E1610] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{footerPremium.backToTopLabel}</span>
            <ArrowUp
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
