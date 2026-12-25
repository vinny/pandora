# Development Guide

This document covers the architecture, tooling, color tokens, file layout, and release workflow for the **Pandora** phpBB 4 style.

## Prerequisites

- **Node.js** 20+ and **npm**
- A local **phpBB 4.0** installation with `prosilver` installed as the parent style

## Setup & Scripts

Install development dependencies (Stylelint and ESLint):

```bash
npm install
```

Available npm scripts:

| Command | Description |
| :--- | :--- |
| `npm run build:css` | Concatenates and minifies all `theme/pandora-*.css` modules into `theme/pandora.min.css` |
| `npm run lint:css` | Runs Stylelint against `theme/pandora-*.css` |
| `npm run lint:js` | Runs ESLint against `template/pandora.js` and `scripts/*.mjs` |
| `npm run lint:meta` | Validates `composer.json`, design tokens (no literal hex outside `pandora-tokens.css`, no `transition: all`), and UNIX LF line endings |
| `npm run lint:events` | Verifies all `prosilver` `EVENT` hooks are preserved across overridden templates (accepts `PROSILVER_TEMPLATE_DIR` or CLI arg) |

> Run `npm run build:css` whenever you edit any `theme/pandora-*.css` file so `theme/pandora.min.css` stays in sync. The `Lint CSS` workflow checks for uncommitted changes to the bundle.

## CSS Architecture

`theme/stylesheet.css` loads `prosilver` first and then Pandora's single compiled bundle:

```css
@import url("../../prosilver/theme/stylesheet.css");
@import url("pandora.min.css");
```

The source modules are compiled by `scripts/build-css.mjs` in this exact cascade order:

1. `pandora-tokens.css` — Light (default) and dark mode CSS custom properties, typography, spacing, radii, focus styles, and reduced-motion rules
2. `pandora-colours.css` — Global overrides for `prosilver` colors (links, buttons, inputs, panels, alerts, notifications, zebra tables, icons)
3. `pandora-header.css` — Sticky top navbar, scroll-triggered search icon, hero headerbar, user dropdown, and unified top/footer breadcrumbs
4. `pandora-footer.css` — Footer navbar alignment and minimalist footer card
5. `pandora-index.css` — Card-based forum index (`cards-full` default, `cards-sidebar` optional), inline counts, forum images, and online/statistics/birthday blocks
6. `pandora-viewforum.css` — Topic lists, action bars, search pill, pagination, rules, and display options dropdown
7. `pandora-viewtopic.css` — Post cards, author sidebar, quotes, code boxes, contact icons, and search result cards
8. `pandora-responsive.css` — Small mobile refinements and basic RTL (`body.rtl`) rules
9. `pandora-cp.css` — UCP and MCP workspace, tabs, sidebar navigation, forms, tables, and attachment panel
10. `pandora-posting.css` — Subject input, BBCode toolbar, message textarea, and attached Options/Attachments/Poll tab frame

## Color Palette

All colors are declared as CSS custom properties in `theme/pandora-tokens.css`:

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
│       ├── lint-events.yml
│       ├── lint-js.yml
│       ├── lint-meta.yml
│       ├── lint-twig-syntax.yml
│       ├── lint-twig.yml
│       └── release.yml
├── scripts/
│   ├── build-css.mjs
│   ├── check-events.mjs
│   ├── check-meta.mjs
│   └── check-twig-syntax.php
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
├── .stylelintrc.json
├── .twig_cs.dist
├── CHANGELOG.md
├── composer.json
├── DEVELOPMENT.md
├── license.txt
├── package.json
└── README.md
```

## CI & Releases

Seven GitHub Actions workflows live under `.github/workflows/`:

- **`lint-css.yml`:** Runs `npm run lint:css` and verifies `theme/pandora.min.css` matches a fresh `npm run build:css`.
- **`lint-js.yml`:** Runs `npm run lint:js` on `template/pandora.js` and `scripts/*.mjs`.
- **`lint-twig.yml`:** Installs `friendsoftwig/twigcs` and runs `twigcs --config=.twig_cs.dist` on `template/*.html`.
- **`lint-twig-syntax.yml`:** Checks out `phpbb/phpbb` (`master`) and runs `scripts/check-twig-syntax.php` to validate every template with phpBB 4's official Twig lexer and parser, reporting syntax errors and deprecation warnings.
- **`lint-meta.yml`:** Runs `npm run lint:meta` to validate `composer.json`, enforce token-only colors and no `transition: all`, and check UNIX LF line endings.
- **`lint-events.yml`:** Performs a sparse checkout of `phpbb/phpbb` (`master`) `prosilver` templates and runs `npm run lint:events` to verify every `EVENT` hook is preserved.
- **`release.yml`:** Automatically runs when `version` in `composer.json` changes on `master`/`main` (or when triggered manually via *Run workflow*):
  1. Builds `theme/pandora.min.css`.
  2. Packages `pandora_<version>.zip` containing only `pandora/template/`, `pandora/theme/` (with `pandora.min.css`, excluding source `pandora-*.css` modules), `pandora/composer.json`, and `pandora/license.txt`.
  3. Creates the `v<version>` tag and publishes a GitHub Release (marked as pre-release when `<version>` contains `-`, e.g., `1.0.0-a1`).

## Conventions

- **Inheritance:** Keep template overrides minimal and rely on `prosilver` for unmodified files.
- **Template events:** Preserve all phpBB 4 `EVENT` hooks inside overridden templates.
- **Icons:** Keep native `prosilver` icon shapes; adjust colors only via tokens.
- **Tokens:** Define all colors, fonts, spacing, and radii inside `theme/pandora-tokens.css`.
- **Formatting:** Use **tabs** for indentation and **UNIX LF** line endings.
- **Documentation:** Record notable changes in `CHANGELOG.md` and keep commits short and written in English.
