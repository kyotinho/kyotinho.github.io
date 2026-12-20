# 1º de abril Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Estação `abril` (só 1º de abril) que deixa o site burro de propósito: textos errados e zoados nos 7 idiomas, menu embaralhado, botão de tema que foge uma vez, título em Comic Neue, Asa de cabeça para baixo e letras que caem no topo da inicial; o nariz de palhaço desliga tudo.

**Architecture:** Os textos zoados são gerados no build ao lado dos normais (`<Zoeira>` renderiza dois spans) e o CSS mostra um ou outro conforme `html[data-estacao='abril']:not([data-natal-desligado])` — sem piscar e sem script para trocar texto. Comportamentos (menu, botão fugindo, letras caindo, Asa no toque, echo final) ficam num componente `abril/Abril.astro` montado no `Base`, com a parte pura em `src/lib/abril.ts`.

**Tech Stack:** Astro 7, TypeScript, CSS/JS puros, `node --test`, Playwright (scratchpad), fonte Comic Neue (OFL) em `public/fonts/`.

**Spec:** `docs/superpowers/specs/2026-12-20-primeiro-de-abril-design.md`

## Global Constraints

- Sem bibliotecas; CSS/JS puros. Fora do dia, nada muda no visual.
- Movimento reduzido: botão não foge, foto não anima, letras não caem, echo aparece pronto.
- Teclado nunca é "enganado": nada foge do foco; ordem do DOM = ordem visual do menu.
- Leitor de tela lê o texto que está na tela (o span escondido usa `display:none`).
- Todo texto novo nos 7 idiomas, testado em `tests/textos.test.ts`; versões zoadas diferem das normais.
- Época: só 1º de abril; vence a Páscoa nesse dia (2029). `?estacao=abril` força. Escolha do botão em `enfeites-abril`.
- Comic Neue carregada só quando a regra do dia se aplica (`@font-face` só baixa quando usado).
- Antes de dizer que terminou: `npm test`, `npm run build` (148 páginas) e os scripts Playwright.
- Nada vai para `main` sem o "Publicar no site" do usuário.

## Review Focus

1. Botão de enfeites desligado no meio da visita: tudo volta ao normal na hora (textos, ordem do menu, fonte, foto, letras caídas voltam), e religar reaplica.
2. Letras caindo em texto com link (linha fina): o link continua clicável e leva ao lugar certo; leitor de tela lê a palavra inteira, não letra por letra.
3. Chinês e acentos: dividir em letras não quebra caracteres (usar `Array.from`/iteração por code point).
4. Celular (sem hover): nada cai, botão não foge, foto endireita no toque e volta no segundo toque.
5. 2029: 1º de abril é `abril`, 31/03 e 02/04 seguem `pascoa`.

Testes: 1 → Task 4 (Playwright `desligar`); 2 e 3 → Task 4 (`letras`) e Task 3 (`partes`); 4 → Task 4 (`celular`); 5 → Task 1.

---

### Task 1: Estação `abril`

**Files:** Modify `src/lib/estacoes.ts`; Test `tests/estacoes.test.ts`

**Interfaces:** Produces `type Estacao = 'natal' | 'anonovo' | 'pascoa' | 'abril'`.

- [ ] **Step 1: Failing tests**

```ts
test('1º de abril, só no dia', () => {
  assert.equal(estacaoDe(new Date(2027, 3, 1)), 'abril');
  assert.equal(estacaoDe(new Date(2027, 3, 2)), null);
  assert.equal(estacaoDe(new Date(2027, 2, 31)), null);
});
test('2029: 1º de abril vence a Páscoa só no dia', () => {
  assert.equal(estacaoDe(new Date(2029, 3, 1)), 'abril');
  assert.equal(estacaoDe(new Date(2029, 2, 31)), 'pascoa');
  assert.equal(estacaoDe(new Date(2029, 3, 2)), 'pascoa');
});
test('?estacao=abril força', () => assert.equal(estacaoDe(new Date(2027, 6, 1), 'abril'), 'abril'));
```

