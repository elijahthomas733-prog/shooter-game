import { readFile, writeFile } from 'node:fs/promises';

const [output] = process.argv.slice(2);
if (!output) throw new Error('Usage: node scripts/export-standalone.mjs <output.html>');

const dist = new URL('../dist/', import.meta.url);
const asset = 'assets/environments/divine/celestial-sanctuary/celestial-sanctuary.glb';
let html = await readFile(new URL('index.html', dist), 'utf8');

const scriptTag = /<script type="module" crossorigin src="(?:\.\/|\/)([^"]+)"><\/script>/;
const stylesheetTag = /<link rel="stylesheet" crossorigin href="(?:\.\/|\/)([^"]+)">/;
const script = html.match(scriptTag);
const stylesheet = html.match(stylesheetTag);
if (!script || !stylesheet) throw new Error('Build the game before exporting the standalone file');

const [js, css, sanctuary] = await Promise.all([
  readFile(new URL(script[1], dist), 'utf8'),
  readFile(new URL(stylesheet[1], dist), 'utf8'),
  readFile(new URL(asset, dist)),
]);

html = html.replace(scriptTag, () => `<script type="module">\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>`);
html = html.replace(stylesheetTag, () => `<style>\n${css}\n</style>`);
html = html.replace('</body>', `<script id="sanctuary-glb" type="application/octet-stream">${sanctuary.toString('base64')}</script>\n</body>`);

await writeFile(output, html);
console.log(`Standalone build written to ${output}`);
