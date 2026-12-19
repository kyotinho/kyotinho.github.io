# Fase 3 – Modo Natal (design curto)

**Por quê:** clima de fim de ano discreto, no estilo terminal do site.

**Objetivo:** neve leve em canvas, fio de luzes piscando no topo, contagem regressiva no hero; liga sozinho de 1/dez a 6/jan e tem botão para ligar/desligar.

**Não-objetivos:** contagem para o Ano Novo; modo Natal fora da temporada.

**Restrições:** CSS/JS puro; `prefers-reduced-motion`; acessibilidade; claro/escuro; mobile; textos novos nos 7 idiomas.

## Abordagens
- **A (escolhida):** decisão de ligar no navegador (site estático), com um trecho inline no `<head>` que marca `html.temporada` e `html.natal` antes da primeira pintura (sem salto de layout); regras de data em `src/lib/natal.ts`, testadas com `node --test`.
- **B:** decidir no build. Descartada: o site só recompila em push e à noite nos dias úteis, e o fuso de quem visita importa.

## Desenho
- Temporada: 1/dez 00:00 a 6/jan 23:59, hora local. Fora dela: nada aparece, nem o botão.
- Botão ❄ ao lado da lâmpada, `aria-pressed`, nome "Modo Natal" (7 idiomas). Escolha salva como `natal = "<ano da temporada>:on|off"`; vale só para aquela temporada.
- Neve: canvas fixo sem cliques; ~40 flocos (≤ 640 px: ~20), pequenos e lentos; cor do `--texto-suave` (aparece no claro e no escuro); para com a aba oculta e quando o modo desliga.
- Luzes: fio na borda de cima do cabeçalho com luzinhas âmbar/verde/vermelho/azul (tokens do site), piscando devagar e alternadas.
- Contagem: só na página inicial, linha de terminal abaixo do prompt: `$ natal --contagem` → `5d 14:22:07 até o Natal` (hora local). De 25/dez a 6/jan: "feliz natal!".
- Reduced-motion: sem neve, luzes acesas paradas; contagem continua.

## Fica a cargo de quem implementa
Tamanhos, cores exatas dentro dos tokens, desenho do fio.
