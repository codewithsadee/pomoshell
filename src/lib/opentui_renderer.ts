/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { BoxRenderable, createCliRenderer } from '@opentui/core';

/**
 * Types
 */
import type { CliRenderer } from '@opentui/core';

export const initRenderer = async function () {
  const renderer = await createCliRenderer({ exitOnCtrlC: false });

  return renderer;
};

export const Body = function (renderer: CliRenderer) {
  const Body = new BoxRenderable(renderer, {
    id: 'body',
    flexDirection: 'column',
    paddingY: 1,
    paddingX: 2,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 1,
  });

  return Body;
};
