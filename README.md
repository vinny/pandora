# Pandora

[![Lint CSS](https://github.com/vinny/pandora/actions/workflows/lint-css.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-css.yml)
[![Lint JS](https://github.com/vinny/pandora/actions/workflows/lint-js.yml/badge.svg)](https://github.com/vinny/pandora/actions/workflows/lint-js.yml)

A clean, modern child style for **phpBB 4** inheriting from `prosilver`.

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

## Color Palette

All colors are defined as CSS custom properties in `theme/pandora-tokens.css`:

| Token | Light (default) | Dark | Usage |
| :--- | :--- | :--- | :--- |
| `--pd-bg` | `#F9F9FD` | `#111316` | Page background |
| `--pd-surface` | `#FFFFFF` | `#17191C` | Primary card and content surface |
| `--pd-surface-low` | `#F3F3F7` | `#1D2024` | Navbar, sidebars, inputs, breadcrumbs |
| `--pd-surface-container` | `#EDEDF2` | `#25292E` | Subtle controls, hover backgrounds |
| `--pd-surface-high` | `#E8E8EC` | `#2E3339` | Category/table headers, elevated hover |
| `--pd-surface-highest` | `#E2E2E6` | `#383E45` | Read forum icon badge |
| `--pd-text` | `#1A1C1F` | `#F3F4F5` | Primary text and headings |
| `--pd-text-muted` | `#45474A` | `#AEB4BB` | Secondary text, labels, metadata |
| `--pd-outline` | `#76777B` | `#76777B` | Stronger borders |
| `--pd-outline-variant` | `#C6C6CA` | `#383E45` | Subtle `1px` borders and dividers |
| `--pd-primary` | `#9C4500` | `#FFB68E` | Links and text-safe accent |
| `--pd-on-primary` | `#FFFFFF` | `#542200` | Text on `--pd-primary` |
| `--pd-primary-container` | `#F07827` | `#F07827` | Primary buttons, active states, unread accent |
| `--pd-on-primary-container` | `#331200` | `#17191C` | Text on `--pd-primary-container` |
| `--pd-secondary` | `#58623F` | `#C0CCA0` | Secondary accent |
| `--pd-on-secondary` | `#FFFFFF` | `#2A3415` | Text on `--pd-secondary` |
| `--pd-secondary-container` | `#D9E5B8` | `#414B29` | Rules, announcements, success boxes |
| `--pd-on-secondary-container` | `#2A3415` | `#DCE8BB` | Text on `--pd-secondary-container` |
| `--pd-tertiary` | `#006590` | `#89CEFF` | Post links, feed/last-post icons |
| `--pd-error` | `#BA1A1A` | `#FFB4AB` | Error text and borders |
| `--pd-error-container` | `#FFDAD6` | `#93000A` | Error box background |
| `--pd-on-error-container` | `#93000A` | `#FFDAD6` | Text on error boxes |
| `--pd-success` | `#16A34A` | `#4ADE80` | Online and success indicators |
| `--pd-warning` | `#D97706` | `#FBBF24` | Warning indicators |

## File Structure

```text
styles/pandora/
├── .github/
│   ├── FUNDING.yml
│   └── workflows/
│       ├── lint-css.yml
│       ├── lint-js.yml
│       └── release.yml
├── scripts/
│   └── build-css.mjs
├── template/
│   ├── forumlist_body.html
│   ├── index_body.html
│   ├── navbar_footer.html
│   ├── navbar_header.html
│   ├── overall_footer.html
│   ├── overall_header.html
│   ├── pandora.js
│   └── pandora_config.html
├── theme/
│   ├── svg/
│   │   └── logo.svg
│   ├── pandora-colours.css
│   ├── pandora-cp.css
│   ├── pandora-footer.css
│   ├── pandora-header.css
│   ├── pandora-index.css
│   ├── pandora-posting.css
│   ├── pandora-responsive.css
│   ├── pandora-tokens.css
│   ├── pandora-viewforum.css
│   ├── pandora-viewtopic.css
│   ├── pandora.min.css
│   ├── plupload.css
│   ├── print.css
│   └── stylesheet.css
├── CHANGELOG.md
├── composer.json
├── license.txt
├── package.json
└── README.md
```

## Development

Install development dependencies (for CSS and JS linting):

```bash
npm install
```

Available scripts:

```bash
npm run build:css   # Builds theme/pandora.min.css from theme/pandora-*.css
npm run lint:css    # Lints CSS modules with Stylelint
npm run lint:js     # Lints JS files with ESLint
```

Run `npm run build:css` whenever you edit any `theme/pandora-*.css` file so `theme/pandora.min.css` stays up to date.

## License

GPL-2.0-only
