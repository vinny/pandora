import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const themeDir = path.join(root, 'theme');
const outFile = path.join(themeDir, 'pandora.min.css');

const files = [
	'pandora-tokens.css',
	'pandora-colours.css',
	'pandora-header.css',
	'pandora-footer.css',
	'pandora-index.css',
	'pandora-viewforum.css',
	'pandora-viewtopic.css',
	'pandora-responsive.css',
	'pandora-cp.css',
	'pandora-posting.css'
];

function minifyCss(css) {
	return css
		.replace(/\/\*[\s\S]*?\*\//g, '')
		.replace(/\s+/g, ' ')
		.replace(/\s*([{}:;,>~+])\s*/g, '$1')
		.replace(/;}/g, '}')
		.trim();
}

const combined = files
	.map((file) => fs.readFileSync(path.join(themeDir, file), 'utf8'))
	.join('\n');

const minified = minifyCss(combined) + '\n';
fs.writeFileSync(outFile, minified, 'utf8');

const kb = (Buffer.byteLength(minified, 'utf8') / 1024).toFixed(1);
console.log(`Built theme/pandora.min.css (${kb} KB from ${files.length} files)`);
