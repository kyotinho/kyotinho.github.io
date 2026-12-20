# Fase 4 – Acabamento (design curto)

**Por quê:** dar polimento sem mudar o estilo nem cansar a leitura.

**Objetivo:** entrada ao rolar em mais páginas, sublinhado animado nos links de texto, grain sutil, barra de progresso nas notas.

**Não-objetivos:** animar parágrafos das notas; mudar menu, ícones e botões; texto novo.

**Restrições:** CSS/JS puro; `prefers-reduced-motion`; contraste mantido; claro/escuro; mobile.

## Abordagens
- **Grain no fundo do `<html>` (escolhida):** o ruído vira `background-image` do `<html>` (o `<body>` fica transparente), então fica por baixo de todo o conteúdo: não reduz o contraste do texto e não cria camada extra.
- **Grain como camada fixa por cima:** mais simples de pôr, mas tinge o texto e custa composição a cada rolagem. Descartada.

## Desenho
- Entrada ao rolar: o mecanismo `data-revelar` já existe (home, timeline, certificados, sobre). Estender à página "acompanhar" (bloco do feed, redes, últimas notas).
- Sublinhado: links da prosa (`.prosa a`, exceto chamadas de nota de rodapé) e do subtítulo do hero. O sublinhado fino fica; no hover, uma linha âmbar corre da esquerda para a direita (~0,25 s). Reduced-motion: preenche sem varredura.
- Grain: ruído SVG (feTurbulence) em mosaico, claro no escuro e escuro no claro, opacidade baixa; texto continua com o mesmo contraste.
- Barra de progresso: só nas notas; 2 px, âmbar, fixa no topo; enche conforme o corpo da nota passa; `aria-hidden`; sem transição.

## Fica a cargo de quem implementa
Opacidade exata do grain, posição vertical da linha do hover.
