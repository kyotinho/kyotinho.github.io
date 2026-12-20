import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contraste, proximoTema, temaEfetivo } from '../src/lib/tema.ts';

test('temaEfetivo: chocolate só com a liberação; senão segue o sistema', () => {
  assert.equal(temaEfetivo('chocolate', true, false), 'chocolate');
  assert.equal(temaEfetivo('chocolate', false, false), 'claro');
  assert.equal(temaEfetivo('chocolate', false, true), 'escuro');
  assert.equal(temaEfetivo(null, true, true), 'escuro');
  assert.equal(temaEfetivo(null, false, false), 'claro');
  assert.equal(temaEfetivo('claro', true, true), 'claro');
  assert.equal(temaEfetivo('escuro', false, false), 'escuro');
  assert.equal(temaEfetivo('lixo', false, true), 'escuro');
});

test('proximoTema: claro → escuro → chocolate → claro (com liberação)', () => {
  assert.equal(proximoTema('claro', true), 'escuro');
  assert.equal(proximoTema('escuro', true), 'chocolate');
  assert.equal(proximoTema('chocolate', true), 'claro');
  assert.equal(proximoTema('escuro', false), 'claro');
  assert.equal(proximoTema('claro', false), 'escuro');
});

test('contraste WCAG', () => {
  assert.equal(Math.round(contraste('#000000', '#ffffff') * 10) / 10, 21);
  assert.equal(contraste('#777777', '#777777'), 1);
});

test('paleta chocolate tem contraste AA', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  const bloco = css.match(/html\[data-paleta='chocolate'\][^{]*\{([^}]*)\}/)![1];
  const v = (n: string) => bloco.match(new RegExp(`--${n}:\\s*(#[0-9a-f]{6})`, 'i'))![1];
  assert.equal(v('fundo').toLowerCase(), '#1c120b');
  for (const fundo of ['fundo', 'superficie', 'superficie-2'])
    for (const txt of ['texto', 'texto-suave', 'ambar', 'sobe', 'info', 'dica', 'aviso', 'perigo', 'desce'])
      assert.ok(contraste(v(txt), v(fundo)) >= 4.5, `${txt} sobre ${fundo}: ${contraste(v(txt), v(fundo)).toFixed(2)}`);
  assert.ok(contraste(v('sobre-ambar'), v('ambar')) >= 4.5, 'sobre-ambar');
});
