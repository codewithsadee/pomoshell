/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Custom modules
 */
import { reRenderTimer } from '../components/Timer.ts';
import { reRenderProgress } from '../components/Progress.ts';
import { reRenderTitle } from '../components/Title.ts';
import { notify } from './notify.ts';

/**
 * Types
 */
import type { OptionValues } from 'commander';
import type { CliRenderer, Renderable } from '@opentui/core';

export class Timer {
  interval: any;
  workDuration: number;
  breakDuration: number;
  sessionDuration: number;
  sessionProgress: number;
  renderer: CliRenderer;
  body: Renderable | undefined;
  isRunning: boolean;
  isWork: boolean;

  constructor(options: OptionValues, renderer: CliRenderer) {
    this.workDuration = Number(options.work) * 60;
    this.breakDuration = Number(options.break) * 60;
    this.sessionDuration = this.workDuration;
    this.renderer = renderer;
    this.body = renderer.root.getRenderable('body');
    this.isRunning = false;
    this.isWork = true;
    this.sessionProgress = 100;
  }

  /**
   * Start a new timer
   */
  start() {
    this.interval = setInterval(() => {
      // Handle case when session end
      if (this.sessionDuration <= 0) {
        notify(this);

        this.isWork = !this.isWork;
        this.sessionDuration = this.isWork
          ? this.workDuration
          : this.breakDuration;
        this.sessionProgress = 100;
        this.isRunning = false;

        clearInterval(this.interval);
        this.interval = undefined;
        reRenderTimer(this);
        reRenderTitle(this);
        reRenderProgress(this);
      } else {
        this.sessionDuration -= 1;
        this.sessionProgress = Math.round(
          (this.sessionDuration /
            (this.isWork ? this.workDuration : this.breakDuration)) *
            100,
        );

        reRenderTimer(this);
        reRenderProgress(this);
      }
    }, 1000);

    this.isRunning = true;
  }

  stop() {
    clearInterval(this.interval);
    this.interval = undefined;
    this.isRunning = false;
  }

  skip() {
    this.isWork = !this.isWork;
    this.sessionDuration = this.isWork ? this.workDuration : this.breakDuration;
    this.sessionProgress = 100;

    clearInterval(this.interval);
    this.interval = undefined;
    reRenderTimer(this);
    reRenderTitle(this);
    reRenderProgress(this);
    this.isRunning = false;
  }
}
