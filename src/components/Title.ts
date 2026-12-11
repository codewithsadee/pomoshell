/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Components
 */
import { TextRenderable, TextAttributes } from '@opentui/core';

/**
 * Types
 */
import type { CliRenderer } from '@opentui/core';
import type { Timer } from '../lib/timer.ts';

export const Title = (renderer: CliRenderer, text: string) => {
  const title = new TextRenderable(renderer, {
    id: 'sessionTitle',
    content: text,
    attributes: TextAttributes.BOLD,
  });

  return title;
};

export const reRenderTitle = (timer: Timer) => {
  timer.body?.getRenderable('sessionTitle')?.destroy();
  timer.body?.add(
    Title(timer.renderer, timer.isWork ? 'Work sessoin' : 'Break session'),
    1,
  );
};
