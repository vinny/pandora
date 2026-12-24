(function () {
	'use strict';

	const THEME_KEY = 'pandora-theme';
	const LAYOUT_KEY = 'pandora-layout';
	const COLLAPSED_KEY = 'pandora-collapsed-cats';
	const VALID_LAYOUTS = ['classic', 'cards-full', 'cards-sidebar'];

	function readStorage(key) {
		try {
			return window.localStorage.getItem(key);
		} catch (e) {
			return null;
		}
	}

	function writeStorage(key, value) {
		try {
			window.localStorage.setItem(key, value);
		} catch (e) {
			// Ignore storage errors (private mode / quota)
		}
	}

	function readCollapsed() {
		const raw = readStorage(COLLAPSED_KEY);
		if (!raw) {
			return [];
		}
		try {
			const parsed = JSON.parse(raw);
			return Array.isArray(parsed) ? parsed : [];
		} catch (e) {
			return [];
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

	function initCategoryCollapse() {
		const toggles = document.querySelectorAll('[data-pandora-category-toggle]');
		if (!toggles.length) {
			return;
		}

		let collapsed = readCollapsed();

		function setCategoryState(btn, body, isCollapsed) {
			btn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
			body.hidden = isCollapsed;
		}

		toggles.forEach(function (btn) {
			const id = btn.getAttribute('data-pandora-category-toggle');
			const body = document.querySelector('[data-pandora-category-body="' + id + '"]');
			if (!body) {
				return;
			}

			setCategoryState(btn, body, collapsed.includes(id));

			btn.addEventListener('click', function () {
				const isCollapsed = !body.hidden;
				setCategoryState(btn, body, isCollapsed);

				if (isCollapsed && !collapsed.includes(id)) {
					collapsed.push(id);
				} else if (!isCollapsed) {
					collapsed = collapsed.filter(function (item) {
						return item !== id;
					});
				}
				writeStorage(COLLAPSED_KEY, JSON.stringify(collapsed));
			});
		});
	}

	function init() {
		initThemeToggle();
		initLayoutSwitcher();
		initCategoryCollapse();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
