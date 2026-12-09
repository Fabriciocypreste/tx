import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Maximize2,
  Pause,
  Play,
  QrCode,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Stethoscope,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import QRCode from 'qrcode';
import type {
  ApplicationTutorialsContent,
  RotationZoneId,
  TutorialModuleId,
} from '../data/applicationTutorialsData';
import type { LanguageCode } from '../data/translations';
import {
  buildQrDeepLinkUrl,
  computeTutorialProgressPercent,
  getNextRotationZone,
} from '../utils/presentationLogic';
import { EDITORIAL_MEDIA } from './editorialMedia';
import { GoldRuleReveal, Reveal, StaggerGroup, StaggerItem } from './Reveal';

interface ApplicationTutorialsSectionProps {
  language: LanguageCode;
  tutorials: ApplicationTutorialsContent;
  arrivedViaQr: boolean;
}

const STEP_ADVANCE_MS = 5500;

export function ApplicationTutorialsSection({
  language,
  tutorials,
  arrivedViaQr,
}: ApplicationTutorialsSectionProps) {
  const [activeModuleId, setActiveModuleId] =
    useState<TutorialModuleId>('injector-pen');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeZoneId, setActiveZoneId] = useState<RotationZoneId>('abdomen');
  const [simulatedWeek, setSimulatedWeek] = useState<number>(1);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [qrModalOpen, setQrModalOpen] = useState<boolean>(false);

  const activeModule =
    tutorials.modules.find((mod) => mod.id === activeModuleId) ??
    tutorials.modules[0];
  const safeStepIndex = Math.min(activeStepIndex, activeModule.steps.length - 1);
  const activeStep = activeModule.steps[safeStepIndex] ?? activeModule.steps[0];
  const progressPercent = computeTutorialProgressPercent(
    safeStepIndex,
    activeModule.steps.length
  );

  const activeZone =
    tutorials.rotationPlanner.zones.find((z) => z.id === activeZoneId) ??
    tutorials.rotationPlanner.zones[0];

  const qrDeepLinkUrl = useMemo(() => {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://tz15-editorial.example';
    return buildQrDeepLinkUrl(origin, language);
  }, [language]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(qrDeepLinkUrl, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#140F0B',
        light: '#FAF5EB',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [qrDeepLinkUrl]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev + 1 >= activeModule.steps.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeModule.steps.length]);

  useEffect(() => {
    if (!qrModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setQrModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrModalOpen]);

  const handleSelectModule = (moduleId: TutorialModuleId) => {
    setActiveModuleId(moduleId);
    setActiveStepIndex(0);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (safeStepIndex >= activeModule.steps.length - 1 && !isPlaying) {
      setActiveStepIndex(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handlePrevStep = () => {
    setActiveStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextStep = () => {
    setActiveStepIndex((prev) =>
      Math.min(activeModule.steps.length - 1, prev + 1)
    );
  };

  const handleRestart = () => {
    setActiveStepIndex(0);
    setIsPlaying(true);
  };

  const handleSimulateNextWeek = () => {
    setActiveZoneId((prev) => getNextRotationZone(prev));
    setSimulatedWeek((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  const handleSelectZoneHotspot = (zoneId: RotationZoneId, stepIdx: number) => {
    setActiveZoneId(zoneId);
    if (activeModuleId === 'site-rotation') {
      setActiveStepIndex(stepIdx);
      setIsPlaying(false);
    }
  };

  const handleCopyQrLink = async () => {
    try {
      await navigator.clipboard.writeText(qrDeepLinkUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  return (
    <section
      id="guia-aplicacao"
      className="scroll-mt-24 w-full bg-[#FBF7F0] text-[#1C1611] py-18 sm:py-22 lg:py-26 border-b border-[#E5D2AA]/70"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-12 lg:space-y-14">
        {/* Section Header + 3-Module Switcher */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-[0.8rem] font-medium tracking-[0.04em] text-[#8C5E14]">
              {tutorials.indexLabel}
            </p>
            <h2 className="mt-3 font-display font-medium text-[2.05rem] sm:text-[2.5rem] leading-[1.14] text-[#1C1611] text-balance">
              {tutorials.title}
            </h2>
            <p className="mt-3.5 font-editorial text-[1.03rem] leading-[1.66] text-[#4E4337]">
              {tutorials.lead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={tutorials.playerLabels.modulesTablistLabel}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#DFC48C] bg-[#F2E9D9] p-1.5 self-start lg:self-end"
          >
            {tutorials.modules.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectModule(mod.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 font-editorial text-[0.9rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                    isSelected
                      ? 'bg-[#140F0B] text-[#EBC877] shadow-xs'
                      : 'text-[#3F352B] hover:text-[#1C1611] hover:bg-[#E7DAC2]'
                  }`}
                >
                  {mod.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        <GoldRuleReveal className="h-px w-full bg-gradient-to-r from-[#C5932C]/70 via-[#DFC48C]/60 to-transparent" />

        {/* Optional QR Deep-Link Arrival Confirmation */}
        {arrivedViaQr && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-[#C5932C] bg-[#140F0B] px-5 py-3.5 text-[#EBC877]"
          >
            <QrCode className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <p className="font-editorial text-[0.92rem]">
              {tutorials.qrArrivalNotice}
            </p>
          </div>
        )}

        {/* Post-Prescription Medical Governance Notice */}
        <Reveal delayMs={40}>
          <div
            role="note"
            className="rounded-xl border border-[#C5932C]/60 bg-[#F4EAD6]/70 px-6 py-5"
          >
            <div className="flex items-start gap-3.5">
              <Stethoscope
                className="h-5 w-5 text-[#8C5E14] shrink-0 mt-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display font-semibold text-[1.02rem] text-[#1C1611]">
                  {tutorials.postPrescriptionBannerTitle}
                </h3>
                <p className="mt-1 font-editorial text-[0.92rem] leading-[1.6] text-[#3A2E22]">
                  {tutorials.postPrescriptionBannerBody}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Main 12-Column Interactive Video Tutorial Theatre + Step Index */}
        <div
          role="tabpanel"
          aria-label={activeModule.title}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left 7 cols: Obsidian Guided Video Theatre */}
          <Reveal
            variant="scale"
            className="lg:col-span-7 flex flex-col overflow-hidden rounded-xl border border-[#C5932C]/45 bg-[#120D09] text-[#FAF5EB] shadow-[0_18px_46px_rgba(17,12,8,0.16)]"
          >
            {/* 16:9 Cinema Frame */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#090705]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeModule.id}
                  src={EDITORIAL_MEDIA[activeModule.imageKey]}
                  alt={activeModule.imageAlt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{
                    opacity: 1,
                    scale: isPlaying ? 1.055 : 1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.35 },
                    scale: { duration: isPlaying ? 5.2 : 0.6, ease: 'easeOut' },
                  }}
                  className="h-full w-full object-cover object-center select-none will-change-transform"
                />
              </AnimatePresence>

              {/* Top & Bottom Cinema Contrast Scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#090705]/85 via-[#090705]/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090705] via-[#090705]/80 to-transparent"
              />

              {/* Interactive Anatomical Hotspots when Site Rotation Module is active */}
              {activeModule.id === 'site-rotation' &&
                tutorials.rotationPlanner.zones.map((zone, idx) => {
                  const isZoneSelected =
                    safeStepIndex === idx || activeZoneId === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => handleSelectZoneHotspot(zone.id, idx)}
                      aria-label={`${zone.code} — ${zone.title}`}
                      aria-pressed={isZoneSelected}
                      style={{ top: zone.hotspot.top, left: zone.hotspot.left }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full border font-mono-tabular text-[0.72rem] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB] cursor-pointer ${
                        isZoneSelected
                          ? 'scale-110 border-[#FAF5EB] bg-[#C5932C] text-[#110C08] shadow-[0_0_20px_rgba(223,184,100,0.65)]'
                          : 'border-[#DFB864]/80 bg-[#140F0B]/85 text-[#EBC877] hover:scale-105'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </button>
                  );
                })}

              {/* Top Meta Strip */}
              <div className="absolute top-3.5 inset-x-4 sm:top-4 sm:inset-x-5 z-10 flex flex-wrap items-center justify-between gap-2 text-[0.74rem] font-mono-tabular">
                <span className="text-[#EBC877]">
                  {activeModule.code} · {activeModule.durationLabel}
                </span>
                <span className="text-[#E6DDD0]">
                  {tutorials.playerLabels.stepOfLabel} {activeStep.stepNumber} / 0
                  {activeModule.steps.length}
                </span>
              </div>

              {/* Synchronized Editorial Video Caption Overlay */}
              <div className="absolute bottom-3.5 inset-x-4 sm:bottom-5 sm:inset-x-6 z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeModule.id}-${activeStep.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-mono-tabular text-[0.72rem] tracking-[0.05em] text-[#DFB864]">
                      {activeStep.timestamp} · {activeStep.stepNumber}
                    </p>
                    <h3 className="mt-1 font-display font-medium text-[1.22rem] sm:text-[1.48rem] leading-snug text-[#FAF5EB]">
                      {activeStep.title}
                    </h3>
                    <p className="mt-1.5 font-editorial text-[0.9rem] sm:text-[0.96rem] leading-[1.55] text-[#EFE7DA] max-w-[64ch]">
                      {activeStep.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Interactive Timeline & Playback Controls Dock */}
            <div className="border-t border-[#C5932C]/25 bg-[#16100B] px-5 py-4 sm:px-6 space-y-4">
              {/* Segmented Chapter Scrubber */}
              <div
                role="group"
                aria-label={tutorials.playerLabels.timelineAriaLabel}
                className="grid gap-1.5"
                style={{
                  gridTemplateColumns: `repeat(${activeModule.steps.length}, minmax(0, 1fr))`,
                }}
              >
                {activeModule.steps.map((step, idx) => {
                  const isCompletedOrCurrent = idx <= safeStepIndex;
                  const isCurrent = idx === safeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setActiveStepIndex(idx);
                        setIsPlaying(false);
                      }}
                      aria-label={`${step.stepNumber} — ${step.title}`}
                      aria-current={isCurrent ? 'step' : undefined}
                      className="group py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] rounded-xs cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 w-full rounded-full transition-colors duration-200 ${
                          isCurrent
                            ? 'bg-[#EBC877]'
                            : isCompletedOrCurrent
                            ? 'bg-[#C5932C]/80'
                            : 'bg-[#35291E] group-hover:bg-[#5A452E]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Controls Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C5932C] px-4 py-2 font-editorial text-[0.88rem] font-semibold text-[#110C08] transition-colors hover:bg-[#DFB864] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB] whitespace-nowrap cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>{tutorials.playerLabels.pause}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>{tutorials.playerLabels.play}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={safeStepIndex === 0}
                    aria-label={tutorials.playerLabels.prevStep}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5932C]/40 bg-[#1C140E] text-[#EBC877] transition-colors hover:border-[#EBC877] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                  >
                    <SkipBack className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={safeStepIndex >= activeModule.steps.length - 1}
                    aria-label={tutorials.playerLabels.nextStep}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5932C]/40 bg-[#1C140E] text-[#EBC877] transition-colors hover:border-[#EBC877] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label={tutorials.playerLabels.restart}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5932C]/40 bg-[#1C140E] text-[#D7CEBE] transition-colors hover:border-[#EBC877] hover:text-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-3 font-mono-tabular text-[0.76rem] text-[#CFC4B2]">
                  <span>
                    {activeStep.timestamp} / {activeModule.durationLabel}
                  </span>
                  <span aria-hidden="true" className="text-[#C5932C]/60">
                    ·
                  </span>
                  <span className="text-[#EBC877]">{progressPercent}%</span>
                </div>
              </div>
            </div>

            {/* Synchronized Clinical Tip Footer */}
            <div className="mt-auto border-t border-[#C5932C]/20 bg-[#120D09] px-5 py-4 sm:px-6">
              <p className="font-mono-tabular text-[0.72rem] tracking-[0.04em] text-[#DFB864]">
                {tutorials.playerLabels.clinicalTipLabel}
              </p>
              <p className="mt-1 font-editorial text-[0.91rem] leading-[1.58] text-[#E6DDD0]">
                {activeStep.clinicalTip}
              </p>
            </div>
          </Reveal>

          {/* Right 5 cols: Synchronized Step-by-Step Guide List */}
          <Reveal
            delayMs={70}
            className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DFC48C] bg-white p-6 sm:p-7 shadow-[0_6px_22px_rgba(140,94,20,0.05)]"
          >
            <div>
              <p className="font-mono-tabular text-[0.74rem] font-medium text-[#8C5E14]">
                {activeModule.code} · {activeModule.durationLabel}
              </p>
              <h3 className="mt-1.5 font-display font-semibold text-[1.42rem] leading-snug text-[#1C1611]">
                {activeModule.title}
              </h3>
              <p className="mt-2 font-editorial text-[0.93rem] leading-[1.58] text-[#4E4337]">
                {activeModule.subtitle}
              </p>

              <ol className="mt-6 space-y-2.5">
                {activeModule.steps.map((step, idx) => {
                  const isCurrent = idx === safeStepIndex;
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStepIndex(idx);
                          setIsPlaying(false);
                        }}
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`w-full rounded-lg border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                          isCurrent
                            ? 'border-[#C5932C] bg-[#FBF6EC] shadow-[0_4px_14px_rgba(140,94,20,0.08)]'
                            : 'border-[#EAE0CC] bg-[#FDFBF7] hover:border-[#DFC48C]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="flex items-baseline gap-2.5 min-w-0">
                            <span
                              className={`font-mono-tabular text-[0.74rem] font-semibold shrink-0 ${
                                isCurrent ? 'text-[#8C5E14]' : 'text-[#8D7D69]'
                              }`}
                            >
                              {step.stepNumber}.
                            </span>
                            <span className="font-display font-semibold text-[0.98rem] leading-snug text-[#1C1611]">
                              {step.title}
                            </span>
                          </span>
                          <span className="font-mono-tabular text-[0.72rem] text-[#8C5E14] shrink-0">
                            {step.timestamp}
                          </span>
                        </div>
                        {isCurrent && (
                          <p className="mt-2 pl-6 font-editorial text-[0.87rem] leading-[1.54] text-[#4E4337]">
                            {step.caption}
                          </p>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6D5B3] flex items-start gap-2.5">
              <ShieldCheck
                className="h-4 w-4 text-[#8C5E14] shrink-0 mt-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <p className="font-editorial italic text-[0.88rem] leading-[1.52] text-[#3F352B]">
                {activeModule.keyTakeaway}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Lower 12-Col Companion Row: Subcutaneous Rotation Planner + Packaging QR Code Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 cols: Interactive Rotation Planner + Sharps Quick Checklist */}
          <Reveal className="lg:col-span-7 flex flex-col justify-between gap-6">
            {/* Rotation Planner Card */}
            <div className="rounded-xl border border-[#DFC48C] bg-white p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8D9BA]">
                <div>
                  <p className="font-mono-tabular text-[0.75rem] font-medium text-[#8C5E14]">
                    {tutorials.rotationPlanner.kicker}
                  </p>
                  <h3 className="mt-1.5 font-display font-semibold text-[1.35rem] leading-snug text-[#1C1611]">
                    {tutorials.rotationPlanner.title}
                  </h3>
                  <p className="mt-1.5 font-editorial text-[0.91rem] leading-[1.55] text-[#4E4337] max-w-xl">
                    {tutorials.rotationPlanner.lead}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateNextWeek}
                  className="inline-flex min-h-[40px] items-center gap-2 self-start sm:self-end rounded-lg border border-[#C5932C] bg-[#FBF6EC] px-4 py-2 font-editorial text-[0.86rem] font-medium text-[#1C1611] transition-colors hover:bg-[#F1E5CE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-[#8C5E14]" strokeWidth={2} aria-hidden="true" />
                  <span>{tutorials.rotationPlanner.simulateWeekLabel}</span>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tutorials.rotationPlanner.zones.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      aria-pressed={isActive}
                      className={`rounded-lg border p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68327] cursor-pointer ${
                        isActive
                          ? 'border-[#C5932C] bg-[#140F0B] text-[#FAF5EB]'
                          : 'border-[#E6D5B3] bg-[#FBF7F0] text-[#1C1611] hover:border-[#C5932C]/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono-tabular text-[0.72rem] font-semibold ${
                            isActive ? 'text-[#EBC877]' : 'text-[#8C5E14]'
                          }`}
                        >
                          {zone.code}
                        </span>
                        {isActive && (
                          <span className="font-mono-tabular text-[0.7rem] text-[#DFB864]">
                            {tutorials.rotationPlanner.weekPrefix} {simulatedWeek}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-display font-semibold text-[1.02rem] leading-snug">
                        {zone.title}
                      </p>
                      <p
                        className={`mt-1 font-editorial text-[0.82rem] leading-[1.45] ${
                          isActive ? 'text-[#D7CEBE]' : 'text-[#5C4F41]'
                        }`}
                      >
                        {zone.distanceRule}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-lg border border-[#E6D5B3] bg-[#FBF7F0] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-editorial text-[0.9rem] leading-[1.52] text-[#2C241C]">
                  <strong className="font-semibold text-[#1C1611]">
                    {activeZone.title}:
                  </strong>{' '}
                  {activeZone.guidance}
                </p>
                <span className="font-mono-tabular text-[0.74rem] text-[#8C5E14] whitespace-nowrap shrink-0">
                  {activeZone.assistanceNote}
                </span>
              </div>
            </div>

            {/* Quick 3-Rule Sharps Biosafety Strip */}
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {tutorials.sharpsSummary.rules.map((rule) => (
                <StaggerItem
                  key={rule.id}
                  className="rounded-xl border border-[#DFC48C] bg-[#F5EDE0]/75 p-4 sm:p-5"
                >
                  <p className="font-mono-tabular text-[0.72rem] font-semibold text-[#8C5E14]">
                    {rule.code} · {tutorials.sharpsSummary.kicker}
                  </p>
                  <h4 className="mt-1.5 font-display font-semibold text-[1rem] leading-snug text-[#1C1611]">
                    {rule.title}
                  </h4>
                  <p className="mt-1.5 font-editorial text-[0.86rem] leading-[1.52] text-[#4E4337]">
                    {rule.detail}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>

          {/* Right 5 cols: Scannable Packaging QR Code Access Card */}
          <Reveal
            variant="scale"
            delayMs={80}
            className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#C5932C]/55 bg-[#140F0B] p-6 sm:p-8 text-[#FAF5EB] shadow-[0_18px_46px_rgba(17,12,8,0.16)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono-tabular text-[0.74rem] tracking-[0.06em] text-[#DFB864]">
                  {tutorials.qrCard.kicker}
                </p>
                <QrCode
                  className="h-4 w-4 text-[#DFB864] shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-2 font-display font-medium text-[1.55rem] leading-snug text-[#FAF5EB]">
                {tutorials.qrCard.title}
              </h3>
              <p className="mt-2.5 font-editorial text-[0.93rem] leading-[1.6] text-[#D7CEBE]">
                {tutorials.qrCard.description}
              </p>

              {/* High-Contrast Scannable QR Frame */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-5 rounded-xl border border-[#C5932C]/35 bg-[#1B140E] p-5">
                <div className="shrink-0 rounded-lg bg-[#FAF5EB] p-2.5 shadow-sm">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={tutorials.qrCard.title}
                      className="h-32 w-32 sm:h-36 sm:w-36 object-contain"
                    />
                  ) : (
                    <div className="flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center text-[#140F0B]">
                      <QrCode className="h-12 w-12" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 text-center sm:text-left">
                  <p className="font-display italic text-[1rem] text-[#EBC877]">
                    TZ15® · Pós-Prescrição
                  </p>
                  <p className="mt-1.5 font-editorial text-[0.87rem] leading-[1.52] text-[#E6DDD0]">
                    {tutorials.qrCard.scanCaption}
                  </p>
                  <p className="mt-2.5 font-mono-tabular text-[0.72rem] text-[#BFA988] break-all">
                    #guia-aplicacao
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyQrLink}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C5932C] px-4 py-2 font-editorial text-[0.88rem] font-semibold text-[#110C08] transition-colors hover:bg-[#DFB864] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB] whitespace-nowrap cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{tutorials.qrCard.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <span>{tutorials.qrCard.copyLinkLabel}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setQrModalOpen(true)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#C5932C]/50 bg-[#1B140E] px-4 py-2 font-editorial text-[0.88rem] font-medium text-[#EBC877] transition-colors hover:border-[#EBC877] hover:bg-[#241B13] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC877] whitespace-nowrap cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>{tutorials.qrCard.expandQrLabel}</span>
                </button>
              </div>

              <p className="pt-3.5 border-t border-[#C5932C]/25 font-editorial italic text-[0.82rem] text-[#BFA988]">
                {tutorials.qrCard.packagingOriginNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Enlarged High-Contrast QR Packaging Card Modal */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0805]/85 p-4 sm:p-6 backdrop-blur-xs print:hidden"
            onClick={() => setQrModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="qr-packaging-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-[460px] rounded-xl border border-[#C5932C]/60 bg-[#140F0B] p-6 sm:p-8 text-[#FAF5EB] shadow-[0_28px_72px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tabular text-[0.74rem] tracking-[0.06em] text-[#DFB864]">
                    {tutorials.qrCard.kicker}
                  </p>
                  <h3
                    id="qr-packaging-modal-title"
                    className="mt-1.5 font-display text-[1.45rem] font-medium text-[#FAF5EB]"
                  >
                    {tutorials.qrCard.modalTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  aria-label={tutorials.qrCard.closeQrLabel}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C5932C]/45 bg-[#1C140E] text-[#FAF5EB] transition-colors hover:bg-[#C5932C] hover:text-[#110C08] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 font-editorial text-[0.92rem] leading-[1.58] text-[#D7CEBE]">
                {tutorials.qrCard.modalSubtitle}
              </p>

              <div className="mt-6 flex justify-center rounded-xl bg-[#FAF5EB] p-5">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={tutorials.qrCard.modalTitle}
                    className="h-56 w-56 object-contain"
                  />
                ) : (
                  <QrCode className="h-24 w-24 text-[#140F0B]" aria-hidden="true" />
                )}
              </div>

              <p className="mt-4 text-center font-mono-tabular text-[0.68rem] text-[#BFA988] break-words">
                {qrDeepLinkUrl}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
