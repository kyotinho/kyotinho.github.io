import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const doSite = createRequire(import.meta.url);
const doRehype = createRequire(doSite.resolve('rehype-katex'));

// O rehype-katex escreve o HTML das fórmulas, e o site carrega o CSS. Os nomes das classes mudam entre versões.
test('o CSS e o HTML das fórmulas vêm da mesma versão do KaTeX', () => {
  assert.equal(doSite('katex').version, doRehype('katex').version);
});
