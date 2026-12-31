import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import vm from 'node:vm';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /<!doctype html>/i);
assert.match(html, /<html lang="ko">/);
assert.match(html, /<meta name="viewport"/);
for (const section of ['forecast', 'industries', 'risks', 'scenario', 'sources']) {
  assert.match(html, new RegExp(`id="${section}"`));
}
for (const control of ['industryCards', 'industryDetail', 'scenarioText', 'filters', 'reset', 'print']) {
  assert.match(html, new RegExp(`id="${control}"`));
}
const code = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(code, 'Inline app JavaScript exists');
new vm.Script(code, { filename: 'index.html inline script' });
assert.match(code, /renderIndustries\(\)/);
assert.match(code, /renderScenario\(\)/);
console.log('PASS: HTML structure, essential controls, and JavaScript syntax');
