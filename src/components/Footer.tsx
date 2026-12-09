import type { SiteContent } from '../data/translations';

interface FooterProps {
  content: SiteContent;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ content, onNavigate }: FooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  const links = [
    { id: 'inicio', label: content.nav.home },
    { id: 'tirzepatida', label: content.nav.tirzepatide },
    { id: 'mecanismo', label: content.nav.mechanism },
    { id: 'estudos', label: content.nav.clinicalStudies },
    { id: 'indicacoes', label: content.nav.indications },
    { id: 'seguranca', label: content.nav.safety },
    { id: 'faq', label: content.nav.faq },
  ];

  return (
    <footer className="w-full border-t border-[#DFC48C] bg-[#F1E8D8] py-10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-[#DCC087]/70">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#inicio"
              onClick={(e) => handleLink(e, 'inicio')}
              className="inline-flex items-start whitespace-nowrap shrink-0"
              aria-label="TZ15®"
            >
              <img
                src="/assets/aistudio/logo_adf653fa.png"
                alt="TZ15"
                referrerPolicy="no-referrer"
                className="h-7 w-auto object-contain select-none"
              />
              <span className="font-editorial text-[0.7rem] font-semibold text-[#96681B] -mt-0.5 ml-0.5 leading-none">
                ®
              </span>
            </a>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-4 w-px bg-[#C5A260]/70"
            />
            <span className="font-display italic text-[0.96rem] text-[#5C4622]">
              {content.hero.motto}
            </span>
          </div>

          <nav
            aria-label="Rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLink(e, link.id)}
                className="font-editorial text-[0.9rem] text-[#3A2E22] hover:text-[#8C5E14] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[0.84rem] text-[#5C4F41]">
          <p className="font-editorial italic max-w-2xl">
            {content.footer.disclaimer}
          </p>
          <p className="font-editorial whitespace-nowrap shrink-0">
            {content.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
