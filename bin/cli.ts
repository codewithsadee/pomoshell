#!/usr/bin/env node

/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { Command } from 'commander';

/**
 * Components
 */
import { TimerComp } from '../src/components/Timer.ts';
import { Title } from '../src/components/Title.ts';
import { Progress } from '../src/components/Progress.ts';
import { Controls } from '../src/components/Controls.ts';

/**
 * Lib
 */
import { initRenderer, Body } from '../src/lib/opentui_renderer.ts';
import { Timer } from '../src/lib/timer.ts';
import { keymap } from '../src/keymap/index.ts';

/**
 * Initial commander
 */
const program = new Command();
program.name('pomoshell').description('A CLI Pomodoro tool').version('1.0.0');

/**
 * New session start command
 */
program
  .description('Start a new working session')
  .option(
    '-w | --work <work_duration>',
    'Duration of current working session',
    '25',
  )
  .option('-b | --break <break_duration>', 'Duration of a break session', '5')
  .action(async function () {
    const options = this.opts();

    const renderer = await initRenderer();

    const body = Body(renderer);
    renderer.root.add(body);

    body.add(TimerComp(renderer, options.work * 60));

    body.add(Title(renderer, 'Working session'));

    body.add(Progress(renderer));

    body.add(Controls(renderer));

    const timer = new Timer(options, renderer);

    keymap(renderer, timer);
  });

program.parse();
