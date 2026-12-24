(function () {
	'use strict';

	const THEME_KEY = 'pandora-theme';
	const LAYOUT_KEY = 'pandora-layout';
	const VALID_LAYOUTS = ['classic', 'cards-full', 'cards-sidebar'];

	function writeStorage(key, value) {
		try {
			window.localStorage.setItem(key, value);
		} catch (e) {
			// Ignore storage errors (private mode / quota)
		}
	}

	function initThemeToggle() {
		const root = document.documentElement;
		const buttons = document.querySelectorAll('[data-pandora-theme-toggle]');
		if (!buttons.length) {
			return;
		}

		function syncButtons(theme) {
			const isDark = theme === 'dark';
			buttons.forEach(function (btn) {
				btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
			});
		}

		syncButtons(root.dataset.theme || 'light');

		buttons.forEach(function (btn) {
			btn.addEventListener('click', function () {
				const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
				root.dataset.theme = next;
				writeStorage(THEME_KEY, next);
				syncButtons(next);
			});
		});
	}

	function initLayoutSwitcher() {
		const root = document.documentElement;
		const buttons = document.querySelectorAll('[data-pandora-set-layout]');
		if (!buttons.length) {
			return;
		}

		function syncButtons(layout) {
			buttons.forEach(function (btn) {
				const active = btn.getAttribute('data-pandora-set-layout') === layout;
				btn.setAttribute('aria-pressed', active ? 'true' : 'false');
			});
		}

		const current = VALID_LAYOUTS.includes(root.dataset.pandoraLayout)
			? root.dataset.pandoraLayout
			: 'classic';
		syncButtons(current);

		buttons.forEach(function (btn) {
			btn.addEventListener('click', function () {
				const next = btn.getAttribute('data-pandora-set-layout');
				if (!VALID_LAYOUTS.includes(next)) {
					return;
				}
				root.dataset.pandoraLayout = next;
				writeStorage(LAYOUT_KEY, next);
				syncButtons(next);
			});
		});
	}

	function initStickyNavbar() {
		const navbar = document.querySelector('#wrap > .navbar');
		const header = document.getElementById('page-header');
		if (!navbar || !header || !('IntersectionObserver' in window)) {
			return;
		}

		const observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				navbar.classList.toggle('is-scrolled', !entry.isIntersecting);
			});
		}, { threshold: 0 });

		observer.observe(header);
	}

	function init() {
		initThemeToggle();
		initLayoutSwitcher();
		initStickyNavbar();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
