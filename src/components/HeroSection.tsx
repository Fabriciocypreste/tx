import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ChevronDown, PlayCircle } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { getHeroScrollytellingContent } from '../data/heroScrollytellingData';
import type { LanguageCode, SiteContent } from '../data/translations';
import {
  DESKTOP_FRAME_COUNT,
  HERO_POSTER_END,
  HERO_POSTER_START,
  MOBILE_FRAME_COUNT,
  buildPreloadPriorityOrder,
  computeCanvasCoverRect,
  findNearestLoadedFrameIndex,
  getActScrollProgressTarget,
  getActiveActIndex,
  getFrameUrl,
  progressToFrameIndex,
  shouldUseStaticFallback,
  type FrameVariant,
} from '../utils/scrollytellingEngine';
import { DiamondPillarIcon, ShieldPillarIcon } from './Icons';
import { GoldRuleReveal, StaggerGroup, StaggerItem } from './Reveal';

interface HeroSectionProps {
  language: LanguageCode;
  content: SiteContent;
  onNavigate: (sectionId: string) => void;
}

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

function detectStaticFallback(): boolean {
  if (typeof window === 'undefined') return false;
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const navWithConn = navigator as Navigator & {
    connection?: NetworkInfoLike;
  };
  return shouldUseStaticFallback({
    prefersReducedMotion,
    saveData: navWithConn.connection?.saveData,
    effectiveType: navWithConn.connection?.effectiveType,
  });
}

function detectFrameVariant(): FrameVariant {
  if (typeof window === 'undefined') return 'desktop';
  return window.innerWidth < 768 ? 'mobile' : 'desktop';
}

