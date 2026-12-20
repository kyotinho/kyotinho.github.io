# Foto com partículas, "tocando agora" e troca de tema em círculo (design curto)

Pedido do William, a partir das prévias aprovadas na conversa.

## O que entra
1. **Troca de tema em círculo.** Ao clicar no sol/lua, o tema novo se espalha em círculo a partir do botão (~0,55 s),
   com a View Transitions API. Sem suporte ou com menos movimento: troca direto, como hoje.
2. **Foto à direita do título** (≥ 56rem), num quadro com a legenda `$ cat ~/asa-mitaka.png` (arte com fundo transparente; partículas só com o cursor sobre o traço). No celular, pequena, ao lado do widget.
   Por enquanto um **placeholder** original (busto estilizado com fundo transparente); a foto real entra depois, recortada.
3. **Partículas no hover.** A foto vira uma grade de partículas (canvas 2D). Perto do cursor elas se soltam e fogem, ganhando
   a cor âmbar do tema; ao tirar o mouse, voltam por mola e a foto se refaz. Parada, mostra a imagem nítida.
   Só com mouse; toque, sem JS ou com menos movimento: foto parada.
4. **Widget de música** embaixo da foto: capa, música e artista do Last.fm (usuário `BUZUCA1337`), "tocando agora" ou
   "ouvido por último", barrinhas âmbar quando tocando. Atualiza a cada 60 s com a aba visível.
   Sem chave da API (ainda não fornecida) ou se a API falhar: cartão "o que ando ouvindo" com link para o Spotify (`buzucaxd`).

## Abordagens consideradas
- Revelação líquida (WebGL): trocada pelas partículas a pedido.
- Spotify direto: exige segredo no servidor; site estático não guarda segredo. Last.fm (chave pública de leitura) resolve.
- Partículas em WebGL vs canvas 2D: 2D basta para ~5 mil partículas e é mais simples; escolhido.

## Regras
CSS/JS puro, sem biblioteca; `prefers-reduced-motion` respeitado; claro/escuro e celular; foco e nomes acessíveis
(o canvas é decorativo, o `<img>` mantém o alt); textos novos nos 7 idiomas; dados do Last.fm entram só como texto.
