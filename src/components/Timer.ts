/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { ASCIIFontRenderable } from '@opentui/core';

/**
 * Types
 */
import type { CliRenderer, ASCIIFontOptions } from '@opentui/core';
import type { Timer } from '../lib/timer.ts';
import { COLORS } from '../constnats/index.ts';

export const TimerComp = (
  renderer: CliRenderer,
  sessionDuration: number,
  options?: ASCIIFontOptions,
) => {
  const minutes = Math.floor(sessionDuration / 60);
  const seconds = sessionDuration % 60;

  return new ASCIIFontRenderable(renderer, {
    id: 'timerComp',
    text: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
    font: 'block',
    ...options,
  });
};

export const reRenderTimer = (timer: Timer) => {
  const color =
    timer.sessionDuration <= 30
      ? COLORS.ERROR
      : timer.isWork
        ? COLORS.PRIMARY
        : COLORS.SECONDARY;

  timer.body?.getRenderable('timerComp')?.destroy();
  timer.body?.add(
    TimerComp(timer.renderer, timer.sessionDuration, {
      color,
    }),
    0,
  );
};