export function HeroSection({
  language,
  content,
  onNavigate,
}: HeroSectionProps) {
  const [staticFallback, setStaticFallback] = useState<boolean>(
    detectStaticFallback
  );
  const [frameVariant, setFrameVariant] =
    useState<FrameVariant>(detectFrameVariant);
  const [activeAct, setActiveAct] = useState<0 | 1 | 2 | 3>(0);
  const [canvasReady, setCanvasReady] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const loadedMaskRef = useRef<boolean[]>([]);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);

  const scrolly = getHeroScrollytellingContent(language);
  const totalFrames =
    frameVariant === 'desktop' ? DESKTOP_FRAME_COUNT : MOBILE_FRAME_COUNT;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.35,
  });

  // Subtle cinema camera breathing synchronized with frame scrubbing
  const canvasScale = useTransform(
    smoothProgress,
    [0, 0.38, 0.72, 1],
    [1.0, 1.055, 1.03, 1.0]
  );
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.22, 0.34, 0.24]);
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.08, 0.15], [1, 1, 0]);

  // 4-Act Editorial Typography Choreography (0% -> 25% -> 52% -> 78% -> 100%)
  const act0Opacity = useTransform(smoothProgress, [0, 0.19, 0.26], [1, 1, 0]);
  const act0Y = useTransform(smoothProgress, [0, 0.19, 0.26], [0, 0, -22]);

  const act1Opacity = useTransform(
    smoothProgress,
    [0.22, 0.29, 0.46, 0.54],
    [0, 1, 1, 0]
  );
  const act1Y = useTransform(
    smoothProgress,
    [0.22, 0.29, 0.46, 0.54],
    [24, 0, 0, -22]
  );

  const act2Opacity = useTransform(
    smoothProgress,
    [0.5, 0.57, 0.73, 0.8],
    [0, 1, 1, 0]
  );
  const act2Y = useTransform(
    smoothProgress,
    [0.5, 0.57, 0.73, 0.8],
    [24, 0, 0, -22]
  );

  const act3Opacity = useTransform(smoothProgress, [0.76, 0.84, 1], [0, 1, 1]);
  const act3Y = useTransform(smoothProgress, [0.76, 0.84, 1], [24, 0, 0]);

  const drawFrameOnCanvas = useCallback((desiredIndex: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resolvedIndex = findNearestLoadedFrameIndex(
      desiredIndex,
      loadedMaskRef.current
    );
    if (resolvedIndex < 0) return;
    if (!force && resolvedIndex === lastDrawnFrameRef.current) return;

    const img = imagesRef.current[resolvedIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const rect = computeCanvasCoverRect(
      width,
      height,
      img.naturalWidth,
      img.naturalHeight,
      0.5,
      0.5
    );

    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, rect.drawX, rect.drawY, rect.drawWidth, rect.drawHeight);

    lastDrawnFrameRef.current = resolvedIndex;
    setCanvasReady((prev) => (prev ? prev : true));
  }, []);

  // Listen to reduced-motion changes and viewport breakpoint changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => setStaticFallback(detectStaticFallback());
    mq.addEventListener('change', handleMotionChange);

    let resizeTimer = 0;
    const handleWindowResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextVariant = detectFrameVariant();
        setFrameVariant((prev) => (prev === nextVariant ? prev : nextVariant));
      }, 180);
    };
    window.addEventListener('resize', handleWindowResize, { passive: true });

    return () => {
      mq.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', handleWindowResize);
      window.clearTimeout(resizeTimer);
    };
  }, []);

  // Size HiDPI canvas cleanly via ResizeObserver (devicePixelRatio capped at 2)
  useEffect(() => {
    if (staticFallback) return;
    const container = canvasContainerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const syncCanvasSize = () => {
      const bounds = container.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.round(bounds.width * dpr);
      const nextHeight = Math.round(bounds.height * dpr);
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        drawFrameOnCanvas(targetFrameRef.current, true);
      }
    };

    syncCanvasSize();
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [staticFallback, drawFrameOnCanvas]);

  // Two-Wave Priority Preloader: Wave 1 (12 anchors) -> Wave 2 (intermediate frames)
  useEffect(() => {
    if (staticFallback) return;

    let cancelled = false;
    const order = buildPreloadPriorityOrder(totalFrames, 12);
    imagesRef.current = new Array<HTMLImageElement | null>(totalFrames).fill(null);
    loadedMaskRef.current = new Array<boolean>(totalFrames).fill(false);
    lastDrawnFrameRef.current = -1;
    setCanvasReady(false);

    const MAX_CONCURRENT = 6;
    let cursor = 0;

    const loadNext = () => {
      if (cancelled || cursor >= order.length) return;
      const frameIndex = order[cursor];
      cursor += 1;

      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(frameIndex, frameVariant);
      imagesRef.current[frameIndex] = img;

      const handleDone = (loaded: boolean) => {
        if (cancelled) return;
        if (loaded) {
          loadedMaskRef.current[frameIndex] = true;
          const desired = targetFrameRef.current;
          const currentlyDisplayed = lastDrawnFrameRef.current;
          if (
            currentlyDisplayed < 0 ||
            Math.abs(frameIndex - desired) <
              Math.abs(currentlyDisplayed - desired)
          ) {
            drawFrameOnCanvas(desired, true);
          }
        }
        loadNext();
      };

      img.onload = () => handleDone(true);
      img.onerror = () => handleDone(false);
    };

    for (let i = 0; i < Math.min(MAX_CONCURRENT, order.length); i += 1) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [staticFallback, frameVariant, totalFrames, drawFrameOnCanvas]);

  // Scrub Canvas & active chapter indicator on smooth scroll progress changes
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (staticFallback) return;
    const frameIndex = progressToFrameIndex(latest, totalFrames);
    targetFrameRef.current = frameIndex;
    drawFrameOnCanvas(frameIndex);

    const nextAct = getActiveActIndex(latest);
    setActiveAct((prev) => (prev === nextAct ? prev : nextAct));
  });

  const handleJumpToAct = useCallback((actIndex: 0 | 1 | 2 | 3) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(
      1,
      track.offsetHeight - window.innerHeight
    );
    const targetProgress = getActScrollProgressTarget(actIndex);
    const targetY = trackTop + scrollableDistance * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  const pillars = useMemo(
    () => [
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
    ],
    [content.pillars]
  );

  const [act0, act1, act2, act3] = scrolly.acts;

  return (
    <section id="inicio" className="relative w-full">
      {staticFallback ? (
        /* Static Accessible / Low-Bandwidth Hero Fallback */
        <div className="relative w-full overflow-hidden bg-[#0B0805]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,165,64,0.22)_0%,rgba(165,112,28,0.06)_48%,transparent_72%)] blur-xl"
          />
          <div className="relative mx-auto max-w-[1440px] md:min-h-[560px] lg:min-h-[600px] flex flex-col md:justify-center">
            <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-11 pb-8 md:py-14">
              <div className="max-w-[540px]">
                <div className="flex items-center gap-4 mb-5">
                  <p className="font-editorial text-[0.82rem] sm:text-[0.88rem] tracking-[0.08em] text-[#DFB864]">
                    {content.hero.kicker}
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-[1px] w-20 gold-rule-gradient shrink-0"
                  />
                </div>
                <h1 className="font-display font-normal text-[2.45rem] sm:text-[3.1rem] lg:text-[3.65rem] leading-[1.09] tracking-[-0.012em] text-[#FAF5EB] text-balance">
                  <span>
                    {content.hero.headlinePrefix}
                    <em className="italic font-normal text-gold-hero">
                      {content.hero.headlineEmphasis}
                    </em>
                  </span>
                  <br />
                  <span>{content.hero.headlineLineTwo}</span>
                </h1>
                <p className="mt-6 font-editorial text-[1.05rem] sm:text-[1.14rem] leading-[1.6] text-[#ECE4D6]/90 max-w-[485px]">
                  {content.hero.subtitleLineOne} {content.hero.subtitleLineTwo}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('tirzepatida')}
                    className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#C5932C] px-6 py-2.5 font-editorial text-[0.96rem] font-semibold text-[#110C08] transition-colors hover:bg-[#D9A944] whitespace-nowrap cursor-pointer"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('guia-aplicacao')}
                    className="inline-flex min-h-[46px] items-center rounded-lg border border-[#C5932C]/55 bg-[#0B0805]/65 px-5 py-2.5 font-editorial text-[0.95rem] font-medium text-[#EED7A1] transition-colors hover:border-[#E8C778] hover:bg-[#1B140E] whitespace-nowrap cursor-pointer"
                  >
                    {content.hero.secondaryCta}
                  </button>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-7 mb-3.5 h-[1px] w-16 gold-rule-gradient"
                />
                <p className="font-editorial italic text-[0.88rem] text-[#DDD3C1]/80">
                  {content.hero.footnote}
                </p>
              </div>
            </div>

            <div className="px-5 sm:px-8 pb-10 md:p-0 md:absolute md:inset-y-0 md:right-0 md:w-[57%]">
              <div className="relative aspect-video md:aspect-auto md:h-full w-full overflow-hidden rounded-xl md:rounded-none border border-[#D4AF5A]/30 md:border-0 bg-[#0B0805]">
                <img
                  src={HERO_POSTER_END}
                  alt={content.hero.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#0B0805] via-[#0B0805]/70 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Apple-Style Scroll-Linked Canvas Scrollytelling Track (NO overflow-hidden on track!) */
        <div
          ref={trackRef}
          data-scrollytelling-track="hero"
          className="relative h-[240vh] md:h-[360vh] w-full bg-[#0B0805]"
        >
          {/* Sticky Viewport Stage pinned directly beneath Header (68px mobile / 78px desktop) */}
          <div className="sticky top-[68px] lg:top-[78px] h-[calc(100svh-68px)] lg:h-[calc(100svh-78px)] min-h-[540px] w-full overflow-hidden bg-[#0B0805]">
            {/* Ambient Breathing Studio Gold Glow */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: glowOpacity }}
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(218,165,64,0.85)_0%,rgba(165,112,28,0.22)_48%,transparent_72%)] blur-2xl"
            />

            {/* Right-Anchored Desktop / Lower-Half Mobile Scrollytelling Canvas Stage */}
            <motion.div
              style={{ scale: canvasScale }}
              className="absolute inset-x-0 bottom-0 h-[52%] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[56%] lg:w-[57%] xl:w-[58%] will-change-transform"
            >
              <div
                ref={canvasContainerRef}
                className="relative h-full w-full bg-[#0B0805]"
              >
                {/* Instant LCP Opening Poster (visible immediately until Canvas frame 0 paints) */}
                <img
                  src={HERO_POSTER_START}
                  alt={content.hero.imageAlt}
                  fetchPriority="high"
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200 ${
                    canvasReady ? 'opacity-0' : 'opacity-100'
                  }`}
                />

                {/* HiDPI Scroll-Scrubbed HTML5 Canvas */}
                <canvas
                  ref={canvasRef}
                  aria-label={content.hero.imageAlt}
                  role="img"
                  className="absolute inset-0 h-full w-full block"
                />

                {/* Seamless Obsidian Vignettes melting product canvas into editorial space */}
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-40 lg:w-52 bg-gradient-to-r from-[#0B0805] via-[#0B0805]/85 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0B0805]/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="md:hidden pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B0805] via-[#0B0805]/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0805] via-[#0B0805]/60 to-transparent"
                />
              </div>
            </motion.div>

            {/* Editorial Narrative Stage (Left Column on Desktop, Upper Stage on Mobile) */}
            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1380px] flex-col justify-between px-5 sm:px-8 lg:px-10 pt-7 pb-5 sm:pt-10 sm:pb-7 md:py-10 pointer-events-none">
              {/* Synchronized 4-Act Typography Stack */}
              <div className="relative flex-1 flex items-start md:items-center">
                <div className="relative w-full max-w-[440px] lg:max-w-[475px] xl:max-w-[495px] min-h-[245px] sm:min-h-[290px] md:min-h-[360px]">
                  {/* ACT 01 · 0% – 25%: Opening Brand Motto */}
                  <motion.div
                    style={{ opacity: act0Opacity, y: act0Y }}
                    aria-hidden={activeAct !== 0}
                    className={`absolute inset-x-0 top-0 md:top-1/2 md:-translate-y-1/2 ${
                      activeAct === 0 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-3.5 sm:mb-5">
                      <p className="font-editorial text-[0.78rem] sm:text-[0.86rem] tracking-[0.08em] text-[#DFB864]">
                        {act0.kicker}
                      </p>
                      <span
                        aria-hidden="true"
                        className="hidden sm:block h-[1px] w-20 gold-rule-gradient shrink-0"
                      />
                    </div>
                    <h1 className="font-display font-normal text-[2.2rem] sm:text-[2.95rem] lg:text-[3.5rem] xl:text-[3.8rem] leading-[1.08] tracking-[-0.012em] text-[#FAF5EB] text-balance">
                      <span>
                        {content.hero.headlinePrefix}
                        <em className="italic font-normal text-gold-hero">
                          {content.hero.headlineEmphasis}
                        </em>
                      </span>
                      <br />
                      <span>{content.hero.headlineLineTwo}</span>
                    </h1>
                    <p className="mt-4 sm:mt-6 font-editorial text-[0.98rem] sm:text-[1.1rem] leading-[1.58] text-[#ECE4D6]/90 max-w-[450px]">
                      {act0.body}
                    </p>

                    {/* Subtle Scroll Cue fading out after 10% */}
                    <motion.div
                      style={{ opacity: scrollCueOpacity }}
                      className="mt-6 sm:mt-8 inline-flex items-center gap-2.5 text-[#DFB864]"
                    >
                      <span className="font-mono-tabular text-[0.74rem] tracking-[0.08em] uppercase">
                        {scrolly.scrollCueLabel}
                      </span>
                      <motion.span
                        animate={{ y: [0, 4, 0] }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        aria-hidden="true"
                      >
                        <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
                      </motion.span>
                    </motion.div>
                  </motion.div>

                  {/* ACT 02 · 25% – 52%: Dual GIP + GLP-1 Mechanism */}
                  <motion.div
                    style={{ opacity: act1Opacity, y: act1Y }}
                    aria-hidden={activeAct !== 1}
                    className={`absolute inset-x-0 top-0 md:top-1/2 md:-translate-y-1/2 ${
                      activeAct === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <p className="font-mono-tabular text-[0.76rem] sm:text-[0.82rem] tracking-[0.08em] text-[#DFB864] mb-3.5 sm:mb-4">
                      {act1.kicker}
                    </p>
                    <h2 className="font-display font-normal text-[1.95rem] sm:text-[2.6rem] lg:text-[2.95rem] xl:text-[3.1rem] leading-[1.1] tracking-[-0.012em] text-[#FAF5EB] text-balance">
                      {act1.headline}
                    </h2>
                    <p className="mt-4 sm:mt-5 font-editorial text-[0.98rem] sm:text-[1.08rem] leading-[1.6] text-[#ECE4D6]/90 max-w-[450px]">
                      {act1.body}
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#C5932C]/30 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-[0.76rem] text-[#DFB864]">
                      <span>{act1.metaLeft}</span>
                      <span aria-hidden="true" className="text-[#C5932C]/60">
                        ·
                      </span>
                      <span className="text-[#D7CEBE]">{act1.metaRight}</span>
                    </div>
                  </motion.div>

                  {/* ACT 03 · 52% – 78%: Published Evidence & Clinical Oversight */}
                  <motion.div
                    style={{ opacity: act2Opacity, y: act2Y }}
                    aria-hidden={activeAct !== 2}
                    className={`absolute inset-x-0 top-0 md:top-1/2 md:-translate-y-1/2 ${
                      activeAct === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <p className="font-mono-tabular text-[0.76rem] sm:text-[0.82rem] tracking-[0.08em] text-[#DFB864] mb-3.5 sm:mb-4">
                      {act2.kicker}
                    </p>
                    <h2 className="font-display font-normal text-[1.95rem] sm:text-[2.6rem] lg:text-[2.95rem] xl:text-[3.1rem] leading-[1.1] tracking-[-0.012em] text-[#FAF5EB] text-balance">
                      {act2.headline}
                    </h2>
                    <p className="mt-4 sm:mt-5 font-editorial text-[0.98rem] sm:text-[1.08rem] leading-[1.6] text-[#ECE4D6]/90 max-w-[450px]">
                      {act2.body}
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#C5932C]/30 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-[0.76rem] text-[#DFB864]">
                      <span>{act2.metaLeft}</span>
                      <span aria-hidden="true" className="text-[#C5932C]/60">
                        ·
                      </span>
                      <span className="text-[#D7CEBE]">{act2.metaRight}</span>
                    </div>
                  </motion.div>

                  {/* ACT 04 · 78% – 100%: Final State + Primary & Secondary CTAs */}
                  <motion.div
                    style={{ opacity: act3Opacity, y: act3Y }}
                    aria-hidden={activeAct !== 3}
                    className={`absolute inset-x-0 top-0 md:top-1/2 md:-translate-y-1/2 ${
                      activeAct === 3 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <p className="font-mono-tabular text-[0.76rem] sm:text-[0.82rem] tracking-[0.08em] text-[#DFB864] mb-3.5 sm:mb-4">
                      {act3.kicker}
                    </p>
                    <h2 className="font-display font-normal text-[1.95rem] sm:text-[2.6rem] lg:text-[2.95rem] xl:text-[3.1rem] leading-[1.1] tracking-[-0.012em] text-[#FAF5EB] text-balance">
                      {act3.headline}
                    </h2>
                    <p className="mt-4 sm:mt-5 font-editorial text-[0.96rem] sm:text-[1.06rem] leading-[1.58] text-[#ECE4D6]/90 max-w-[450px]">
                      {act3.body}
                    </p>

                    <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('tirzepatida')}
                        className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#C5932C] px-5 sm:px-6 py-2.5 font-editorial text-[0.94rem] sm:text-[0.96rem] font-semibold text-[#110C08] transition-all duration-200 hover:bg-[#D9A944] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0805] whitespace-nowrap cursor-pointer"
                      >
                        <span>{content.hero.primaryCta}</span>
                        <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate('guia-aplicacao')}
                        className="inline-flex min-h-[46px] items-center rounded-lg border border-[#C5932C]/55 bg-[#0B0805]/65 backdrop-blur-xs px-5 py-2.5 font-editorial text-[0.93rem] sm:text-[0.95rem] font-medium text-[#EED7A1] transition-colors duration-200 hover:border-[#E8C778] hover:bg-[#1B140E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] whitespace-nowrap cursor-pointer"
                      >
                        {content.hero.secondaryCta}
                      </button>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-6 mb-2.5 h-[1px] w-16 gold-rule-gradient"
                    />
                    <p className="font-editorial italic text-[0.84rem] sm:text-[0.88rem] text-[#DDD3C1]/80">
                      {content.hero.footnote}
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Quiet Editorial Chapter Progress Dock */}
              <div className="pointer-events-auto flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between gap-4">
                  <nav
                    aria-label={scrolly.chaptersNavAriaLabel}
                    className="flex flex-wrap items-center gap-1.5 sm:gap-2"
                  >
                    {scrolly.acts.map((act, idx) => {
                      const actIndex = idx as 0 | 1 | 2 | 3;
                      const isCurrent = activeAct === actIndex;
                      return (
                        <button
                          key={act.id}
                          type="button"
                          onClick={() => handleJumpToAct(actIndex)}
                          aria-current={isCurrent ? 'step' : undefined}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono-tabular text-[0.72rem] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] cursor-pointer ${
                            isCurrent
                              ? 'bg-[#C5932C]/20 text-[#EBC877] border border-[#C5932C]/55'
                              : 'text-[#BFA988]/80 hover:text-[#FAF5EB] border border-transparent'
                          }`}
                        >
                          <span>{act.chapterNum}</span>
                          <span className="hidden sm:inline font-editorial text-[0.8rem]">
                            {act.chapterShortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </nav>

                  <button
                    type="button"
                    onClick={() => onNavigate('tirzepatida')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#C5932C]/35 bg-[#120D09]/80 px-3 py-1.5 font-editorial text-[0.82rem] text-[#EED7A1] transition-colors hover:border-[#EBC877] hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C778] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{scrolly.skipIntroLabel}</span>
                    <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                {/* Hairline Continuous Scroll Progress Track */}
                <div
                  aria-label={scrolly.progressLabel}
                  className="h-[2px] w-full overflow-hidden bg-[#C5932C]/20"
                >
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#8C5E14] via-[#DFB864] to-[#F5DC9B]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Crisp Metallic Gold Horizon Rule */}
      <GoldRuleReveal className="h-[2px] w-full gold-border-line" />

      {/* Three Editorial Pillars Band (revealed seamlessly on unpin) */}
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
