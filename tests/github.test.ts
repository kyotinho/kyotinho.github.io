import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRepos, getRepos } from '../src/lib/github.ts';

const repo = (nome: string, pushed: string, extra: Record<string, unknown> = {}) => ({
  name: nome,
  html_url: `https://github.com/kyotinho/${nome}`,
  description: `descrição de ${nome}`,
  language: 'Python',
  stargazers_count: 3,
  pushed_at: pushed,
  fork: false,
  archived: false,
  ...extra,
});

test('tira forks, arquivados e o repositório do README de perfil; mais recentes primeiro', () => {
  const r = parseRepos([
    repo('antigo', '2025-01-01T00:00:00Z'),
    repo('kyotinho', '2026-12-18T00:00:00Z'),
    repo('um-fork', '2026-12-17T00:00:00Z', { fork: true }),
    repo('arquivado', '2026-12-16T00:00:00Z', { archived: true }),
    repo('novo', '2026-12-10T00:00:00Z'),
  ]);
  assert.deepEqual(
    r?.map((x) => x.nome),
    ['novo', 'antigo'],
  );
});

test('respeita o limite', () => {
  const lista = Array.from({ length: 8 }, (_, i) => repo(`r${i}`, `2026-12-0${i + 1}T00:00:00Z`));
  assert.equal(parseRepos(lista, { limite: 5 })?.length, 5);
});

test('descrição vazia vira null; linguagem ausente vira null', () => {
  const [r] = parseRepos([repo('x', '2026-12-01T00:00:00Z', { description: '  ', language: null })]) ?? [];
  assert.equal(r.descricao, null);
  assert.equal(r.linguagem, null);
});

test('formato inesperado devolve null', () => {
  assert.equal(parseRepos({ message: 'API rate limit exceeded' }), null);
  assert.equal(parseRepos([{ name: 'sem-url' }]), null);
});

test('API fora do ar: lista vazia, sem quebrar o build', async () => {
  const falha = (async () => {
    throw new Error('rede indisponível');
  }) as typeof fetch;
  assert.deepEqual(await getRepos(falha), []);
  const limite = (async () => new Response('{"message":"rate limit"}', { status: 403 })) as typeof fetch;
  assert.deepEqual(await getRepos(limite), []);
});

test('envia o token quando existe', async () => {
  process.env.GITHUB_TOKEN = 'abc';
  let auth: string | undefined;
  const f = (async (_u: string, init?: RequestInit) => {
    auth = (init?.headers as Record<string, string>).authorization;
    return new Response(JSON.stringify([repo('a', '2026-12-01T00:00:00Z')]));
  }) as typeof fetch;
  const r = await getRepos(f);
  delete process.env.GITHUB_TOKEN;
  assert.equal(auth, 'Bearer abc');
  assert.equal(r.length, 1);
});
