# Pandora

A clean, modern child style for **phpBB 4** inheriting from `prosilver`.

## Features

- **Light & dark mode** driven by CSS custom properties (`theme/pandora-tokens.css`), with user toggle in the footer saved to `localStorage` and respecting `prefers-color-scheme` on first visit.
- **3 switchable forum index layouts**:
  - `classic` (default): single-surface category blocks with flat rows and tabular counts.
  - `cards-full`: 2-column grid of standalone forum cards.
  - `cards-sidebar`: 2-column forum cards paired with phpBB's online, birthday, and statistics blocks in a right sidebar.
- **Admin defaults via Twig macros** in `template/pandora_config.html` (default layout, default theme, and toggle visibility).
- **Zero external font requests** (uses a modern system font stack).
- **Minimal template overrides** — inherits unmodified templates, assets, and icons directly from `prosilver` while preserving phpBB 4 template events for extension compatibility.
- **Responsive & RTL ready** across desktop, tablet, and mobile viewports.

## Requirements

- phpBB 4.0 (`prosilver` must be installed as parent style)

## Installation

1. Copy the `pandora` directory into `styles/pandora/` in your phpBB 4 installation.
2. Open the **ACP → Customise → Styles**.
3. Click **Install** next to **Pandora**.
4. Set Pandora as the default style if desired, then purge the cache.

## Configuration

Edit `template/pandora_config.html` to change the defaults:

- `default_layout()` — `'classic'`, `'cards-full'`, or `'cards-sidebar'`
- `default_theme()` — `'light'` or `'dark'`
- `show_theme_toggle()` — `'1'` to show, `'0'` to hide
- `show_layout_switcher()` — `'1'` to show, `'0'` to hide

### Replacing the Logo

Replace `theme/svg/logo.svg` with your own SVG logo. If your logo uses a single color, set `fill="currentColor"` on its `<g>` or `<path>` elements so it adapts automatically to light and dark mode.

## File Structure

```text
styles/pandora/
├── composer.json
├── CHANGELOG.md
├── README.md
├── template/
│   ├── forumlist_body.html
│   ├── index_body.html
│   ├── navbar_footer.html
│   ├── navbar_header.html
│   ├── overall_footer.html
│   ├── overall_header.html
│   ├── pandora.js
│   └── pandora_config.html
└── theme/
    ├── svg/
    │   └── logo.svg
    ├── pandora-colours.css
    ├── pandora-cp.css
    ├── pandora-footer.css
    ├── pandora-header.css
    ├── pandora-index.css
    ├── pandora-posting.css
    ├── pandora-responsive.css
    ├── pandora-tokens.css
    ├── pandora-viewforum.css
    ├── pandora-viewtopic.css
    ├── plupload.css
    ├── print.css
    └── stylesheet.css
```

## License

GPL-2.0-only
