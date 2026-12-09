import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Pause, Play, PlayCircle, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import type { LanguageCode, SiteContent } from '../data/translations';
import { DiamondPillarIcon, ShieldPillarIcon } from './Icons';
import { GoldRuleReveal, StaggerGroup, StaggerItem } from './Reveal';

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

interface HeroSectionProps {
  language: LanguageCode;
  content: SiteContent;
  onNavigate: (sectionId: string) => void;
}

const VIDEO_CONTROLS_LABELS: Record<
  LanguageCode,
  { pause: string; play: string; mute: string; unmute: string }
> = {
  pt: {
    pause: 'Pausar vídeo do banner',
    play: 'Reproduzir vídeo do banner',
    mute: 'Silenciar áudio do vídeo',
    unmute: 'Ativar áudio do vídeo',
  },
  es: {
    pause: 'Pausar video del banner',
    play: 'Reproducir video del banner',
    mute: 'Silenciar audio del video',
    unmute: 'Activar audio del video',
  },
  de: {
    pause: 'Banner-Video pausieren',
    play: 'Banner-Video abspielen',
    mute: 'Videoton stummschalten',
    unmute: 'Videoton aktivieren',
  },
};

export function HeroSection({
  language,
  content,
  onNavigate,
}: HeroSectionProps) {
  const [parallaxY, setParallaxY] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const controlLabels = VIDEO_CONTROLS_LABELS[language];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
      return;
    }

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 640);
        setParallaxY(Math.round(y * 0.06 * 10) / 10);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const pillars = [
    {
      id: 'estudos',
      icon: DiamondPillarIcon,
      title: content.pillars.identity.title,
      description: content.pillars.identity.description,
    },
    {
      id: 'guia-aplicacao',
      icon: PlayCircle,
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
      {/* Dark obsidian & metallic gold editorial stage with cinematic banner video */}
      <div className="relative w-full overflow-hidden bg-[#0B0805]">
        {/* Ambient golden studio accent */}
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(0, ${parallaxY * 0.6}px, 0)` }}
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,165,64,0.26)_0%,rgba(165,112,28,0.08)_48%,transparent_72%)] blur-xl will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#090705] via-[#090705]/30 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] md:min-h-[560px] lg:min-h-[600px] xl:min-h-[630px] flex flex-col md:justify-center">
          {/* Editorial Copy Column (left on desktop, top on mobile) */}
          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-11 pb-8 md:py-14 pointer-events-none">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.09, delayChildren: 0.04 },
                },
              }}
              className="max-w-[520px] lg:max-w-[590px] pointer-events-auto"
            >
              {/* Editorial Kicker + Tapering Gold Hairline */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: HERO_EASE },
                  },
                }}
                className="flex items-center gap-4 mb-5"
              >
                <p className="font-editorial text-[0.82rem] sm:text-[0.88rem] tracking-[0.08em] text-[#DFB864]">
                  {content.hero.kicker}
                </p>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: HERO_EASE }}
                  className="hidden sm:block h-[1px] w-20 origin-left gold-rule-gradient shrink-0"
                />
              </motion.div>

              {/* Display Headline — “Ciência, conhecimento e cuidado.” */}
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.68, ease: HERO_EASE },
                  },
                }}
                className="font-display font-normal text-[2.45rem] sm:text-[3.1rem] lg:text-[3.65rem] xl:text-[3.9rem] leading-[1.09] tracking-[-0.012em] text-[#FAF5EB] text-balance"
              >
                <span>
                  {content.hero.headlinePrefix}
                  <em className="italic font-normal text-gold-hero">
                    {content.hero.headlineEmphasis}
                  </em>
                </span>
                <br />
                <span>{content.hero.headlineLineTwo}</span>
              </motion.h1>

              {/* Editorial Deck */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: HERO_EASE },
                  },
                }}
                className="mt-6 font-editorial text-[1.05rem] sm:text-[1.14rem] leading-[1.6] text-[#ECE4D6]/90 max-w-[485px]"
              >
                {content.hero.subtitleLineOne}{' '}
                {content.hero.subtitleLineTwo}
              </motion.p>

              {/* Primary Editorial Action + Quiet Secondary Design Anchor */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: HERO_EASE },
                  },
                }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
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
                  onClick={() => onNavigate('guia-aplicacao')}
                  className="inline-flex min-h-[46px] items-center rounded-lg border border-[#C5932C]/55 bg-[#0B0805]/55 backdrop-blur-[2px] px-5 py-2.5 font-editorial text-[0.95rem] font-medium text-[#EED7A1] transition-colors duration-200 hover:border-[#E8C778] hover:bg-[#1B140E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] whitespace-nowrap cursor-pointer"
                >
                  {content.hero.secondaryCta}
                </button>
              </motion.div>

              {/* Short Gold Hairline & Governance Note */}
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 0.55, ease: HERO_EASE },
                  },
                }}
              >
                <div
                  aria-hidden="true"
                  className="mt-7 mb-3.5 h-[1px] w-16 gold-rule-gradient"
                />
                <p className="font-editorial italic text-[0.88rem] text-[#DDD3C1]/80">
                  {content.hero.footnote}
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Single Responsive Banner Video Stage (below text on mobile, right-anchored cinematic frame on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: HERO_EASE }}
            className="px-5 sm:px-8 pb-10 md:p-0 md:absolute md:inset-y-0 md:right-0 md:w-[56%] lg:w-[57%] xl:w-[58%]"
          >
            <div className="relative aspect-video md:aspect-auto md:h-full w-full overflow-hidden rounded-xl md:rounded-none border border-[#D4AF5A]/30 md:border-0 bg-[#0B0805]">
              {!videoFailed ? (
                <video
                  ref={videoRef}
                  src="/assets/aistudio/gemini_generated_video_3e962165_baa03e05.mp4"
                  poster="/assets/aistudio/banner_0ba25f35.webp"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="auto"
                  aria-label={content.hero.imageAlt}
                  onError={() => setVideoFailed(true)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  style={{
                    transform: `translate3d(0, ${parallaxY}px, 0) scale(1.03)`,
                  }}
                  className="h-full w-full object-cover object-center will-change-transform"
                />
              ) : (
                <img
                  src="/assets/aistudio/banner_0ba25f35.webp"
                  alt={content.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              )}

              {/* Seamless obsidian left & right edge scrims on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-24 lg:w-32 bg-gradient-to-r from-[#0B0805] via-[#0B0805]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#0B0805]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#0B0805]/45 to-transparent"
              />

              {/* Discreet Playback & Audio Controls */}
              {!videoFailed && (
                <div className="absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? controlLabels.pause : controlLabels.play}
                    aria-pressed={!isPlaying}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5932C]/50 bg-[#0D0906]/75 text-[#EBC877] backdrop-blur-xs transition-colors hover:border-[#EBC877] hover:bg-[#19120B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 ml-0.5" strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? controlLabels.unmute : controlLabels.mute}
                    aria-pressed={!isMuted}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5932C]/50 bg-[#0D0906]/75 text-[#EBC877] backdrop-blur-xs transition-colors hover:border-[#EBC877] hover:bg-[#19120B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Crisp Metallic Gold Horizon Rule */}
      <GoldRuleReveal className="h-[2px] w-full gold-border-line" />

      {/* Three Editorial Pillars Band */}
      <div className="w-full bg-gradient-to-b from-[#F5EFE4] to-[#F9F4EB] py-8 sm:py-9 border-b border-[#E5D2AA]/65">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {pillars.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <StaggerItem key={pillar.id} className="h-full">
                  <button
                    type="button"
                    onClick={() => onNavigate(pillar.id)}
                    className="group flex h-full w-full items-center gap-4 sm:gap-5 rounded-xl border border-[#DFC48C] bg-[#FBF7F0] px-5 py-5 text-left shadow-[0_3px_14px_rgba(140,94,20,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5932C] hover:bg-[#FDFBF6] hover:shadow-[0_10px_26px_rgba(140,94,20,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center text-[#B37E1E] transition-transform duration-200 group-hover:scale-105">
                      <IconComponent className="h-9 w-9" strokeWidth={1.35} />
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
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
