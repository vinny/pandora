# Changelog

All notable changes to the **Pandora** style for phpBB 4 will be documented in this file.

## [1.0.0-a1] - 2026-12-25

### Added
- `scripts/build-css.mjs` and generated `theme/pandora.min.css` (imported by `theme/stylesheet.css` in place of individual module imports).
- `package.json`, `.stylelintrc.json`, and `eslint.config.mjs` for CSS and JS linting.
- `.gitignore` and `.gitattributes` (excluding dev/CI files from release archives).
- GitHub Actions workflows for CSS lint, JS lint, Twig lint (`twigcs`), meta checks, template event verification, and version-triggered releases (`v<version>` from `composer.json`).
- `scripts/check-twig-syntax.php` and `.github/workflows/lint-twig-syntax.yml` (plus badge in `README.md`) to validate templates against phpBB 4's official Twig lexer/parser and report deprecation warnings.
- `.twig_cs.dist`, `scripts/check-meta.mjs`, and `scripts/check-events.mjs` for Twig, metadata/token/LF, and `prosilver` template event checks.
- Added `.github/assets/pandora-preview.webp` (animated light/dark preview) above `Features` in `README.md`.
- Added `.github/assets/pandora-icon.svg` and centered the title, CI badges, and icon at the top of `README.md`.
- `license.txt` (GPL-2.0-only).
- `DEVELOPMENT.md` covering setup, CSS architecture, color palette, file structure, CI workflows, releases, and conventions.
- CI status badges in `README.md` (including a highlighted `phpBB 4 Template Events` badge).
- `theme/pandora-tokens.css` with light (default) and dark mode CSS custom properties, system font stack, spacing, radii, focus styles, and reduced-motion support.
- `theme/pandora-colours.css` replacing remaining `prosilver` colors across links, buttons, surfaces, forms, modals, alerts, notifications, and semantic icons.
- `template/pandora_config.html` with Twig macros for admin defaults (`default_layout`, `default_theme`, `show_theme_toggle`, `show_layout_switcher`).
- `template/pandora.js` for theme toggling, forum index layout switching, and sticky navbar scroll detection.
- `theme/pandora-header.css` for the sticky rounded navbar, search trigger on scroll, circular icon buttons with corner badges, guest login/register buttons, styled user dropdown, and unified top/footer breadcrumbs.
- `theme/pandora-footer.css` and minimalist card layout in `template/overall_footer.html` with delete cookies, timezone, and theme toggle.
- `theme/pandora-index.css` supporting `cards-full` (default) and `cards-sidebar` index layouts, inline topic/post counts with native icons, right-aligned forum images, and 12-column online/statistics/birthday blocks.
- `theme/pandora-viewforum.css` for topic lists, action bars, search pill, pagination, announcements, and mobile-safe display options dropdown.
- `theme/pandora-viewtopic.css` for single-surface post cards, author sidebar, quotes, code boxes, quick reply panels, and responsive mobile headers.
- `theme/pandora-responsive.css` for small mobile polish and basic RTL (`body.rtl`) compatibility.
- `theme/pandora-cp.css` for UCP and MCP tabs, sidebar navigation, forms, lists, and tables.
- `theme/pandora-posting.css` styling subject input, BBCode toolbar, message textarea, and the attached tab-strip frame for Options, Attachments, and Poll panels.
- `theme/print.css` importing `../../prosilver/theme/print.css`.
- `theme/plupload.css` importing `../../prosilver/theme/plupload.css` so attachment status icons resolve cleanly.
- `theme/svg/logo.svg` using `fill="currentColor"` so the site logo adapts to light/dark mode and can be replaced directly inside Pandora.
- `table.zebra-list` cell overrides (`td`) and tab `margin`/`flex-shrink` fixes so attachment rows and tabs display cleanly without clipping.
- Positioned `#file-total-progress` absolutely inside `#attach-panel-tab > a` so it no longer squeezes the `Attachments` tab label.
- `README.md` with installation, configuration, and structure documentation.

### Changed
- Updated `composer.json` with Pandora metadata (`1.0.0`) and `parent-style: prosilver`.
- Updated `theme/stylesheet.css` to import `../../prosilver/theme/stylesheet.css` followed by Pandora's modular CSS files.
- Updated `template/overall_header.html`, `template/navbar_header.html`, `template/navbar_footer.html`, `template/overall_footer.html`, `template/forumlist_body.html`, and `template/index_body.html` with minimal overrides while keeping phpBB 4 template events intact.
- Added Pandora style author credit below `CREDIT_LINE` in `template/overall_footer.html`.
- Added explicit `permissions: contents: read` to all lint/check GitHub Actions workflows to resolve code scanning alerts.
- Switched the `Template Events` badge in `README.md` to GitHub's native workflow badge so it renders correctly for private repositories.
- Fixed Twigcs hash spacing violations in `template/overall_header.html` and `template/forumlist_body.html`.
- Fixed header logo and sitename contrast in light mode (overrode `prosilver`'s `.headerbar h1` `#eaf8ff` color and hardcoded white `logo.svg` fill).
- Fixed blockquote `cite` alignment in `theme/pandora-viewtopic.css` so the quote icon, author, and date stay on one line with tighter spacing.
- Fixed `.contact-icons a:hover` background in `theme/pandora-viewtopic.css` so contact icons remain legible in dark mode.
- Added the light/dark color palette table to `README.md`.
- Adjusted header PM and notification badge size (`20px`) and offset (`-6px`) in `theme/pandora-header.css` so icons stay clearly visible.
- Fixed remaining `prosilver` color leaks across moderators/subforums labels, notifications dropdown, FAQ, UCP/MCP/profile detail lists (`dl.details`), form labels/fieldsets, checkboxes/radios, submit button alignment, and mobile user dropdown text labels.
- Fixed notifications dropdown inner padding/hover/`mark_read` colors, MCP table header contrast, search result card widths, button hover shadows/colors, and centered submit button bars.
- Fixed posting `Attachments` tab label clipping and styled `#file-list-container` and its table headers to match Pandora.
- Scoped UCP/MCP `.panel.bg3 > .inner > div` grid to `:has(> #cp-menu)` so `#attach-panel` and `#file-list-container` keep their native visibility and full width.

### Removed
- Excluded source `theme/pandora-*.css` modules from release zip archives (only `theme/pandora.min.css` is shipped).
- Removed unmodified inherited `prosilver` files so Pandora cleanly relies on parent-style inheritance.
- Removed the `classic` forum index layout; `cards-full` (**Default**) is now the default alongside `cards-sidebar` (**+ Sidebar**).
- Removed duplicate color/button/input/panel/dropdown rules across `pandora-cp.css`, `pandora-index.css`, `pandora-viewforum.css`, and `pandora-viewtopic.css` in favor of `pandora-colours.css` and `pandora-header.css`.
