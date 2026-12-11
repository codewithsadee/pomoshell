/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Components
 */
import { BoxRenderable } from '@opentui/core';

/**
 * Constatns
 */
import { COLORS } from '../constnats/index.ts';

/**
 * Types
 */

import type { CliRenderer, BoxOptions } from '@opentui/core';
import type { Timer } from '../lib/timer.ts';

export const Progress = (
  rendrer: CliRenderer,
  value: number = 100,
  options?: BoxOptions,
) => {
  const ProgressContainer = new BoxRenderable(rendrer, {
    id: 'progress',
    position: 'relative',
    height: 1,
    width: '100%',
    maxWidth: 80,
  });
  const ProgressBg = new BoxRenderable(rendrer, {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: 1,
    zIndex: 1,
    backgroundColor: COLORS.MUTED,
  });
  const ProgressFill = new BoxRenderable(rendrer, {
    position: 'absolute',
    top: 0,
    left: 0,
    width: `${value}%`,
    zIndex: 2,
    height: 1,
    backgroundColor: COLORS.PRIMARY,
    ...options,
  });

  ProgressContainer.add(ProgressBg);
  ProgressContainer.add(ProgressFill);

  return ProgressContainer;
};

export const reRenderProgress = (timer: Timer) => {
  const backgroundColor =
    timer.sessionDuration <= 30
      ? COLORS.ERROR
      : timer.isWork
        ? COLORS.PRIMARY
        : COLORS.SECONDARY;

  timer.body?.getRenderable('progress')?.destroy();
  timer.body?.add(
    Progress(timer.renderer, timer.sessionProgress, {
      backgroundColor,
    }),
    2,
  );
};
