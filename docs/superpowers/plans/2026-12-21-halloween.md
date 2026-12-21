# Halloween Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Estação `halloween` (outubro inteiro): névoa em CSS, fantasmas em pixel art que passam pelo topo da inicial, teia no cabeçalho, túmulos e abóboras no rodapé e uma lanterna na foto que mostra a caveira por baixo da Asa; botão de enfeites com abóbora desliga tudo.

**Architecture:** Segue o padrão das estações: `estacaoDe` decide no `<head>`, `html[data-estacao='halloween']`, `html[data-natal-desligado]` para enfeites desligados, evento `natal-mudou`. As cenas fixas (teia, rodapé, fantasmas) são SVG em pixel art gerado no build com `svgPixel` e só aparecem pela regra CSS da estação. A parte pura (quando os fantasmas passam, onde fica a lanterna) vai para `src/lib/halloween.ts`, com testes.

**Tech Stack:** Astro 7, TypeScript, CSS/JS puros, `node --test`, Playwright (scratchpad), Pillow (só para preparar a arte, no scratchpad).

**Spec:** `docs/superpowers/specs/2026-12-20-halloween-design.md`

## Global Constraints

- Sem bibliotecas; CSS/JS puros. Não mudar o estilo existente, só incrementar.
- Época: outubro inteiro (1 a 31). `?estacao=halloween` força. Escolha do botão em `enfeites-halloween`.
- Fora de outubro nada muda no visual e `asa-caveira*.webp` não é baixada.
- Movimento reduzido: névoa parada, fantasmas não passam, aranha parada; lanterna continua (sem transição).
- Tudo decorativo `aria-hidden`; nada novo recebe foco; contraste do texto não muda.
- Claro, escuro, chocolate e celular; sem rolagem horizontal.
- Textos novos (`halloween.enfeites`, `halloween.feliz`) nos 7 idiomas, testados em `tests/textos.test.ts`.
- Outros temas continuam passando (natal, ano-novo, páscoa, abril).
- Antes de dizer que terminou: `npm test`, `npm run build` (148 páginas) e os scripts Playwright.
- Nada vai para `main` sem o "Publicar no site" do usuário.

## Review Focus

1. Desligar os enfeites com a lanterna acesa ou os fantasmas no meio do caminho: lanterna some, fantasmas somem, partículas da foto voltam; religar reaplica (e faz os fantasmas passarem).
2. Celular: arrastar o dedo na foto move a lanterna sem rolar a página; fora da foto a página rola normal; soltar apaga a lanterna.
3. Voltar à inicial na mesma visita (ou recarregar): fantasmas não passam de novo; nova aba/visita: passam.
4. Névoa nunca cobre o texto nem captura cliques (links e botões continuam clicáveis por cima dela).
5. Fora de outubro (30/09, 01/11) nada aparece e a caveira não é baixada.

Testes: 1 → Task 4/5 (`desligar`); 2 → Task 4 (`celular`); 3 → Task 3 (`devePassar`) e Task 5 (`fantasmas`); 4 → Task 5 (`nevoa`); 5 → Task 1 e Task 5 (`epoca`).

---

### Task 1: Estação halloween

**Files:**
- Modify: `src/lib/estacoes.ts`, `tests/estacoes.test.ts`

**Interfaces:**
- Produces: `type Estacao = 'natal' | 'anonovo' | 'pascoa' | 'abril' | 'halloween'`; `estacaoDe` aceita `forcar === 'halloween'`.

- [ ] **Step 1: Failing test** `halloween: outubro inteiro`: `estacaoDe(new Date(2027, 9, 1))`, `(2027, 9, 15)`, `(2027, 9, 31, 23, 59)` → `'halloween'`; `(2027, 8, 30)` e `(2027, 10, 1)` → `null`; `estacaoDe(new Date(2027, 6, 1), 'halloween')` → `'halloween'`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** `if (mes === 10) return 'halloween';` antes do cálculo da Páscoa; `forcar` aceita `'halloween'`. A função continua autossuficiente.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** commit `"Halloween: estação (outubro inteiro)"`.

### Task 2: Textos, botão com abóbora, teia e rodapé assombrado

**Files:**
- Create: `src/lib/halloween.ts` (desenhos em pixel art), `src/components/halloween/Teia.astro`, `src/components/halloween/Cemiterio.astro`
- Modify: `src/i18n/textos/*.ts`, `tests/textos.test.ts`, `tests/halloween.test.ts`, `src/components/Cabecalho.astro`, `src/components/Rodape.astro`

**Interfaces:**
- Produces: bloco `halloween: { enfeites, feliz }` nos 7 idiomas (pt: `'enfeites de halloween'`, `'feliz halloween'`), inserido depois do bloco `abril`.
- `src/lib/halloween.ts`: `export const TEIA: string[]`, `export const ARANHA: string[]`, `export const TUMULO: string[]`, `export const ABOBORA: string[]`, `export const FANTASMA_A: string[]`, `export const FANTASMA_B: string[]` (grades de caracteres para `svgPixel`, `.` = vazio) e `export const PALETA_HALLOWEEN: Record<string, string>`.
- Botão de enfeites: `data-rotulo-halloween`, ícone `.icone-halloween` (abóbora em traço, como os outros ícones).
- `.teia` e `.cemiterio` visíveis só com `html[data-estacao='halloween']:not([data-natal-desligado])`.

