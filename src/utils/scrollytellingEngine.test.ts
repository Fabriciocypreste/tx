import test from 'node:test';
import assert from 'node:assert/strict';
import { getHeroScrollytellingContent } from '../data/heroScrollytellingData';
import {
  DESKTOP_FRAME_COUNT,
  MOBILE_FRAME_COUNT,
  buildPreloadPriorityOrder,
  computeCanvasCoverRect,
  findNearestLoadedFrameIndex,
  getActScrollProgressTarget,
  getActiveActIndex,
  getFrameUrl,
  progressToFrameIndex,
  shouldUseStaticFallback,
} from './scrollytellingEngine';

test('frame URL formatting and progress-to-frame mapping stay strictly bounded', () => {
  assert.equal(getFrameUrl(0, 'desktop'), '/assets/hero-frames/desktop/frame-001.webp');
  assert.equal(getFrameUrl(119, 'desktop'), '/assets/hero-frames/desktop/frame-120.webp');
  assert.equal(getFrameUrl(999, 'desktop'), '/assets/hero-frames/desktop/frame-120.webp');
  assert.equal(getFrameUrl(-5, 'mobile'), '/assets/hero-frames/mobile/frame-001.webp');
  assert.equal(getFrameUrl(59, 'mobile'), '/assets/hero-frames/mobile/frame-060.webp');

  assert.equal(progressToFrameIndex(0, DESKTOP_FRAME_COUNT), 0);
  assert.equal(progressToFrameIndex(0.5, DESKTOP_FRAME_COUNT), 60);
  assert.equal(progressToFrameIndex(1, DESKTOP_FRAME_COUNT), 119);
  assert.equal(progressToFrameIndex(-0.4, MOBILE_FRAME_COUNT), 0);
  assert.equal(progressToFrameIndex(1.8, MOBILE_FRAME_COUNT), 59);
  assert.equal(progressToFrameIndex(Number.NaN, DESKTOP_FRAME_COUNT), 0);
});

test('4-act scroll thresholds resolve active acts and canonical jump targets deterministically', () => {
  assert.equal(getActiveActIndex(0), 0);
  assert.equal(getActiveActIndex(0.24), 0);
  assert.equal(getActiveActIndex(0.25), 1);
  assert.equal(getActiveActIndex(0.51), 1);
  assert.equal(getActiveActIndex(0.52), 2);
  assert.equal(getActiveActIndex(0.77), 2);
  assert.equal(getActiveActIndex(0.78), 3);
  assert.equal(getActiveActIndex(1), 3);

  assert.equal(getActScrollProgressTarget(0), 0);
  assert.equal(getActiveActIndex(getActScrollProgressTarget(1)), 1);
  assert.equal(getActiveActIndex(getActScrollProgressTarget(2)), 2);
  assert.equal(getActiveActIndex(getActScrollProgressTarget(3)), 3);
});

test('two-wave priority preload order starts with anchors and covers every unique frame', () => {
  const order = buildPreloadPriorityOrder(DESKTOP_FRAME_COUNT, 12);
  assert.equal(order.length, DESKTOP_FRAME_COUNT);
  assert.equal(new Set(order).size, DESKTOP_FRAME_COUNT);
  assert.equal(order[0], 0);
  assert.equal(order[1], DESKTOP_FRAME_COUNT - 1);
  // First 12 entries should span the entire timeline rather than just frames 0..11
  const wave1Max = Math.max(...order.slice(0, 12));
  assert.equal(wave1Max, DESKTOP_FRAME_COUNT - 1);
});

test('nearest loaded frame finder avoids blank flashes during progressive loading', () => {
  const mask = Array.from({ length: 120 }, (_, i) => i === 0 || i === 40 || i === 119);
  assert.equal(findNearestLoadedFrameIndex(0, mask), 0);
  assert.equal(findNearestLoadedFrameIndex(12, mask), 0);
  assert.equal(findNearestLoadedFrameIndex(36, mask), 40);
  assert.equal(findNearestLoadedFrameIndex(90, mask), 119);
  assert.equal(findNearestLoadedFrameIndex(10, [false, false, false]), -1);
});

test('canvas cover math and static fallback detection behave accurately', () => {
  const wideCover = computeCanvasCoverRect(1000, 800, 1280, 720, 0.5, 0.5);
  assert.ok(wideCover.drawWidth >= 1000);
  assert.ok(wideCover.drawHeight >= 800);
  assert.equal(wideCover.drawY, 0);

  assert.equal(
    shouldUseStaticFallback({ prefersReducedMotion: true }),
    true
  );
  assert.equal(
    shouldUseStaticFallback({ prefersReducedMotion: false, saveData: true }),
    true
  );
  assert.equal(
    shouldUseStaticFallback({
      prefersReducedMotion: false,
      saveData: false,
      effectiveType: '2g',
    }),
    true
  );
  assert.equal(
    shouldUseStaticFallback({
      prefersReducedMotion: false,
      saveData: false,
      effectiveType: '4g',
    }),
    false
  );
});

test('trilingual 4-act Scrollytelling editorial copy is complete across PT, ES, and DE', () => {
  for (const code of ['pt', 'es', 'de'] as const) {
    const scrolly = getHeroScrollytellingContent(code);
    assert.ok(scrolly.scrollCueLabel.length > 0);
    assert.ok(scrolly.skipIntroLabel.length > 0);
    assert.equal(scrolly.acts.length, 4);
    for (const act of scrolly.acts) {
      assert.ok(act.headline.length > 0);
      assert.ok(act.body.length > 0);
      assert.ok(act.kicker.length > 0);
    }
  }
});
