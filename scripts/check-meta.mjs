import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let errors = 0;

function fail(msg) {
	console.error(`ERROR: ${msg}`);
	errors += 1;
}

// 1. Validate composer.json metadata for phpBB 4 style
const composerPath = path.join(root, 'composer.json');
try {
	const composer = JSON.parse(fs.readFileSync(composerPath, 'utf8'));
	if (composer.type !== 'phpbb-style') {
		fail('composer.json "type" must be "phpbb-style"');
	}
	if (!composer.version || typeof composer.version !== 'string') {
		fail('composer.json is missing a valid "version" string');
	}
	if (!composer.extra?.['display-name']) {
		fail('composer.json is missing "extra.display-name"');
	}
	if (!composer.extra?.['parent-style']) {
		fail('composer.json is missing "extra.parent-style"');
	}
	if (!composer.extra?.['phpbb-version']) {
		fail('composer.json is missing "extra.phpbb-version"');
	}
} catch (err) {
	fail(`Invalid composer.json: ${err.message}`);
}

// 2. Check Pandora CSS modules (no literal hex outside tokens, no transition: all)
const themeDir = path.join(root, 'theme');
const cssFiles = fs.readdirSync(themeDir).filter((f) => f.startsWith('pandora-') && f.endsWith('.css') && f !== 'pandora.min.css');

for (const file of cssFiles) {
	const full = path.join(themeDir, file);
	const raw = fs.readFileSync(full, 'utf8');
	const noComments = raw.replace(/\/\*[\s\S]*?\*\//g, '');

	if (file !== 'pandora-tokens.css') {
		const hexMatch = noComments.match(/#[0-9a-fA-F]{3,8}\b/g);
		if (hexMatch) {
			fail(`${file}: literal hex color(s) found outside pandora-tokens.css: ${hexMatch.join(', ')}`);
		}
	}

	if (/transition\s*:\s*all\b/i.test(noComments)) {
		fail(`${file}: avoid "transition: all"`);
	}
}

// 3. Check UNIX LF line endings across template/ and theme/
function checkLf(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			checkLf(full);
		} else if (/\.(html|css|js)$/i.test(entry.name)) {
			const content = fs.readFileSync(full, 'utf8');
			if (content.includes('\r\n')) {
				fail(`${path.relative(root, full)}: CRLF line endings found (use LF)`);
			}
		}
	}
}

checkLf(path.join(root, 'template'));
checkLf(themeDir);

if (errors > 0) {
	process.exit(1);
}

console.log(`Meta checks passed (${cssFiles.length} CSS modules checked)`);
