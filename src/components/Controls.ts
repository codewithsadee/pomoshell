/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

import { BoxRenderable, TextRenderable, TextAttributes } from '@opentui/core';

/**
 * Constatns
 */
import { COLORS } from '../constnats/index.ts';

/**
 * Types
 */
import { CliRenderer } from '@opentui/core';

const ctrlItem = [
  {
    kbd: 'space',
    label: 'stop/start',
  },
  {
    kbd: 's',
    label: 'skip',
  },
  {
    kbd: 'q',
    label: 'quit',
  },
];

export const Controls = (renderer: CliRenderer) => {
  const ctrlContainer = new BoxRenderable(renderer, {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  });

  ctrlItem.map(({ kbd, label }, index) => {
    if (index) {
      ctrlContainer.add(
        new TextRenderable(renderer, {
          content: '.',
          fg: COLORS.FG,
        }),
      );
    }

    const wrapper = new BoxRenderable(renderer, {
      flexDirection: 'row',
      gap: 1,
    });

    wrapper.add(
      new TextRenderable(renderer, {
        content: kbd,
      }),
    );

    wrapper.add(
      new TextRenderable(renderer, {
        content: label,
        fg: COLORS.MUTED_FG,
        attributes: TextAttributes.BOLD,
      }),
    );

    ctrlContainer.add(wrapper);
  });

  return ctrlContainer;
};
