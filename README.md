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

### Install the prebuilt plugin (recommended)

**No Git, Bun, or compilation required.**

1. Install [Millennium](https://steambrew.app/) 3.4 or newer.
2. Open the [latest release](https://github.com/DieserCoookie/SteamUpdateAll/releases/latest) and download `steam-update-all.star` from the **Assets** section (not the source code ZIP).
3. In Steam, open **Steam → Millennium → Plugins → Browse local files** to locate the plugin directory.
4. Exit Steam completely, then copy `steam-update-all.star` into that directory. Do not extract the `.star` file.
5. Start Steam, enable **Steam Update All** under Millennium → Plugins, save changes and restart Steam if prompted.
6. Open Steam's Downloads page. The **Update all** button should now be available.

Default Windows plugin directory:

```text
C:\Program Files (x86)\Steam\millennium\plugins\
```

Default Linux plugin directory:

```text
~/.local/share/millennium/plugins/
```

If Steam or Millennium is installed elsewhere, use the actual plugin directory. See the [official directory reference](https://docs.steambrew.app/users/getting-started/structure).

To update manually, exit Steam and replace the old `.star` package with the new one. To uninstall, disable the plugin, exit Steam and remove its `.star` file.

### Build from source (developers only)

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

- **Windows:** Download queueing and desktop UI tested.
- **Linux:** Installation and desktop button display confirmed by a community tester.
- **Steam Big Picture:** Not yet tested.

The plugin relies on private Steam APIs and UI structure, which may change after Steam updates. Button placement can vary by language and theme.

Please report bugs and suggestions through [Issues](https://github.com/DieserCoookie/SteamUpdateAll/issues).

## License and disclaimer

MIT licensed. See [LICENSE](LICENSE).

This is an independent community project, not affiliated with or endorsed by Valve Corporation or Steam. The initial implementation, documentation and artwork were created with substantial AI assistance.
