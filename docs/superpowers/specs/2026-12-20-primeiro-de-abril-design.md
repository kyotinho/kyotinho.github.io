# 1º de abril: o site burro de propósito

## Por quê
Terceiro tema sazonal novo. Quem entra no dia 1º de abril leva um susto: o site
parece ter sido feito às pressas, com erros de escrita e um design meio burro.
A pessoa ri, percebe que é pegadinha e continua usando o site normalmente. Nada
pode impedir a leitura.

## Decidido pelo usuário
- O site fica engraçado de propósito: **vários erros gramaticais**, **design de
  usuário burro mas não impossível de usar**, e outras piadas.
- Nos **7 idiomas** (pt, en, es, fr, de, it, zh), cada um com os seus erros.
- Segue o padrão das outras estações (Natal, Ano-Novo, Páscoa).
- **Sem** o aviso falso de "carregando 99%" (pedido explícito).
- Aprovou, no resto, o desenho proposto (abaixo); não mandou arte nova, então a
  piada usa a arte atual da Asa.
- Depois da prévia pediu **ainda mais graça**: o "Por William..." mais engraçado;
  o card "notas/destaque" vira **"Nota"**; a linha "$ ls -l ~/notas" vira
  **"opsec god, nota: (o número de notas)"**; o "sobre.txt" e o texto dele viram
  algo engraçado; e **as letras caem quando o mouse passa por cima**, só no
  **topo da inicial**.

## O que quem visita vê

### Época
Só no dia **1º de abril**. `?estacao=abril` força.
Quando o 1º de abril cai dentro da janela da Páscoa (ex.: 2029, quando é o próprio
domingo de Páscoa), **o 1º de abril vence naquele dia**; a Páscoa fica com o resto
da janela. Isso vai em `estacaoDe`, com teste.

### Erros de escrita (só nos textos do site)
Trocados no navegador, no dia, pela versão "errada" no idioma da página:
- **Título do topo e nome no cabeçalho:** "Blog do Kioto" / `~/kyotinhu`.
- **Menu:** "timilaine", "sertificados", "acompanha".
- **Linha do terminal no topo:** `sduo@kyotinho` e as frases que digitam escritas
  errado ("testanu estrategias", etc.).
- **Rodapé:** os links "acompanha", "rsss", "reidmi".
- **Legenda da foto:** `cat ~/asa-mitka.pgn`.
- **"Por William..." (linha fina do topo):** "Por Wiliam, estudanti de Ecomonia e
  Siência da Computassão (trancou 3 vezes). Estudos e anotassões de quant (perdi
  dinheiro), finansas (perdi mais) e matemátca (errei a conta), e um pouco dos meus
  robis (dormir)." Os links continuam nos mesmos lugares e funcionando.
- **Card de destaque:** o título "notas/destaque" vira "Nota". No card vazio, a
  linha "$ ls -l ~/notas" vira `$ opsec god, nota: N` (N = número de notas
  publicadas) e o comentário vira `# não publico nada pra ninguém copiar minhas
  estratégia`. Com notas publicadas, só o título vira "Nota" (a nota em destaque
  aparece normal).
- **Card "sobre.txt":** vira `sobre_final_v2_AGORAVAI.txt`; rótulos "o que eu
  finjo que faço", "interessis", "projetos (abandonados)"; textos: "Abro o gráfico,
  desenho uma linha e chamo de estratégia quantitativa. Cuido de uma comunidade
  quant onde todo mundo já quebrou a conta pelo menos uma vez." / "Comprar no
  topo, vender no fundo e backtest de 300% ao ano que nunca funcionou ao vivo." /
  "Uma biblioteca com 3 livros, um notebook que só roda na minha máquina e um livro
  parado no capítulo 1 desde 2023."; o link "Ler mais" vira "Ler menos".
Nos outros idiomas, piadas equivalentes, não tradução literal (o trocadilho
"nota: 0" é do português; em inglês algo como "opsec god, notes: 0").
Cada idioma tem os erros típicos dele (inglês: "Kyotos Blgo", "tiemline",
"certifcates"...; alemão: substantivos em minúscula e letras trocadas; chinês:
caracteres parecidos trocados; etc.). Quem constrói escreve as versões erradas,
mantendo cada palavra reconhecível.
**O conteúdo das notas, do "sobre", dos certificados e da timeline não muda.**