- [ ] **Step 1: Failing tests:**
  - `tests/textos.test.ts` → `textos de halloween nos 7 idiomas`: `enfeites` e `feliz` com ≥ 2 caracteres; fora do pt, `enfeites` diferente do pt (`feliz` pode coincidir, ex.: es "feliz halloween").
  - `tests/halloween.test.ts` → `desenhos de halloween são grades retangulares com cores conhecidas`: para cada grade exportada, todas as linhas têm o mesmo comprimento e todo caractere ≠ `.` existe em `PALETA_HALLOWEEN`; `FANTASMA_A` e `FANTASMA_B` têm o mesmo tamanho; `TUMULO` tem o caractere `t` (letras do "RIP", cor própria na paleta).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** textos nos 7 idiomas; `halloween.ts` com os desenhos (escala e traço da árvore/Papai Noel: abóbora laranja com olhos e boca em amarelo aceso, lápide cinza com "RIP", fantasma branco com olhos pretos, teia cinza fina em canto, aranha preta pequena com fio); `Teia.astro` no canto direito abaixo da linha do cabeçalho (onde ficam as `Luzes`), aranha pendurada num fio que balança com `@keyframes` (parada com movimento reduzido); `Cemiterio.astro` no lugar da `Arvore` (mesmo posicionamento: apoiado na linha do rodapé), com 2 túmulos, 2–3 abóboras com brilho (`.brilho` piscando devagar, parado com movimento reduzido) e `feliz halloween` em mono como o "feliz natal"; botão com `data-rotulo-halloween` e o ícone, seguindo as regras de `.icone-pascoa`/`.icone-abril` (cor laranja `#f08a24` quando ligado).
- [ ] **Step 4:** `npm test` → PASS; `npm run build` → 148 páginas.
- [ ] **Step 5:** commit `"Halloween: textos, botão com abóbora, teia e cemitério no rodapé"`.

### Task 3: Névoa e fantasmas

**Files:**
- Create: `src/components/halloween/Nevoa.astro`, `src/components/halloween/Fantasmas.astro`
- Modify: `src/lib/halloween.ts`, `tests/halloween.test.ts`, `src/layouts/Base.astro`

**Interfaces:**
- `export function devePassar(o: { inicial: boolean; jaPassou: boolean; ligado: boolean; grande: boolean; semMovimento: boolean; clique: boolean }): boolean` — passa se `ligado && inicial && grande && !semMovimento && (clique || !jaPassou)`.
- sessionStorage `fantasmas-passaram = '1'` gravado quando passam sozinhos.
- Névoa: `<div class="nevoa" aria-hidden="true">` fixo, `pointer-events: none`, `z-index` abaixo do conteúdo (o `main`, o cabeçalho e o rodapé ficam por cima), 3 camadas de `radial-gradient` largos deslizando em `@keyframes` de 60–120 s, mais densa embaixo (`mask-image: linear-gradient(to top, #000 0%, transparent 70%)`); cores: claro `rgba(120,120,130,.12)`, escuro/chocolate `rgba(200,230,215,.07)`; movimento reduzido: `animation: none`.
- Fantasmas: `Fantasmas.astro` com `<template data-fantasma-quadros>` (`FANTASMA_A`/`FANTASMA_B` via `svgPixel`, escala 3); passam pelo pé do `.hero` como o Papai Noel (mesma medida de chão: topo da `.faixa` ou fundo do hero), 2–3 fantasmas em fila com atraso, sobe e desce (seno, amplitude ~6px) atravessando ~80% da largura e somem descendo e ficando transparentes na faixa; um por vez na tela (`passando` como `noelNaRua`). Escutam `natal-mudou`: `detail === true` → `devePassar({..., clique: true})`; `false` → remove o palco na hora.

- [ ] **Step 1: Failing test** `devePassar`: tabela — `{inicial:true, jaPassou:false, ligado:true, grande:true, semMovimento:false, clique:false}` → true; mesmo com `jaPassou:true` → false; `jaPassou:true, clique:true` → true; `ligado:false` → false; `inicial:false` → false; `grande:false` → false; `semMovimento:true, clique:true` → false.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** `devePassar` + os dois componentes; montar `<Nevoa />` e `<Fantasmas />` no `Base.astro` junto dos outros (depois de `<Abril />`).
- [ ] **Step 4:** `npm test` → PASS; `npm run build` → 148 páginas.
- [ ] **Step 5:** commit `"Halloween: névoa e fantasmas no topo da inicial"`.

### Task 4: Lanterna e caveira na foto

**Files:**
- Create: `public/img/asa-caveira.webp`, `public/img/asa-caveira-escuro.webp` (script Pillow no scratchpad a partir de `docs/arte/asa-caveira-original.webp`)
- Modify: `src/components/Eu.astro`, `src/lib/halloween.ts`, `tests/halloween.test.ts`

