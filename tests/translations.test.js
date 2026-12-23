import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const src = new URL('../src/', import.meta.url);
const texts = JSON.parse(readFileSync(new URL('i18n/locales/pt-BR.json', src), 'utf8'));
const exists = (key) => key.split('.').reduce((node, part) => node?.[part], texts) !== undefined;

test('every text used by the pages exists in the fallback language', () => {
  const missing = readdirSync(src, { recursive: true })
    .filter((file) => file.endsWith('.tsx'))
    .flatMap((file) => {
      const code = readFileSync(new URL(file.replaceAll('\\', '/'), src), 'utf8');
      return [...code.matchAll(/\bt\(['"`]([\w.]+)['"`]/g)].map(([, key]) => key).filter((key) => !exists(key));
    });
  assert.deepEqual(missing, []);
});
