# Fase 5 — Personalidade (design)

Quatro detalhes discretos, sem biblioteca, todos desligados ou estáticos com `prefers-reduced-motion: reduce`.

## 1. Transição entre páginas
- CSS puro: `@view-transition { navigation: auto }` dentro de `@media (prefers-reduced-motion: no-preference)`.
- Só o grupo `root`, crossfade de 0,2 s (`::view-transition-old/new(root)`). Nada nomeado: a lanterna e a neve
  são `fixed` dentro do cabeçalho e dariam saltos se o cabeçalho virasse grupo próprio.
- Navegador sem suporte: navega como hoje.

## 2. `>` âmbar no hover das listas
- Mesmo sinal do item ativo do menu. Aparece em `:hover` e `:focus-visible`, posicionado fora do fluxo
  (absoluto, à esquerda do link), então o texto não anda.
- Onde: títulos da timeline/assuntos (`ListaNotas .titulo`) e notas recentes do bento (`.lista-recentes a`).
- Na árvore de assuntos do bento o ramo vira seta: `├─` → `├>` / `└─` → `└>`, em âmbar (mesma largura, mono).
- Entrada: opacidade + 0,3em de deslize, 0,15 s; sem movimento só aparece.

## 3. Números da faixa contando
- Cada `.valor` da faixa BCB recebe `data-alvo`, `data-casas`, `data-sufixo`; a faixa recebe `data-locale`.
- Quando a faixa entra na tela (IntersectionObserver, uma vez), os valores sobem de 0 ao alvo em 0,7 s
  (ease-out), formatados com `toLocaleString` do idioma, igual ao build. As duas cópias do letreiro animam juntas.
- Largura travada no valor final (`min-width` + alinhado à direita) para o letreiro não tremer.
- Sem JS ou sem movimento: o valor do build, parado. Modo "blog" (manchetes) não muda.

## 4. Recado no console
- `console.log` estilizado: caixa ASCII `$ cd ~/kyotinho`, uma saudação e o link do código
  (github.com/kyotinho/kyotinho.github.io, repositório público).
- Textos novos `console.ola` e `console.codigo` nos 7 idiomas, passados por `define:vars` num script inline do Base.
- Uma mensagem por página carregada.

## Verificação
Playwright: `pagereveal.viewTransition` presente ao clicar num link e ausente com movimento reduzido; `>` visível
no hover/foco e o título sem deslocar; valores começam menores e terminam iguais ao build (pt, de, zh), sem mudar
a largura do item; recado no console em pt/en/zh. `npm test` cobre as chaves novas nos 7 idiomas.
