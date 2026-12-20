# Fase 4 – Acabamento: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** entrada ao rolar no "acompanhar", sublinhado animado, grain, barra de progresso.
**Architecture:** CSS em `global.css` (grain e sublinhado), `data-revelar` em `acompanhar.astro`, barra em `Post.astro`.
**Tech Stack:** Astro 7, CSS, TS no navegador, Playwright. Notas: só existe o rascunho `modelo.mdx`; testar a barra com `npm run build:rascunhos`.
**Spec:** `docs/superpowers/specs/2026-12-20-acabamento-design.md`

## Global Constraints
- Nada de texto novo. Reduced-motion: sem entrada animada, sem varredura.
- Grain não pode mudar a luminância média do fundo em mais de ~3 níveis (0–255) nem cobrir o texto.

## Review Focus
1. Links que já não têm sublinhado (nota de rodapé, menu, botões) continuam sem.
2. Link que quebra em duas linhas: a varredura acompanha as duas.
3. Barra em nota curta (menor que a tela) e em redimensionamento.
4. Grain nos dois temas: visível de perto, sem faixas, sem cobrir cartões e texto.
5. Celular: nada de rolagem horizontal.

---
### Task 1: Entrada ao rolar + sublinhado
**Files:** `src/pages/[...lang]/acompanhar.astro`, `src/styles/global.css`.
- [ ] Verificação (`verificar-acabamento.cjs`): no acompanhar, `.feed`, `ul.redes`, `ul.ultimas` (se houver) têm `data-revelar` e ficam visíveis após rolar; links da prosa e do hero: `background-size` 0 em repouso e 100% no hover; `[data-footnote-ref]` e `.menu a` sem fundo; reduced-motion: sem `transition` no sublinhado.
- [ ] Falha → implementar → passa → commit.

### Task 2: Grain
**Files:** `src/styles/global.css`.
- [ ] Verificação: `html` com `background-image` de ruído nos dois temas; `body` transparente; amostra do fundo tem variação (desvio > 0.5) e média a menos de 3 níveis de `--fundo`; contraste do título inalterado.
- [ ] Falha → implementar → passa → commit.

### Task 3: Barra de progresso
**Files:** `src/layouts/Post.astro`.
- [ ] Verificação (build de rascunhos, `/notas/modelo/`): `.progresso` existe, `aria-hidden`, `scaleX` ≈ 0 no topo, ≈ 0.5 no meio do corpo, 1 no fim; não existe na home; sem rolagem horizontal no celular.
- [ ] Falha → implementar → passa → commit; rebuild normal ao fim.
