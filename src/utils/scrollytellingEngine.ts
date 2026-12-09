export type FrameVariant = 'desktop' | 'mobile';

export const DESKTOP_FRAME_COUNT = 120;
export const MOBILE_FRAME_COUNT = 60;

export const HERO_POSTER_START = '/assets/hero-frames/poster-start.webp';
export const HERO_POSTER_END = '/assets/hero-frames/poster-end.webp';

export interface ScrollActThreshold {
  id: string;
  index: 0 | 1 | 2 | 3;
  start: number;
  end: number;
  restProgress: number;
}

export const SCROLL_ACT_THRESHOLDS: readonly ScrollActThreshold[] = [
  { id: 'opening', index: 0, start: 0, end: 0.25, restProgress: 0 },
  { id: 'dual-action', index: 1, start: 0.25, end: 0.52, restProgress: 0.38 },
  { id: 'evidence', index: 2, start: 0.52, end: 0.78, restProgress: 0.65 },
  { id: 'finale', index: 3, start: 0.78, end: 1, restProgress: 0.94 },
] as const;

export interface StaticFallbackSignals {
  prefersReducedMotion: boolean;
  saveData?: boolean;
  effectiveType?: string;
}

export interface CanvasCoverRect {
  drawX: number;
  drawY: number;
  drawWidth: number;
  drawHeight: number;
}

export function getFrameUrl(frameIndex: number, variant: FrameVariant): string {
  const maxFrames =
    variant === 'desktop' ? DESKTOP_FRAME_COUNT : MOBILE_FRAME_COUNT;
  const clamped = Math.max(0, Math.min(maxFrames - 1, Math.floor(frameIndex)));
  const padded = String(clamped + 1).padStart(3, '0');
  return `/assets/hero-frames/${variant}/frame-${padded}.webp`;
}

export function progressToFrameIndex(
  progress: number,
  totalFrames: number
): number {
  if (!Number.isFinite(totalFrames) || totalFrames <= 0) {
    return 0;
  }
  const safeProgress = Number.isFinite(progress)
    ? Math.max(0, Math.min(1, progress))
    : 0;
  return Math.round(safeProgress * (totalFrames - 1));
}

export function getActiveActIndex(progress: number): 0 | 1 | 2 | 3 {
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  if (p < 0.25) return 0;
  if (p < 0.52) return 1;
  if (p < 0.78) return 2;
  return 3;
}

export function getActScrollProgressTarget(actIndex: 0 | 1 | 2 | 3): number {
  return SCROLL_ACT_THRESHOLDS[actIndex]?.restProgress ?? 0;
}

/**
 * Generates a two-wave loading order:
 * Wave 1: frame 0, last frame, and evenly spaced anchor keyframes (~anchorCount).
 * Wave 2: remaining intermediate frames in order so playback stays silky even before 100% download.
 */
export function buildPreloadPriorityOrder(
  totalFrames: number,
  anchorCount = 12
): number[] {
  if (!Number.isFinite(totalFrames) || totalFrames <= 0) {
    return [];
  }
  if (totalFrames === 1) {
    return [0];
  }

  const seen = new Set<number>();
  const order: number[] = [];

  const pushUnique = (idx: number) => {
    const clamped = Math.max(0, Math.min(totalFrames - 1, idx));
    if (!seen.has(clamped)) {
      seen.add(clamped);
      order.push(clamped);
    }
  };

  // Wave 1: opening frame, ending frame, and evenly spaced anchors
  pushUnique(0);
  pushUnique(totalFrames - 1);

  const safeAnchors = Math.max(2, Math.min(totalFrames, Math.floor(anchorCount)));
  const step = (totalFrames - 1) / (safeAnchors - 1);
  for (let i = 1; i < safeAnchors - 1; i += 1) {
    pushUnique(Math.round(i * step));
  }

  // Wave 2: fill all remaining intermediate frames sequentially
  for (let idx = 0; idx < totalFrames; idx += 1) {
    pushUnique(idx);
  }

  return order;
}

/**
 * Resolves the closest already-loaded frame index to avoid blank/black flashes
 * when a visitor scrubs faster than background frame decoding completes.
 */
export function findNearestLoadedFrameIndex(
  targetIndex: number,
  loadedMask: ReadonlyArray<boolean>
): number {
  const total = loadedMask.length;
  if (total === 0) return -1;

  const clamped = Math.max(0, Math.min(total - 1, Math.round(targetIndex)));
  if (loadedMask[clamped]) {
    return clamped;
  }

  for (let offset = 1; offset < total; offset += 1) {
    const prev = clamped - offset;
    if (prev >= 0 && loadedMask[prev]) {
      return prev;
    }
    const next = clamped + offset;
    if (next < total && loadedMask[next]) {
      return next;
    }
  }

  return -1;
}

/**
 * Pure object-fit: cover geometry calculation for crisp HTML5 Canvas rendering.
 */
export function computeCanvasCoverRect(
  canvasWidth: number,
  canvasHeight: number,
  imageWidth: number,
  imageHeight: number,
  alignX = 0.5,
  alignY = 0.5
): CanvasCoverRect {
  if (
    canvasWidth <= 0 ||
    canvasHeight <= 0 ||
    imageWidth <= 0 ||
    imageHeight <= 0
  ) {
    return { drawX: 0, drawY: 0, drawWidth: 0, drawHeight: 0 };
  }

  const scale = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight);
  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;
  const drawX = (canvasWidth - drawWidth) * alignX;
  const drawY = (canvasHeight - drawHeight) * alignY;

  return {
    drawX: Math.round(drawX * 100) / 100,
    drawY: Math.round(drawY * 100) / 100,
    drawWidth: Math.round(drawWidth * 100) / 100,
    drawHeight: Math.round(drawHeight * 100) / 100,
  };
}

export function shouldUseStaticFallback(
  signals: StaticFallbackSignals
): boolean {
  if (signals.prefersReducedMotion) return true;
  if (signals.saveData) return true;
  if (
    signals.effectiveType === '2g' ||
    signals.effectiveType === 'slow-2g'
  ) {
    return true;
  }
  return false;
}
