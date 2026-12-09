import type { SiteContent } from '../data/translations';

interface FooterProps {
  content: SiteContent;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ content, onNavigate }: FooterProps) {
  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="w-full border-t border-[#DFC48C] bg-[#F1E8D8] py-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-[#DCC087]/70">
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

          <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-6 sm:gap-10">
            <a
              href="#identidade"
              onClick={(e) => handleLink(e, 'identidade')}
              className="font-editorial text-[0.94rem] text-[#3A2E22] hover:text-[#8C5E14] transition-colors whitespace-nowrap"
            >
              {content.nav.identity}
            </a>
            <a
              href="#embalagens"
              onClick={(e) => handleLink(e, 'embalagens')}
              className="font-editorial text-[0.94rem] text-[#3A2E22] hover:text-[#8C5E14] transition-colors whitespace-nowrap"
            >
              {content.nav.packaging}
            </a>
            <a
              href="#informacoes"
              onClick={(e) => handleLink(e, 'informacoes')}
              className="font-editorial text-[0.94rem] text-[#3A2E22] hover:text-[#8C5E14] transition-colors whitespace-nowrap"
            >
              {content.nav.information}
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[0.84rem] text-[#5C4F41]">
          <p className="font-editorial italic max-w-2xl">{content.footer.disclaimer}</p>
          <p className="font-editorial whitespace-nowrap shrink-0">{content.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