### Design burro, mas usável
- **Menu embaralhado:** a ordem dos links do menu muda a cada página carregada.
- **Botão de tema foge uma vez:** no primeiro passar do mouse ele pula para o lado;
  depois fica quieto e funciona. Pelo teclado ele nunca foge.
- **Título em fonte de quadrinhos:** a manchete do topo usa Comic Sans; como
  Android e Linux não têm Comic Sans, o site leva junto a **Comic Neue** (fonte
  livre parecida), carregada só no 1º de abril.
- **Letras caem ao passar o mouse (só no topo da inicial):** no título, no "Por
  Wiliam..." e nos textos dos cards da inicial, a letra sob o mouse se solta e cai
  girando, como na prévia; depois de uns 3 segundos volta ao lugar. Links
  continuam clicáveis. Sem mouse (celular) ou com movimento reduzido, nada cai.
  O leitor de tela continua lendo as palavras inteiras.
- **Asa de cabeça para baixo:** a foto aparece virada; passar o mouse (ou focar)
  endireita. As partículas continuam funcionando com a foto virada.

### Fim da pegadinha
- O botão de enfeites (o mesmo dos outros temas) ganha um ícone de **nariz de
  palhaço** e desliga tudo (textos voltam ao normal, menu na ordem, fonte e foto
  normais, botão de tema quieto).
- Ao desligar pela primeira vez, a linha do terminal do topo digita
  `echo "1º de abril!"` (traduzido) uma vez.

## Acessibilidade e movimento
- Leitor de tela lê o que está na tela (o texto trocado é o texto real do elemento).
- Teclado: nada foge do foco; ordem de tabulação continua lógica mesmo com o menu
  embaralhado (a ordem visual e a do DOM são a mesma).
- Movimento reduzido: o botão de tema não foge e a foto não gira com animação
  (aparece virada e endireita direto).
- Claro, escuro, chocolate e celular (no celular, sem mouse, o botão não foge e a
  foto endireita no toque).

## Textos novos (7 idiomas)
Versões erradas de: título do topo, nome do cabeçalho, 3 itens do menu, usuário do
terminal, frases do topo, 3 links do rodapé, legenda da foto, linha fina do topo,
título e linhas do card de destaque, título/rótulos/textos/link do card sobre. Corretos: rótulo do
botão de enfeites de 1º de abril e o `echo` final.

## Abordagens
- **Versão errada já na página, trocada por script (escolhida):** cada texto que
  vira piada leva a versão errada num atributo, gerado no build a partir dos
  arquivos de textos; no dia, um script troca e o botão destroca. Leitor de tela
  lê o que aparece; traduções testadas como as outras.
- Só CSS por cima do texto: simples, mas o leitor de tela leria o texto certo e
  a seleção de texto não bateria com o que aparece.
- Uma segunda cópia do site para o dia: dobra as 148 páginas para um dia por ano.

## Restrições
- Sem bibliotecas; CSS/JS puros. Não mudar o estilo existente fora do dia.
- Época no navegador, pelo script do `<head>`, como as outras. Escolha do botão
  em `enfeites-abril`.

## Fica para quem constrói
Os textos errados de cada idioma; o desenho do ícone de nariz; a distância e a
direção do pulo do botão de tema; a regra de embaralhar (sem repetir a ordem
certa).

## Decisões minhas (o usuário pode corrigir)
- Sem arte nova: a piada usa a arte atual da Asa, de cabeça para baixo.
- Comic Neue embutida (proposta na prévia, sem objeção), carregada só no dia.
- "Topo da inicial" para as letras caindo = título, linha fina e cards da inicial.
- O menu embaralhado muda a ordem real dos links (não só a visual) e mantém o
  link da página atual marcado.
- O `echo` final usa a mesma digitação da linha do topo; com movimento reduzido,
  a linha aparece pronta, sem digitar.
- Os textos errados vão nos mesmos arquivos de textos, num bloco `abril`, com
  teste de que existem nos 7 idiomas e diferem dos corretos.

## Fora do escopo
Halloween (próximo tema). Mudar o conteúdo das notas.