**Interfaces:**
- `export function posLanterna(x: number, y: number, caixa: { left: number; top: number; width: number; height: number }): { px: number; py: number } | null` — porcentagens 0–100 dentro da foto; `null` fora dela.
- Eu.astro: cada arte ganha `data-caveira="/img/asa-caveira(.webp|-escuro.webp)"`; com halloween ligado, o script cria `<img class="caveira">` (claro/escuro, mesmo critério de exibição das artes) dentro da `.moldura`, por cima da Asa, com `mask-image: radial-gradient(circle at var(--lx) var(--ly), #000 0, #000 var(--lr), transparent calc(var(--lr) + 12%))`, `--lr: 17%`, e `opacity: 0` até a lanterna acender (classe `.lanterna-acesa` na `.moldura`). Só cria (e baixa) a caveira na primeira vez que o halloween estiver ligado.
- Mouse: `pointermove`/`pointerleave` na `.moldura`. Toque: `pointerdown` na foto acende, `pointermove` move, `pointerup/cancel` apaga; com halloween ligado, `.foto` recebe `touch-action: none` (só a foto; o resto da página rola).
- Partículas: o `pointermove` existente ignora o mouse e limpa o canvas enquanto `halloween` estiver ligado; desligou, voltam.
- Desligar: remove `.lanterna-acesa` e esconde a caveira na hora.

- [ ] **Step 1: Failing test** `posLanterna`: caixa `{left:100, top:50, width:200, height:200}`; `(200,150)` → `{px:50, py:50}`; `(100,50)` → `{px:0, py:0}`; `(300,250)` → `{px:100, py:100}`; `(99,150)` → `null`; `(200,251)` → `null`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** arte: recortar a moldura e o fundo cinza do original, deixar o fundo transparente e alinhar o enquadramento ao da Asa (`asa-mitaka.webp`, 560×560), gerando as duas versões pelo mesmo critério das artes existentes (comparar `asa-coelhinha.webp` com `asa-coelhinha-escuro.webp` para reproduzir a versão escura); `posLanterna`; mudanças no `Eu.astro`.
- [ ] **Step 4:** `npm test` → PASS; `npm run build` → 148 páginas.
- [ ] **Step 5:** commit `"Halloween: lanterna mostra a caveira na foto"`.

### Task 5: Verificação no navegador

**Files:**
- Create (scratchpad): `halloween-verificar.cjs` (mesmo formato de `abril-verificar.cjs`: `SO=` e `BASE=`)

- [ ] **Step 1: Escrever o script** com as partes:
  - `epoca`: 2027-10-01 e 2027-10-31 → `halloween`; 2027-09-30 e 2027-11-01 → nada, e nenhum pedido de `asa-caveira` na rede.
  - `cenas`: com `?estacao=halloween`, `.nevoa`, `.teia` e `.cemiterio` visíveis; texto "feliz halloween" no rodapé; em `/en/` o texto inglês; botão com rótulo "enfeites de halloween" e `.icone-halloween` visível; sem rolagem horizontal em 1440 e 375.
  - `nevoa`: `pointer-events` da névoa é `none`; clicar num link do menu e no botão de tema funciona com a névoa por cima; nenhum texto do `main` tem a névoa acima dele (`elementFromPoint` no centro de um parágrafo devolve o parágrafo ou filho).
  - `fantasmas`: na 1ª carga da inicial (1440px) aparece o palco dos fantasmas e some em ≤ 9 s; recarregar → não aparece; desligar e religar → aparece; desligar com eles passando → somem na hora; 375px → não aparecem; em `/timeline/` → não aparecem.
  - `lanterna`: mouse sobre a foto → `.lanterna-acesa`, caveira carregada e `--lx/--ly` seguindo o mouse; sair → apaga; canvas de partículas vazio durante a lanterna; partículas reagem de novo com enfeites desligados.
  - `desligar`: o botão de abóbora desliga → sem névoa, teia, cemitério, lanterna; religa → voltam.
  - `movimento`: reduzido → névoa com `animation-name: none`, fantasmas não passam, lanterna acende.
  - `celular` (iPhone 13): toque e arraste na foto acende e move a lanterna sem rolar a página (`scrollY` igual); soltar apaga; arrastar fora da foto rola.
  - `temas`: prints claro, escuro e chocolate (com `tema-chocolate=1`), sem erros de página.
- [ ] **Step 2:** `npm run build` e rodar contra o preview → `tudo ok`.
- [ ] **Step 3:** regressões: `abril-verificar`, `pascoa-verificar`, `ano-novo-verificar`, `natal-verificar`, `derreter`, `hover-arte`, `verificar-eu`, `tema-icone`, `bug-floco` → todos ok.
- [ ] **Step 4:** prints (claro, escuro, chocolate, celular, rodapé, lanterna, fantasmas passando) em `.superpowers/previas/`; corrigir o que os prints mostrarem com teste RED→GREEN no script.
