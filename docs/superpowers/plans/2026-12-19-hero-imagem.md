# Fase 1 – Imagem no hero: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ilustração em mangá à direita do título da página inicial, integrada aos temas claro/escuro, com parallax e glitch discretos.

**Architecture:** imagem tratada uma vez com Pillow e servida como WebP estático em `public/img/`. O `Hero.astro` ganha uma segunda coluna com `<figure>`; blend, máscara e glitch em CSS no próprio componente; parallax num `<script>` curto no mesmo arquivo. Alt traduzido em `hero.imagemAlt`.

**Tech Stack:** Astro 7, CSS puro, TypeScript no navegador, `node --test`, Pillow (só para gerar os WebP), Playwright (verificação visual).

**Spec:** `docs/superpowers/specs/2026-12-19-hero-imagem-design.md`

## Global Constraints

- Sem bibliotecas novas no site (CSS/JS puro).
- Não mudar o estilo atual: cores, fontes, prompt com cursor âmbar, título serifado.
- `prefers-reduced-motion: reduce` → imagem estática, sem parallax nem glitch.
- Escuro: `filter: invert(1)` + `mix-blend-mode: screen`. Claro: `mix-blend-mode: multiply`.
- Todo texto novo nos 7 idiomas (pt, en, es, fr, de, it, zh).
- Antes de dizer que terminou: `npm test` e `npm run build` passam.

## Review Focus

1. Títulos longos em outros idiomas (de "Kyotos Blog", zh) na coluna da esquerda: o título não pode ser esmagado nem quebrar feio entre 56rem e 64rem.
2. Tela de toque: o glitch só pode existir com `(hover: hover) and (pointer: fine)`, senão um toque deixa a imagem "travada" no estado de hover.
3. Troca de tema com a página aberta: o blend tem que mudar na hora (só CSS via `html[data-theme]`, nada calculado em JS).
4. Restos de cinza do JPG: no escuro não pode aparecer um quadrado/névoa ao redor do desenho (brancos limpos + máscara).
5. Primeira pintura: `width`/`height` no `<img>` para não haver salto de layout (CLS) quando a imagem carregar.

Cada item tem verificação na Task 3 (screenshots e checagens listadas).

---

### Task 1: Alt traduzido e teste de paridade das traduções

**Files:**
- Create: `tests/textos.test.ts`
- Modify: `src/i18n/textos/{pt,en,es,fr,de,it,zh}.ts` (nova chave `hero.imagemAlt: string`)

**Interfaces:**
- Produces: `t.hero.imagemAlt: string` (usado pela Task 3).

- [ ] **Step 1: Escrever o teste** `tests/textos.test.ts`: importa os 7 objetos de `../src/i18n/textos/*.ts`; função `forma(v)` que devolve, recursivamente, as chaves ordenadas de objetos simples e trata arrays e funções como folhas (`'array'`, `'funcao'`, `typeof` para o resto). Teste `'as 7 traduções têm as mesmas chaves que pt'`: `assert.deepEqual(forma(x), forma(pt), lang)` para cada idioma. Teste `'alt da imagem do hero existe em todos'`: `assert.ok(x.hero.imagemAlt.trim().length > 20)` para os 7.
- [ ] **Step 2: Rodar** `npm test` → o segundo teste falha (`imagemAlt` undefined). Se o primeiro já falhar antes da chave nova, é divergência antiga: corrigir a tradução que falta e registrar no commit.
- [ ] **Step 3: Adicionar `imagemAlt` dentro de `hero`** nos 7 arquivos, logo após `titulo`. Textos:
  - pt: `Desenho em estilo mangá de Asa Mitaka, de cabelo preto longo e franja, mastigando com um pedaço de comida na mão.`
  - en: `Manga-style drawing of Asa Mitaka, with long black hair and bangs, chewing with a piece of food in her hand.`
  - es: `Dibujo estilo manga de Asa Mitaka, con el pelo negro largo y flequillo, masticando con un trozo de comida en la mano.`
  - fr: `Dessin de style manga d'Asa Mitaka, aux longs cheveux noirs et à frange, mâchant avec un morceau de nourriture à la main.`
  - de: `Zeichnung im Manga-Stil von Asa Mitaka mit langen schwarzen Haaren und Pony, kauend, ein Stück Essen in der Hand.`
  - it: `Disegno in stile manga di Asa Mitaka, con lunghi capelli neri e frangia, che mastica con un pezzo di cibo in mano.`
  - zh: `漫画风格的三鹰朝（Asa Mitaka）插画：黑色长发、留着刘海，手里拿着食物，正在咀嚼。`
- [ ] **Step 4: Rodar** `npm test` → todos passam.
- [ ] **Step 5: Commit** `git commit -m "Hero: alt da imagem nos 7 idiomas e teste de paridade das traduções" -- tests/textos.test.ts src/i18n/textos`

### Task 2: Gerar os WebP

