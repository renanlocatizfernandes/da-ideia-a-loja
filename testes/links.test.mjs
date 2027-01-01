import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('..', import.meta.url));
const textos = readdirSync(raiz, { recursive: true }).filter((f) => f.endsWith('.md') && !f.includes('node_modules'));
test('todo link interno abre um arquivo que existe', () => {
  let n = 0;
  for (const f of textos) for (const [, alvo] of readFileSync(join(raiz, f), 'utf8').matchAll(/\]\((?!https?:|#)([^)#]+)/g)) { n++; assert.ok(existsSync(join(raiz, dirname(f), alvo)), `${f}: ${alvo}`); }
  assert.ok(n > 20);
});
