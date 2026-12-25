<div align="center">

# Pandora

[![Lint CSS](https://github.com/vinny/pandora/actions/workflows/lint-css.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-css.yml)
[![Lint JS](https://github.com/vinny/pandora/actions/workflows/lint-js.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-js.yml)
[![Lint Twig](https://github.com/vinny/pandora/actions/workflows/lint-twig.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-twig.yml)
[![Twig Syntax](https://github.com/vinny/pandora/actions/workflows/lint-twig-syntax.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-twig-syntax.yml)
[![Lint Meta](https://github.com/vinny/pandora/actions/workflows/lint-meta.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-meta.yml)
[![Template Events](https://github.com/vinny/pandora/actions/workflows/lint-events.yml/badge.svg?branch=master)](https://github.com/vinny/pandora/actions/workflows/lint-events.yml)

<img src=".github/assets/pandora-icon.svg" alt="Pandora icon" width="144">

A clean, modern child style for **phpBB 4** inheriting from `prosilver`.

</div>

![Pandora light and dark preview](.github/assets/pandora-preview.webp)

## Features

- **Light & dark mode** driven by CSS custom properties (`theme/pandora-tokens.css`), with user toggle in the footer saved to `localStorage` and respecting `prefers-color-scheme` on first visit.
- **2 switchable forum index layouts**:
  - `cards-full` (default, **Default**): 2-column grid of standalone forum cards.
  - `cards-sidebar` (**+ Sidebar**): 2-column forum cards paired with phpBB's online, birthday, and statistics blocks in a right sidebar.
- **Admin defaults via Twig macros** in `template/pandora_config.html` (default layout, default theme, and toggle visibility).
- **Zero external font requests** (uses a modern system font stack).
- **Minimal template overrides** — inherits unmodified templates, assets, and icons directly from `prosilver` while preserving phpBB 4 template events for extension compatibility.
- **Responsive & RTL ready** across desktop, tablet, and mobile viewports.

## Requirements

- phpBB 4.0 (`prosilver` must be installed as parent style)

## Installation

1. Download the latest `pandora_<version>.zip` from the [Releases](https://github.com/vinny/pandora/releases) page.
2. Extract the archive and upload the `pandora` directory into `styles/pandora/` in your phpBB 4 installation.
3. Open the **ACP → Customise → Styles**.
4. Click **Install** next to **Pandora**.
5. Set Pandora as the default style if desired, then purge the cache.

## Configuration

Edit `template/pandora_config.html` to change the defaults:

- `default_layout()` — `'cards-full'` or `'cards-sidebar'`
- `default_theme()` — `'light'` or `'dark'`
- `show_theme_toggle()` — `'1'` to show, `'0'` to hide
- `show_layout_switcher()` — `'1'` to show, `'0'` to hide

### Replacing the Logo

Replace `theme/svg/logo.svg` with your own SVG logo. If your logo uses a single color, set `fill="currentColor"` on its `<g>` or `<path>` elements so it adapts automatically to light and dark mode.

## Development

For tooling setup, CSS architecture, color palette tokens, file structure, CI workflows, and release instructions, see [DEVELOPMENT.md](DEVELOPMENT.md).

## License

GPL-2.0-only