- [ ] **Step 2:** `npm test` → FAIL nos 3.
- [ ] **Step 3:** aceitar `'abril'` em `forcar`; `if (mes === 4 && dia === 1) return 'abril';` antes do cálculo da Páscoa.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** commit `"1º de abril: estação (vence a Páscoa no dia)"`.

### Task 2: Textos zoados (7 idiomas) e `<Zoeira>`

**Files:**
- Create: `src/components/abril/Zoeira.astro`
- Modify: `src/i18n/textos/*.ts`, `src/styles/global.css`
- Test: `tests/textos.test.ts`

**Interfaces:**
- Produces bloco `abril` em cada idioma:
  `{ enfeites, echo, titulo, marca, menu: { timeline, certificados, acompanhar }, usuario, frases: string[], rodape: { acompanhar, rss, readme }, legenda, subtitulo: Trecho[], destaque, opsec /* com {n} */, opsecComentario, sobreTitulo, sobreBlocos: { rotulo, texto }[] /* 3 */, lerMenos }`.
- `<Zoeira normal={string} zoeira={string} />` → `<span class="z-normal">…</span><span class="z-zoeira">…</span>`; também aceita slots `normal`/`zoeira` para HTML.
- CSS global: `.z-zoeira { display: none }`; `html[data-estacao='abril']:not([data-natal-desligado]) .z-normal { display: none }` e `… .z-zoeira { display: revert }` (inline). Elementos de bloco usam `data-z="normal|zoeira"` com a mesma regra.

- [ ] **Step 1: Failing test** `textos de 1º de abril nos 7 idiomas, zoados`: todas as chaves existem; `titulo`, `marca`, `menu.*`, `rodape.*`, `usuario`, `legenda`, `destaque`, `sobreTitulo`, `lerMenos` diferem dos normais correspondentes (`hero.titulo`, `nav.*`, …); `opsec` contém `{n}`; `subtitulo` tem os mesmos `a` (slugs, na mesma ordem) que `hero.subtitulo`; `frases.length >= 3`; `sobreBlocos.length === 3`. pt exatamente como no desenho (frases do topo pt: 'testanu i estudanu estrategias', 'procurandu edji', 'compranu no topu').
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** escrever os blocos nos 7 idiomas (piadas equivalentes, erros típicos de cada língua, palavras reconhecíveis) + `Zoeira.astro` + CSS.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** commit `"1º de abril: textos zoados nos 7 idiomas"`.

### Task 3: Aplicar no site (textos, fonte, Asa, botão)

**Files:**
- Create: `src/lib/abril.ts`, `tests/abril.test.ts`, `src/components/abril/Abril.astro`, `public/fonts/comic-neue-700.woff2`
- Modify: `Cabecalho.astro` (marca, menu, botão nariz), `Hero.astro` (manchete, usuário, linha fina, frases, echo), `Eu.astro` (legenda, Asa virada), `Rodape.astro`, `Bento.astro` (títulos, opsec, sobre), `src/layouts/Base.astro`

**Interfaces:**
- `embaralhar<T>(itens: T[], aleatorio: () => number): T[]` — nunca devolve a mesma ordem quando `itens.length >= 2`.
- `partes(texto: string): string[]` — divide por code point (`Array.from`), preservando espaços.
- Hero: `data-frases-abril` no `[data-digitando]`; `sequencia()` usa as frases zoadas quando abril ligado; ao desligar pela 1ª vez na visita (`sessionStorage['abril-echo']`), a próxima frase é `echo "<abril.echo>"`; com movimento reduzido, o texto fixo vira a 1ª frase zoada (e volta ao desligar).
- Botão de enfeites: `data-rotulo-abril`, ícone `.icone-abril` (nariz: círculo vermelho com brilho).
- Abril.astro (só com `data-estacao='abril'`): menu embaralhado (DOM real, guarda a ordem original para restaurar), botão de tema foge uma vez no primeiro `pointerenter` de mouse (pula ~44px para a esquerda e volta em 700 ms; nunca com teclado/toque/movimento reduzido), Asa: CSS `rotate(180deg)` na `.moldura`, endireita em `:hover`/`:focus-within`; toque alterna a classe `.endireitada`. `@font-face 'Comic Neue'` + `.manchete { font-family: 'Comic Sans MS', 'Comic Neue', cursive }` sob a regra do dia. Escuta `natal-mudou` para desfazer/refazer.

