/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { createDefaultOpenTuiKeymap } from '@opentui/keymap/opentui';

/**
 * Types
 */
import type { CliRenderer } from '@opentui/core';
import type { Timer } from '../lib/timer.ts';

export function keymap(renderer: CliRenderer, timer: Timer) {
  const keymap = createDefaultOpenTuiKeymap(renderer);

  keymap.registerLayer({
    commands: [
      {
        name: 'app.quite',
        run() {
          clearInterval(timer.interval);
          timer.interval = undefined;
          renderer.destroy();
        },
      },
      {
        name: 'timer.toggle',
        run() {
          if (!timer.isRunning) {
            timer.start();
          } else {
            timer.stop();
          }
        },
      },
      {
        name: 'timer.skip',
        run() {
          timer.skip();
        },
      },
    ],
    bindings: [
      { key: 'q', cmd: 'app.quite' },
      { key: ' ', cmd: 'timer.toggle' },
      { key: 's', cmd: 'timer.skip' },
    ],
  });
}
