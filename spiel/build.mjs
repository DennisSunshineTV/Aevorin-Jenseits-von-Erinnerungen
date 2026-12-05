// Baut den Spielcode (spiel/aevorin.js) zur komprimierten Datei dist/assets/index-<hash>.js
// und trägt sie in dist/index.html ein. Aufruf: npm run spiel
// Optional ein anderer Zielordner statt dist: node spiel/build.mjs <ordner>
import { build } from 'rolldown';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.argv[2] ? resolve(process.argv[2]) : join(root, 'dist');
const tmp = mkdtempSync(join(tmpdir(), 'aevorin-'));
try {
	await build({
		input: join(root, 'spiel', 'aevorin.js'),
		treeshake: false,
		logLevel: 'warn',
		output: { dir: tmp, format: 'esm', minify: true, entryFileNames: 'out.js' },
	});
	const code = readFileSync(join(tmp, 'out.js'));
	const name = `index-${createHash('sha256').update(code).digest('base64url').slice(0, 8)}.js`;
	writeFileSync(join(dist, 'assets', name), code);
	const htmlPath = join(dist, 'index.html');
	const html = readFileSync(htmlPath, 'utf8');
	if (!/assets\/index-[\w-]+\.js/.test(html)) throw new Error('Kein Skript-Eintrag in dist/index.html gefunden.');
	writeFileSync(htmlPath, html.replace(/assets\/index-[\w-]+\.js/, `assets/${name}`));
	console.log(`Gebaut: ${join(dist, 'assets', name)}`);
} finally {
	rmSync(tmp, { recursive: true, force: true });
}
