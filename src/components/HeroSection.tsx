import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { SiteContent } from '../data/translations';
import { CartonPillarIcon, DiamondPillarIcon, ShieldPillarIcon } from './Icons';

interface HeroSectionProps {
  content: SiteContent;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ content, onNavigate }: HeroSectionProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 640);
        setParallaxY(Math.round(y * 0.08 * 10) / 10);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const pillars = [
    {
      id: 'estudos',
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
      id: 'seguranca',
      icon: ShieldPillarIcon,
      title: content.pillars.technical.title,
      description: content.pillars.technical.description,
    },
  ];

  return (
    <section id="inicio" className="relative w-full">
      {/* Dark obsidian & metallic gold editorial stage with subtle scroll parallax */}
      <div className="relative w-full overflow-hidden bg-[#0B0805]">
        {/* Ambient golden studio accent */}
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(0, ${parallaxY * 0.6}px, 0)` }}
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,165,64,0.26)_0%,rgba(165,112,28,0.08)_48%,transparent_72%)] blur-xl will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090705] via-transparent to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px]">
          {/* Right-anchored official TZ15 studio visual with subtle compositor parallax */}
          <div className="hidden md:block relative ml-auto w-[52%] lg:w-[53%] h-[540px] lg:h-[600px] xl:h-[620px] overflow-hidden">
            <img
              src="/assets/aistudio/banner_0ba25f35.webp"
              alt={content.hero.imageAlt}
              referrerPolicy="no-referrer"
              style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.04)` }}
              className="h-full w-full object-cover object-[28%_center] lg:object-left select-none will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 lg:w-16 bg-gradient-to-r from-[#0B0805] via-[#0B0805]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0B0805]/65 to-transparent"
            />
          </div>

          {/* Editorial Overlay Content */}
          <div className="md:absolute md:inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-12 md:py-0">
              <div className="max-w-[540px] lg:max-w-[620px] animate-fade-up">
                {/* Editorial Kicker + Tapering Gold Hairline */}
                <div className="flex items-center gap-4 mb-5">
                  <p className="font-editorial text-[0.82rem] sm:text-[0.88rem] tracking-[0.08em] text-[#DFB864]">
                    {content.hero.kicker}
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-[1px] w-20 gold-rule-gradient shrink-0"
                  />
                </div>

                {/* Display Headline — “Ciência, conhecimento e cuidado.” */}
                <h1 className="font-display font-normal text-[2.45rem] sm:text-[3.1rem] lg:text-[3.65rem] xl:text-[3.9rem] leading-[1.09] tracking-[-0.012em] text-[#FAF5EB] text-balance">
                  <span>
                    {content.hero.headlinePrefix}
                    <em className="italic font-normal text-gold-hero">
                      {content.hero.headlineEmphasis}
                    </em>
                  </span>
                  <br />
                  <span>{content.hero.headlineLineTwo}</span>
                </h1>

                {/* Editorial Deck */}
                <p className="mt-6 font-editorial text-[1.05rem] sm:text-[1.14rem] leading-[1.6] text-[#ECE4D6]/90 max-w-[495px]">
                  {content.hero.subtitleLineOne}{' '}
                  {content.hero.subtitleLineTwo}
                </p>

                {/* Primary Editorial Action + Quiet Secondary Design Anchor */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('tirzepatida')}
                    className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#C5932C] px-6 py-2.5 font-editorial text-[0.96rem] font-semibold text-[#110C08] transition-all duration-200 hover:bg-[#D9A944] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0805] whitespace-nowrap cursor-pointer"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('embalagens')}
                    className="inline-flex min-h-[46px] items-center rounded-lg border border-[#C5932C]/55 bg-transparent px-5 py-2.5 font-editorial text-[0.95rem] font-medium text-[#EED7A1] transition-colors duration-200 hover:border-[#E8C778] hover:bg-[#1B140E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] whitespace-nowrap cursor-pointer"
                  >
                    {content.hero.secondaryCta}
                  </button>
                </div>

                {/* Short Gold Hairline & Governance Note */}
                <div
                  aria-hidden="true"
                  className="mt-7 mb-3.5 h-[1px] w-16 gold-rule-gradient"
                />
                <p className="font-editorial italic text-[0.88rem] text-[#DDD3C1]/80">
                  {content.hero.footnote}
                </p>
              </div>

              {/* Mobile-dedicated clean product photography showcase */}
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

      {/* Crisp Metallic Gold Horizon Rule */}
      <div aria-hidden="true" className="h-[2px] w-full gold-border-line" />

      {/* Three Editorial Pillars Band */}
      <div className="w-full bg-gradient-to-b from-[#F5EFE4] to-[#F9F4EB] py-8 sm:py-9 border-b border-[#E5D2AA]/65">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {pillars.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onNavigate(pillar.id)}
                  className="group flex items-center gap-4 sm:gap-5 rounded-xl border border-[#DFC48C] bg-[#FBF7F0] px-5 py-5 text-left shadow-[0_3px_14px_rgba(140,94,20,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5932C] hover:bg-[#FDFBF6] hover:shadow-[0_10px_26px_rgba(140,94,20,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#B37E1E] transition-transform duration-200 group-hover:scale-105">
                    <IconComponent className="h-10 w-10" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-semibold text-[1.12rem] lg:text-[1.18rem] leading-snug text-[#1C1611] group-hover:text-[#7E5210] transition-colors">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 font-editorial text-[0.89rem] leading-[1.48] text-[#3F352B]">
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
