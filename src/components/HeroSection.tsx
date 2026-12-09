import type { SiteContent } from '../data/translations';
import { CartonPillarIcon, DiamondPillarIcon, ShieldPillarIcon } from './Icons';

interface HeroSectionProps {
  content: SiteContent;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ content, onNavigate }: HeroSectionProps) {
  const pillars = [
    {
      id: 'identidade',
      icon: DiamondPillarIcon,
      title: content.pillars.identity.title,
      description: content.pillars.identity.description,
    },
    {
      id: 'embalagens',
      icon: CartonPillarIcon,
      title: content.pillars.packaging.title,
      description: content.pillars.packaging.description,
    },
    {
      id: 'informacoes',
      icon: ShieldPillarIcon,
      title: content.pillars.technical.title,
      description: content.pillars.technical.description,
    },
  ];

  return (
    <section id="inicio" className="relative w-full">
      {/* Dark obsidian & gold studio stage faithfully framing the official TZ15 banner */}
      <div className="relative w-full overflow-hidden bg-[#0B0805]">
        {/* Ambient golden studio accent on top-left matching reference lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-96 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,165,64,0.28)_0%,rgba(165,112,28,0.08)_48%,transparent_72%)] blur-xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090705] via-transparent to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px]">
          {/* Right-anchored official studio banner positioned cleanly clear of left headline */}
          <div className="hidden md:block relative ml-auto w-[52%] lg:w-[53%] h-[520px] lg:h-[580px] xl:h-[600px]">
            <img
              src="/assets/aistudio/banner_0ba25f35.webp"
              alt={content.hero.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[28%_center] lg:object-left select-none"
            />
            {/* Narrow left-edge studio feather that ends before the amber vial so the vial stays 100% luminous */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 lg:w-14 bg-gradient-to-r from-[#0B0805] via-[#0B0805]/60 to-transparent"
            />
            {/* Subtle right-edge depth blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0B0805]/65 to-transparent"
            />
          </div>

          {/* Content overlay on desktop/tablet */}
          <div className="md:absolute md:inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 md:py-0">
              <div className="max-w-[560px] lg:max-w-[635px]">
                {/* Kicker + tapering gold line */}
                <div className="flex items-center gap-4 mb-5">
                  <p className="font-editorial text-[0.74rem] sm:text-[0.8rem] tracking-[0.2em] text-[#DFB864] uppercase">
                    {content.hero.kicker}
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-[1.5px] w-24 gold-rule-gradient shrink-0"
                  />
                </div>

                {/* Display Headline — clean 2-line balance matching reference */}
                <h1 className="font-display font-normal text-[2.35rem] sm:text-[2.95rem] lg:text-[3.35rem] xl:text-[3.55rem] leading-[1.12] tracking-[-0.01em] text-[#FAF5EB]">
                  <span className="sm:whitespace-nowrap">
                    {content.hero.headlinePrefix}
                    <em className="italic font-normal text-gold-hero">
                      {content.hero.headlineEmphasis}
                    </em>
                  </span>
                  <br />
                  <span>{content.hero.headlineLineTwo}</span>
                </h1>

                {/* Editorial Subtitle */}
                <p className="mt-6 font-editorial text-[1.04rem] sm:text-[1.15rem] leading-[1.55] text-[#ECE4D6]/90 max-w-[495px]">
                  {content.hero.subtitleLineOne}
                  <br className="hidden sm:inline" /> {content.hero.subtitleLineTwo}
                </p>

                {/* Short gold hairline */}
                <div
                  aria-hidden="true"
                  className="mt-7 mb-4 h-[1.5px] w-16 gold-rule-gradient"
                />

                {/* Conceptual private presentation footnote */}
                <p className="font-editorial italic text-[0.95rem] text-[#DDD3C1]/85">
                  {content.hero.footnote}
                </p>
              </div>

              {/* Mobile-dedicated clean product photography showcase below copy */}
              <div className="mt-8 md:hidden overflow-hidden rounded-xl border border-[#D4AF5A]/30 bg-[#120D09]">
                <img
                  src="/assets/aistudio/banner_0ba25f35.webp"
                  alt={content.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-[250px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp metallic gold horizon border */}
      <div aria-hidden="true" className="h-[2px] w-full gold-border-line" />

      {/* Three Feature Pillars Band — directly below hero matching the reference mockup */}
      <div className="w-full bg-gradient-to-b from-[#F5EFE4] to-[#F9F4EB] py-8 sm:py-9 lg:py-10 border-b border-[#E5D2AA]/60">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {pillars.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onNavigate(pillar.id)}
                  className="group flex items-center gap-4 sm:gap-5 rounded-xl border border-[#DFC48C] bg-[#FBF7F0] px-5 py-5 lg:px-6 lg:py-5 text-left shadow-[0_3px_14px_rgba(140,94,20,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5932C] hover:bg-[#FDFBF6] hover:shadow-[0_10px_26px_rgba(140,94,20,0.11)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#B37E1E] transition-transform duration-200 group-hover:scale-105">
                    <IconComponent className="h-11 w-11" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-semibold text-[1.18rem] lg:text-[1.24rem] leading-snug text-[#1C1611] group-hover:text-[#7E5210] transition-colors">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 font-editorial text-[0.9rem] leading-[1.45] text-[#3F352B]">
                      {pillar.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
