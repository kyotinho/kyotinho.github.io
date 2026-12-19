# Fase 1 – Imagem no hero (design curto)

**Por quê:** dar personalidade ao hero sem mudar o estilo atual (terminal escuro, título serifado, cursor âmbar). Primeira de 5 fases; cada fase espera OK do William.

**Objetivo:** ilustração em mangá (Asa Mitaka) na área vazia à direita do título da página inicial.

**Não-objetivos:** mudar cores, fontes, cabeçalho ou outras páginas.

**Restrições:** CSS/JS puro, sem bibliotecas; `prefers-reduced-motion`; acessibilidade; claro/escuro; mobile; texto novo nos 7 idiomas.

## Abordagens
- **A (escolhida):** tratar a imagem uma vez (tons de cinza + brancos limpos, para o blend não deixar névoa) e salvar `public/img/asa.webp` (872 px) e `asa-440.webp`; `<img>` com `srcset`, `width`/`height`, alt. Simples, sem passo de build, no caminho pedido.
- **B:** `astro:assets` (`<Image>`) com sharp gerando WebP. Gera srcset sozinho, mas não limpa os brancos do JPG e muda o caminho para `src/assets`.

## Desenho
- Desktop (≥ 56rem): hero em duas colunas; imagem à direita, ~22–26rem.
- `mask-image` radial para bordas suaves.
- Escuro: `filter: invert(1)` + `mix-blend-mode: screen`. Claro: `mix-blend-mode: multiply`.
- Parallax: até ~8 px seguindo o mouse sobre o hero, via `requestAnimationFrame`, só `pointer: fine`.
- Glitch no hover: ~400 ms, fatias com `clip-path` + cópia levemente âmbar, CSS.
- Celular: abaixo do subtítulo, até ~15rem, opacidade reduzida, sem parallax/glitch.
- Reduced-motion: imagem estática.
- Alt traduzido nos 7 idiomas (`hero.imagemAlt`). pt: "Desenho em estilo mangá de Asa Mitaka, de cabelo preto longo e franja, mastigando com um pedaço de comida na mão."
- Teste novo: as 7 traduções têm exatamente as mesmas chaves.

## Fica a cargo de quem implementa
Valores exatos de máscara, opacidade e tempos; forma do glitch.
