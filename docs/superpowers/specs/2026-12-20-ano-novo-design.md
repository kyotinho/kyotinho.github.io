# Ano-Novo: fogos de artifício (1 a 6 de janeiro)

## Por quê
Primeiro de quatro temas sazonais novos (Ano-Novo, Páscoa, 1º de abril, Halloween),
feitos um de cada vez, na ordem do calendário. O site passa a ter uma surpresa em
cada data, no mesmo espírito do Natal.

## Decidido pelo usuário
- Natal vai de **1 a 31 de dezembro**; Ano-Novo de **1 a 6 de janeiro**, substituindo
  o Natal (não somam).
- Fogos de artifício como tema.
- Datas móveis (Páscoa) calculadas automaticamente; 1º de abril em 7 idiomas
  (registrado para os próximos temas).

## O que quem visita vê (Ano-Novo)
- **Fogos** em pixel art no céu do topo da página (área do título): um foguete sobe
  com rastro e explode em faíscas quadradas que caem e somem. Um a cada 1,5–4 s, em
  pontos aleatórios, com as cores das lâmpadas do Natal.
- **Clique** em espaço vazio do topo solta um foguete exatamente ali.
- **Terminal do topo:** a primeira frase digitada passa a ser `echo "feliz 2027"`
  (o ano vem da data de quem visita), depois seguem as frases normais.
- **Rodapé:** no lugar da árvore, duas taças de champanhe em pixel art brindando,
  com o mesmo `echo "feliz 2027"` ao lado (como o `echo "feliz natal"`).
- **Botão** ao lado do sol/lua: o do floco vira o interruptor dos enfeites da época.
  No Ano-Novo o ícone é uma faísca de fogos e o rótulo "enfeites de ano novo".
  Desligado, somem fogos, taças e a frase extra.
- Movimento reduzido: sem fogos; ficam as taças e o `echo`.
- Claro e escuro: faíscas com contorno fino no tema claro (como a neve), para não
  sumirem no fundo.

## Textos novos (7 idiomas)
"feliz {ano}" e "enfeites de ano novo": pt feliz / enfeites de ano novo;
en happy / new year decorations; es feliz / adornos de año nuevo; fr bonne année /
décorations du nouvel an; de frohes / Neujahrsschmuck; it buon / decorazioni di
capodanno; zh 新年快乐 / 新年装饰 (zh fica "2027新年快乐").

## Abordagens
- **Canvas com partículas quadradas (escolhida):** igual à neve, leve, sem
  bibliotecas, combina com a pixel art e deixa o clique soltar foguete onde for.
- SVG/CSS animado: fácil para poucos fogos fixos, mas não segue o clique nem varia
  posição sem muito código.
- Biblioteca de fogos: proibida pela regra de não usar bibliotecas pesadas.

## Calls do construtor (minhas)
- `estacaoDe` passa a devolver `'anonovo'` (1–6/jan) e `?estacao=anonovo` força.
- A escolha do botão é salva por época (`enfeites-natal`, `enfeites-anonovo`), para
  quem desligou o Natal ver os fogos em janeiro. O `natal` salvo hoje vira
  `enfeites-natal`.
- A montagem "uma vez por visita" vale para todas as épocas.
- O canvas dos fogos fica no topo da página e rola com ela (os fogos ficam no céu do
  título, não grudados na tela). Pausa com a aba escondida.
- No máximo ~6 explosões ao mesmo tempo, para não pesar em aparelho fraco.

## Fora do escopo
Fantasia na Asa no Ano-Novo (não foi pedida); contagem regressiva em 31/12 (cai no
Natal).