- [ ] **Step 1: Failing tests** `tests/abril.test.ts`: `embaralhar` (100 sorteios de [1,2,3] nunca dão [1,2,3]; mantém os mesmos elementos; `[x]` → `[x]`; `[]` → `[]`); `partes('Blog do Kioto')` tem 13 itens; `partes('你好，黑客')` tem 5; `partes('não')` tem 3.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** `src/lib/abril.ts`; fonte: baixar `@fontsource/comic-neue` com `npm pack`, copiar o woff2 latin 700 para `public/fonts/` (sem adicionar dependência); componentes conforme Interfaces.
- [ ] **Step 4:** `npm test` → PASS; `npm run build` → 148 páginas.
- [ ] **Step 5:** commit `"1º de abril: site zoado (textos, menu, botão, fonte, Asa)"`.

### Task 4: Letras caindo + verificação no navegador

**Files:**
- Modify: `src/components/abril/Abril.astro`
- Create (scratchpad): `abril-verificar.cjs`

**Interfaces:** letras só com `(hover: hover) and (pointer: fine)` e sem movimento reduzido, em `.hero .manchete`, `.hero .linha-fina[data-z='zoeira']`, `.bento .bloco` (títulos e textos, não em `.terminal`). Cada nó de texto vira `<span class="sr">texto</span><span aria-hidden="true">` + um `<span class="letra">` por `partes()`; `pointerover` numa `.letra` → classe `cai` com `--dx/--dy/--giro` aleatórios; volta depois de 3 s. Desligar restaura os nós originais.

- [ ] **Step 1: Escrever `abril-verificar.cjs`** (partes por `SO=`, `BASE` por env):
  - `epoca`: 2027-04-01 → `abril`; 2027-04-02 → nada; 2029-04-01 → `abril`.
  - `textos`: no dia, aparecem "Blog do Kioto", `~/kyotinhu`, "timilaine", "sertificados", "acompanha", `sduo@kyotinho`, "Ler menos", `sobre_final_v2_AGORAVAI.txt`, `opsec god, nota: 0`, "Nota"; o texto normal está `display:none`; em `/en/` aparecem as versões inglesas.
  - `menu`: ordem diferente da normal, mesmos 3 links, `aria-current` preservado.
  - `fonte`: manchete com `Comic` na `font-family` e `document.fonts.check('700 1em "Comic Neue"')` verdadeiro após carregar.
  - `botao`: primeiro hover do mouse move o botão de tema e ele volta; segundo hover não move; clique troca o tema; foco por Tab não move.
  - `asa`: `.moldura` girada 180°; hover endireita.
  - `letras`: hover numa letra do título → classe `cai`; depois de 3,5 s volta; link "Ecomonia" continua clicável (navega para `/assuntos/economia/`); `.sr` da manchete contém "Blog do Kioto".
  - `desligar`: clicar no nariz → textos normais, ordem do menu original, fonte normal, foto normal, sem `.letra` na página; echo `echo "1º de abril!"` aparece no topo; religar reaplica.
  - `movimento`: reduzido → sem `.letra`, botão não foge, primeira frase zoada aparece fixa.
  - `celular` (375px, toque): sem `.letra`, toque na foto endireita e outro toque volta.
- [ ] **Step 2:** implementar as letras caindo.
- [ ] **Step 3:** `npm run build` e rodar `abril-verificar.cjs` contra o preview → `tudo ok`.
- [ ] **Step 4:** regressão: `pascoa-verificar`, `ano-novo-verificar`, `natal-verificar`, `derreter`, `hover-arte`, `verificar-eu`, `tema-icone`, `bug-floco` → todos ok.
- [ ] **Step 5:** prints (claro, escuro, celular, rodapé, card, letras caindo) e commit `"1º de abril: letras caem no topo da inicial"`.
