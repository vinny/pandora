import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pandoraTemplatesDir = path.join(root, 'template');

// Allow CI to pass the prosilver template directory via env var or CLI arg
const prosilverTemplatesDir =
	process.argv[2] ||
	process.env.PROSILVER_TEMPLATE_DIR ||
	path.resolve(root, '..', 'prosilver', 'template');

if (!fs.existsSync(prosilverTemplatesDir)) {
	console.error(`ERROR: prosilver template directory not found: ${prosilverTemplatesDir}`);
	process.exit(1);
}

function extractEvents(source) {
	const events = new Set();
	const regex = /<!--\s*EVENT\s+([a-zA-Z0-9_]+)\s*-->|{%\s*EVENT\s+([a-zA-Z0-9_]+)\s*%}/g;
	let match;
	while ((match = regex.exec(source)) !== null) {
		events.add(match[1] || match[2]);
	}
	return events;
}

// Events intentionally relocated between overridden templates.
const MOVED_EVENTS = new Map([
	['overall_footer_timezone_before', 'overall_footer.html'],
	['overall_footer_timezone_after', 'overall_footer.html'],
]);

const htmlFiles = fs.readdirSync(pandoraTemplatesDir).filter((f) => f.endsWith('.html'));
const pandoraEventsByFile = new Map();
for (const file of htmlFiles) {
	pandoraEventsByFile.set(file, extractEvents(fs.readFileSync(path.join(pandoraTemplatesDir, file), 'utf8')));
}

let checked = 0;
let totalEvents = 0;
let errors = 0;

for (const file of htmlFiles) {
	const prosilverFile = path.join(prosilverTemplatesDir, file);
	if (!fs.existsSync(prosilverFile)) {
		continue; // Pandora-only template (e.g., pandora_config.html)
	}

	const expected = extractEvents(fs.readFileSync(prosilverFile, 'utf8'));
	const actual = pandoraEventsByFile.get(file);

	checked += 1;
	totalEvents += expected.size;

	for (const event of expected) {
		if (actual.has(event)) {
			continue;
		}
		const targetFile = MOVED_EVENTS.get(event);
		if (targetFile && pandoraEventsByFile.get(targetFile)?.has(event)) {
			continue;
		}
		console.error(`ERROR: ${file} is missing prosilver template event "${event}"`);
		errors += 1;
	}
}

if (errors > 0) {
	process.exit(1);
}

console.log(`Template events OK: ${totalEvents}/${totalEvents} events preserved across ${checked} overridden templates`);
