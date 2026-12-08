<p align="center">
  <img src="assets/logo.png" width="128" alt="Steam Update All logo">
</p>

<h1 align="center">Steam Update All</h1>
<p align="center"><strong>Bringing back the missing Update All button.</strong></p>
<p align="center">
  <a href="https://github.com/DieserCoookie/SteamUpdateAll/releases"><img src="https://img.shields.io/github/v/release/DieserCoookie/SteamUpdateAll" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/languages-31-blue" alt="31 languages">
  <img src="https://img.shields.io/badge/Millennium-3.4%2B-purple" alt="Millennium 3.4+">
</p>

## About

Steam Update All is an unofficial plugin for [Millennium](https://steambrew.app/) that adds an Update All button to Steam's desktop Downloads page. Queue all scheduled and unscheduled downloads with a single click, rather than starting each update individually.

![Steam Update All in the desktop Downloads page](assets/screenshot.webp)

## Features

- Queue scheduled and unscheduled downloads in one click.
- Live counter of pending downloads.
- Disabled button when there are no pending downloads.
- 31 localized button labels with English as fallback.
- No backend or additional network requests.
- No automatic queueing or changes to your download preferences.

## Installation

Requires Millennium 3.4 or newer. When a compiled release is available, download the .star package from [Releases](https://github.com/DieserCoookie/SteamUpdateAll/releases), install it in Millennium, enable Steam Update All and open Steam's Downloads page.

### Build from source

Install [Bun](https://bun.sh/) and Millennium, then run:

```sh
git clone https://github.com/DieserCoookie/SteamUpdateAll.git
cd SteamUpdateAll
bun install
bun run build
```

Starlight is configured to detect the local Millennium installation. Restart Steam if needed and enable the plugin in Millennium settings.

Run `bun test` to execute the included unit tests.

## Languages

English, German, French, Spanish (Spain and Latin America), Italian, Portuguese (Portugal and Brazil), Russian, Ukrainian, Polish, Turkish, Simplified Chinese, Traditional Chinese, Japanese, Korean, Dutch, Swedish, Norwegian, Danish, Finnish, Czech, Hungarian, Romanian, Bulgarian, Greek, Thai, Vietnamese, Indonesian, Malay and Arabic.

Translations are maintained in `frontend/locales.ts`. Translation feedback is welcome. Not all languages have been tested in a live Steam client.

## Compatibility and support

The queue API and German desktop interface have been tested on Windows. The plugin relies on private Steam APIs and UI structure, which may change after Steam updates. Big Picture and Linux compatibility have not been verified. Button placement can vary by language and theme.

Please report bugs and suggestions through [Issues](https://github.com/DieserCoookie/SteamUpdateAll/issues).

## License and disclaimer

MIT licensed. See [LICENSE](LICENSE).

This is an independent community project, not affiliated with or endorsed by Valve Corporation or Steam. The initial implementation, documentation and artwork were created with substantial AI assistance.
