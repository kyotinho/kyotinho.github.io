# Plano — Fase 5 (personalidade)

Spec: `docs/superpowers/specs/2026-12-20-personalidade-design.md`. Execução inline.

1. Teste primeiro: `tests/textos.test.ts` exige `console.ola`/`console.codigo` nos 7 idiomas (vermelho).
   Script Playwright `verificar-personalidade.cjs` com as 4 verificações (vermelho).
2. Textos: bloco `console` em pt, en, es, fr, de, it, zh.
3. `global.css`: `@view-transition` + crossfade de 0,2 s, sob `no-preference`.
4. `ListaNotas.astro` e `Bento.astro`: `>` absoluto no hover/foco; ramo da árvore vira `├>`.
5. `Faixa.astro`: data-atributos, largura travada e script de contagem.
6. `Base.astro`: script inline com o recado.
7. Build, Playwright novo + todos os anteriores, `npm test`, commit, revisão final, correções, push.
