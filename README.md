# PomoShell

> A minimal Pomodoro timer that runs in your terminal.

[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
![Version](https://img.shields.io/badge/version-0.1.0-informational)
![Built with TypeScript](https://img.shields.io/badge/built%20with-TypeScript-3178c6)

PomoShell is a full-screen terminal UI for the [Pomodoro Technique](https://en.wikipedia.org/wiki/Pomodoro_Technique). It shows a big countdown and a progress bar, and switches between work and break sessions. When a session ends you get a native desktop notification, so you can keep the terminal in the background.

![pomoshell demo](./readme-assets/pomoshell-demo.gif)

## Table of contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Desktop notifications](#desktop-notifications)
- [Development](#development)
- [Project structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Big, readable countdown** drawn in ASCII block font, with a progress bar for the current session.
- **Work and break cycles** you can configure from the command line (25/5 minutes by default).
- **Color cues.** Work sessions are white and breaks are green. The timer and progress bar turn red during the last 30 seconds.
- **Native desktop notifications** on macOS, Linux and Windows when a session finishes.
- **Keyboard-driven.** Start, pause, skip and quit with one key each.

## Requirements

PomoShell's terminal UI is built on [OpenTUI](https://github.com/anomalyco/opentui), which needs a recent runtime:

| Runtime                           | Minimum version |
| --------------------------------- | --------------- |
| [Node.js](https://nodejs.org/)    | **26.4.0**      |
| [Bun](https://bun.sh/) (optional) | 1.3.14          |

On older Node.js versions (for example 22 LTS), `--help` still works but the UI crashes on start with `OpenTUI native FFI is not available for this runtime yet`.

You also need a terminal that supports full-screen apps and Unicode, which covers almost every modern terminal emulator.

## Installation

PomoShell isn't published to npm yet, so you install it from source:

```bash
git clone https://github.com/codewithsadee-org/pomoshell.git
cd pomoshell
npm install
npm link    # puts the `pomoshell` command on your PATH
```

To uninstall, run `npm unlink -g pomoshell`.

> [!NOTE]
> PomoShell runs its TypeScript sources directly through Node's built-in type stripping. Node won't strip types from files inside `node_modules`, so installing from a packed tarball or a git URL (`npm install -g …`) fails with `ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`. Use `npm link` from a clone, as shown above.

You can also run it without linking, using Node or Bun:

```bash
node bin/cli.ts
# or
bun bin/cli.ts
```

## Usage

```bash
pomoshell [options]
```

| Option                  | Description                          | Default |
| ----------------------- | ------------------------------------ | ------- |
| `-w, --work <minutes>`  | Length of a work session, in minutes | `25`    |
| `-b, --break <minutes>` | Length of a break, in minutes        | `5`     |
| `-V, --version`         | Print the version number             |         |
| `-h, --help`            | Show help                            |         |

Examples:

```bash
# Classic 25 / 5 Pomodoro
pomoshell

# 50-minute deep-work blocks with 10-minute breaks
pomoshell --work 50 --break 10

# Short session to try it out
pomoshell -w 1 -b 1
```

### How a session works

1. PomoShell opens **paused** on a work session. Press <kbd>Space</kbd> to start the countdown.
2. When the timer reaches `00:00`, you get a desktop notification, and PomoShell switches to the next session (work → break, or break → work).
3. The next session also starts paused, so press <kbd>Space</kbd> when you're ready. Press <kbd>s</kbd> to skip to the next session at any time.

## Keyboard shortcuts

| Key              | Action                                  |
| ---------------- | --------------------------------------- |
| <kbd>Space</kbd> | Start / pause the timer                 |
| <kbd>s</kbd>     | Skip to the next session (resets timer) |
| <kbd>q</kbd>     | Quit                                    |

## Desktop notifications

At the end of each session PomoShell sends a system notification ("Your Work session has been completed"). The method depends on your platform:

| Platform | Mechanism                                | Notes                                                                                                                                                                        |
| -------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS    | `osascript` (`display notification`)     | Built in. Your terminal app may need notification permission in **System Settings → Notifications**.                                                                         |
| Linux    | `notify-send`                            | Install `libnotify` if you don't have it, e.g. `sudo apt install libnotify-bin` (Debian/Ubuntu) or `sudo pacman -S libnotify` (Arch). A notification daemon must be running. |
| Windows  | PowerShell + Windows toast notifications | Built in.                                                                                                                                                                    |

If the notification tool is missing, the timer still works and you just won't get the pop-up.

## Development

```bash
git clone https://github.com/codewithsadee-org/pomoshell.git
cd pomoshell
npm install

# Run the CLI from source
node bin/cli.ts -w 1 -b 1

# Type-check
npx tsc --noEmit

# Format
npx prettier --write .
```

There's no build step: `bin/cli.ts` is executed as-is by Node (≥ 26.4) or Bun. There's no test suite yet either.

### Tech stack

- [TypeScript](https://www.typescriptlang.org/), run directly with Node's type stripping
- [OpenTUI](https://github.com/anomalyco/opentui) (`@opentui/core`, `@opentui/keymap`) for rendering and key bindings
- [Commander.js](https://github.com/tj/commander.js) for parsing arguments
- [Prettier](https://prettier.io/) for formatting (see [`.prettierrc`](.prettierrc))

## Project structure

```
pomoshell/
├── bin/
│   └── cli.ts                 # Entry point: CLI options and UI setup
└── src/
    ├── components/            # UI pieces
    │   ├── Controls.ts        # Key hint bar (space / s / q)
    │   ├── Progress.ts        # Session progress bar
    │   ├── Timer.ts           # Big ASCII countdown
    │   └── Title.ts           # "Work session" / "Break session" label
    ├── constants/
    │   └── colors.ts          # Color palette
    ├── keymap/
    │   └── index.ts           # Key bindings → timer commands
    └── lib/
        ├── notify.ts          # Cross-platform desktop notifications
        ├── opentui_renderer.ts# Renderer and root layout
        └── timer.ts           # Timer state machine (start / stop / skip)
```

## Contributing

Contributions are welcome. To propose a change:

1. Fork the repo and create a branch from `master`.
2. Make your change and run `npx tsc --noEmit` and `npx prettier --write .`.
3. Write commit messages in the [Conventional Commits](https://www.conventionalcommits.org/) style used in this repo (e.g. `feat(lib): …`, `fix: …`, `refactor(components): …`).
4. Open a pull request that describes what changed and why.

For bugs or feature ideas, please [open an issue](https://github.com/codewithsadee-org/pomoshell/issues).

## License

Licensed under the [Apache License 2.0](LICENSE). © 2026 codewithsadee.
