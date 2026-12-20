# Fase 2 – Lâmpada de tema e lanterna (design curto)

**Por quê:** trocar o botão de texto "claro/escuro" por um controle com personalidade, sem mudar o estilo do site.

**Objetivo:** lâmpada pendurada por um cordão no canto superior direito que alterna o tema; no escuro, um brilho âmbar fraco segue o cursor.

**Não-objetivos:** mudar a lógica de tema (script no `<head>`, chave `tema` no localStorage, `__aplicarTema`, evento `tema-mudou`); transição de cores da página.

**Restrições:** CSS/JS puro; `prefers-reduced-motion`; foco visível, nome acessível, alvo ≥ 44 px no celular; claro/escuro; mobile; sem texto novo sem tradução.

## Abordagens
- **A (escolhida):** a lâmpada substitui o botão (decisão do William). `<button>` real com SVG; o cordão sobe para fora da tela (o topo é cortado pela borda), então não é preciso calcular a distância até o topo.
- **B:** manter o botão de texto e pôr a lâmpada como enfeite extra. Descartada pelo William: controle repetido.

## Desenho
- No lugar do botão, ao lado do seletor de idioma. Computador (> 64rem): lâmpada ~35 px abaixo da linha do cabeçalho. Celular/tablet (≤ 64rem, cabeçalho em 3 linhas): cordão curto, lâmpada inteira na primeira linha, sem invadir menu/redes.
- Clique: pêndulo amortecido (~0,8 s) e tema alterna pelo mesmo código de hoje. Acesa (filamento âmbar com brilho) = claro; apagada (contorno) = escuro; estado lido de `html[data-theme]`.
- Nome acessível: textos existentes "Tema: claro"/"Tema: escuro" (tema de destino), 7 idiomas. Foco visível âmbar.
- Lanterna: só no escuro, `pointer: fine`, sem reduced-motion; círculo com radial-gradient âmbar ~6–7%, camada fixa sem cliques, movida por `transform`; some quando o mouse sai da janela.
- Reduced-motion: sem balanço, sem lanterna.

## Fica a cargo de quem implementa
Forma exata do SVG, tempos e curva do balanço, tamanho do brilho.