**Files:**
- Create: `public/img/asa.webp` (872×872), `public/img/asa-440.webp` (440×440)

**Interfaces:**
- Produces: os dois arquivos acima, quadrados, tons de cinza.

- [ ] **Step 1: Converter** a partir do JPG recebido (fora do repositório; não commitar o original) com Pillow, em script no scratchpad: `convert('L')`; níveis com `point(lambda v: 255 if v >= 225 else round(v * 255 / 225))` para limpar o branco; salvar WebP `quality=80, method=6` nos dois tamanhos (redimensionar com `LANCZOS`).
- [ ] **Step 2: Conferir**: os dois arquivos abrem, tamanhos 872 e 440 px, cantos (exceto o superior esquerdo) com média 255, `asa.webp` abaixo de ~120 KB.
- [ ] **Step 3: Commit** `git commit -m "Hero: imagem em WebP" -- public/img`

### Task 3: Hero em duas colunas, blend, máscara, parallax e glitch

**Files:**
- Modify: `src/components/Hero.astro`

**Interfaces:**
- Consumes: `t.hero.imagemAlt` (Task 1); `/img/asa.webp`, `/img/asa-440.webp` (Task 2).

- [ ] **Step 1: Marcação.** Envolver prompt, `h1` e linha-fina em `<div class="hero-texto">`. Depois dele, `<figure class="hero-arte" data-arte>` com `<div class="arte-camada" data-parallax>` contendo `<img src="/img/asa-440.webp" srcset="/img/asa-440.webp 440w, /img/asa.webp 872w" sizes="(min-width: 56rem) 26rem, 15rem" width="872" height="872" alt={t.hero.imagemAlt} decoding="async" />`. A `.arte-camada` recebe `style="--arte: url(/img/asa.webp)"` para a cópia do glitch.
- [ ] **Step 2: Layout CSS.** `.hero` vira grid: até 56rem uma coluna (arte abaixo, `justify-self: end`, `width: min(15rem, 60vw)`, `opacity: 0.55`); a partir de 56rem, `grid-template-columns: minmax(0, 1fr) clamp(18rem, 30vw, 26rem)`, `align-items: center`, gap `clamp(1.5rem, 4vw, 3rem)`. O `h1` mantém o `clamp` atual.
- [ ] **Step 3: Blend e máscara.** Na `img` e na cópia: `mask-image: radial-gradient(closest-side, #000 62%, transparent 100%)` (com `-webkit-mask-image`). `html[data-theme='dark']`: `filter: invert(1); mix-blend-mode: screen`. `html[data-theme='light']`: `mix-blend-mode: multiply`. Seletores com `:global(...)`, como em `Cabecalho.astro`.
- [ ] **Step 4: Glitch.** Só dentro de `@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. `.arte-camada::after` = cópia via `background: var(--arte) center / cover`, mesma máscara e blend, tingida de âmbar (no escuro `filter: invert(1) sepia(1) saturate(4) hue-rotate(-10deg)`; no claro `sepia(1) saturate(4)`), `opacity: 0` em repouso. No `:hover` da figura: `@keyframes glitch` de ~400 ms, `steps`, 4–5 quadros alternando `clip-path: inset(...)` em faixas horizontais e `translateX(±4px)` na cópia (que fica com opacidade ~0.7 durante a animação) e um tremor de 2 px na `img`. Roda uma vez por hover.
- [ ] **Step 5: Parallax.** `<script>` no componente: sai cedo se `matchMedia('(prefers-reduced-motion: reduce)')` ou se não for `(pointer: fine)`. Ouve `pointermove` no `.hero`, calcula posição relativa ao centro (−1..1) e, num único `requestAnimationFrame` por movimento, grava `--px`/`--py` em `[data-parallax]`; `pointerleave` volta para 0. CSS: `transform: translate3d(calc(var(--px, 0) * 8px), calc(var(--py, 0) * 8px), 0)` com `transition: transform 0.4s ease-out`.
- [ ] **Step 6: Build e testes.** `npm install` (se faltar `node_modules`), `npm test`, `npm run build` → ambos passam; `dist/index.html` e `dist/en/index.html` contêm `asa-440.webp` e o alt do idioma.
- [ ] **Step 7: Verificação visual** com Playwright sobre `npm run preview`: screenshots de `/` em 1440×900 escuro e claro, `/de/` e `/zh/` em 1024×768 (Review Focus 1), `/` em 390×844 (celular). Conferir: sem quadrado/névoa ao redor no escuro (RF4), multiplica sobre o fundo no claro, alternar `data-theme` no console muda o blend na hora (RF3), `img.naturalWidth > 0` e sem deslocamento de layout após carregar (RF5), com `reducedMotion: 'reduce'` o `--px` não muda ao mover o mouse, e em contexto com `hasTouch: true` o glitch não dispara (RF2).
- [ ] **Step 8: Commit** `git commit -m "Hero: ilustração ao lado do título com blend por tema, parallax e glitch" -- src/components/Hero.astro`
