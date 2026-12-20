# Páscoa: Asa coelhinha, caça aos ovos e tema chocolate

## Por quê
Segundo tema sazonal novo (depois do Ano-Novo). A Páscoa vira um joguinho: quem
explora o site acha os ovos e ganha algo que os outros não têm, o tema chocolate.
Fora da Páscoa, um segredo para curiosos: a página `/easter-egg`, que dá o mesmo
prêmio a quem a descobrir.

## Decidido pelo usuário
- Na Páscoa, a arte da Asa vira a **Asa coelhinha** (imagem enviada pelo usuário).
- **Ovos escondidos** em esconderijos pré-definidos, sorteados **a cada visita**;
  achar todos libera um **tema marrom escuro com detalhes em verde e dourado**.
- O tema liberado fica **escolhível o ano inteiro** (naquele navegador).
- Data da Páscoa calculada automaticamente.
- **Fora da época da Páscoa**, a página `/easter-egg` (só acessível digitando o
  endereço, sem nenhum link no site) diz: "olá, hacker! Você provavelmente acessou
  essa página pois descobriu ela indexada no domínio não é mesmo? Nesse caso, aqui
  está sua recompensa que tanto deseja, clique nesse botão e desbloqueie ela". O
  botão libera o tema, e a página mostra no terminal o que a pessoa ganhou — como
  no fim da caça aos ovos.
- O usuário aprovou o desenho proposto (abaixo) com "prossiga com o plano".

## O que quem visita vê

### Época
Do **Domingo de Ramos até a segunda depois da Páscoa** (Páscoa − 7 a Páscoa + 1 dia;
em 2027: 21 a 29 de março). `?estacao=pascoa` força.

### Asa coelhinha
A arte da Asa troca pela coelhinha (versão clara para o tema claro, versão de traço
claro para o escuro, mesmo tratamento da arte atual: fundo transparente, olhos
vermelhos mantidos). Fragmentos no hover funcionam igual.

### Caça aos ovos
- **5 ovos** em pixel art (cores variadas, listras/bolinhas), sorteados entre **12
  esconderijos** espalhados pelas páginas. O sorteio é por visita (aba): navegar
  entre páginas mantém os mesmos lugares e o progresso; abrir o site de novo em
  outra visita sorteia de novo e zera.
- Esconderijos (cada um pequeno, parcialmente escondido, mas visível para quem
  procura): no topo da inicial (canto do título, atrás da foto da Asa), na faixa de
  cotações, num card da grade da inicial, no rodapé (canto direito), na linha do
  tempo, nos certificados, em "acompanhar", no "sobre", no fim de uma nota, numa
  página de assunto, numa página de tag. Lista final de seletores fica para quem
  constrói, garantindo os 12 em páginas que existem nos 7 idiomas.
- Clicar num ovo: ele estoura em confete de pixels e some; aparece por 3 s um
  contador discreto `ovos: 2/5` no canto inferior. O 5º ovo dispara o prêmio.
- Botão de enfeites (o mesmo do Natal/Ano-Novo, ícone de ovo) desliga a caça:
  ovos e coelhinha somem; o progresso é mantido.

### Prêmio (igual na caça e na página secreta)
Uma janelinha de terminal aparece com, digitado:
```
$ sudo unlock tema-chocolate
[ok] tema chocolate liberado
dica: o botão de tema agora tem uma terceira opção
```
O tema fica salvo para sempre naquele navegador. Quem já tinha liberado e acha os
5 ovos de novo vê a mesma janela (sem duplicar nada).

### Tema chocolate
Marrom escuro com dourado e verde. É uma variação do escuro: tudo que já se adapta
ao escuro (arte da Asa, neve, fogos) segue funcionando. Cores (contraste AA para
texto): fundo `#1c120b`, superfície `#26190f`, linhas `#3f2c1c`/`#5c4330`, texto
`#f2e6d2`, texto suave `#bba383`, destaque dourado `#e6b84a` (no lugar do âmbar),
verde `#86c97f` (alta, dicas, cursor do terminal?). Quem constrói ajusta tons
respeitando contraste.
- Com o tema liberado, o botão do sol/lua gira **claro → escuro → chocolate**,
  com ícone de tablete de chocolate quando o próximo é o chocolate.
- A transição circular de tema continua igual.

### Página secreta `/easter-egg`
- Rotas `/easter-egg/` e `/<idioma>/easter-egg/` (7 idiomas, texto traduzido; em
  pt exatamente a frase do usuário). Nenhum link para ela no site. Fica no sitemap
  (a piada é ser achada "indexada no domínio").
- Estilo do site (terminal). Botão "desbloquear". Clique → janela do prêmio (acima)
  dentro da página + link para a inicial.
- **Durante a Páscoa**, a página diz que o atalho está fechado: "agora é Páscoa —
  ache os 5 ovos escondidos pelo site", sem botão.
- Já liberado: mostra direto o terminal com o prêmio ("você já tem o tema
  chocolate").

## Acessibilidade e movimento
- Ovos são botões alcançáveis por teclado, com nome para leitor de tela ("ovo de
  páscoa escondido"); o contador e o prêmio são anunciados (aria-live).
- Movimento reduzido: sem confete e sem digitação animada; ovos e prêmio aparecem
  parados.
- Claro, escuro, chocolate e celular.

## Textos novos (7 idiomas)
Rótulo do botão de enfeites da Páscoa, nome do ovo, contador, linhas do prêmio,
textos da página secreta (título, mensagem, botão, "já liberado", "é Páscoa"),
nome do tema chocolate no botão de tema.

## Abordagens
- **Tema chocolate como paleta sobre o escuro (escolhida):** `data-theme="dark"` +
  `data-paleta="chocolate"` trocando só as variáveis de cor. Tudo que já trata o
  escuro continua certo; pouco código.
- Terceiro valor de `data-theme`: exigiria repetir para "chocolate" cada regra que
  hoje olha `data-theme='dark'` (artes, neve, fogos, código).
- Filtro CSS (sépia/matiz) no escuro: rápido, mas estraga a arte e as cores dos
  links, e não dá controle de contraste.
- Ovos: elementos injetados por um script único que conhece os esconderijos
  (escolhida) × ovos fixos no HTML de cada página (não sorteia por visita).

## Restrições
- Sem bibliotecas; CSS/JS puros. Não mudar o estilo existente.
- Época decidida no navegador, no script do `<head>`, como as outras.
- Escolha do tema e liberação no `localStorage`; sorteio e progresso da caça no
  `sessionStorage` (visita).

## Fica para quem constrói
Desenho dos ovos e do ícone de tablete; seletores exatos dos 12 esconderijos; tons
finos do chocolate; arte da coelhinha em fundo transparente nas duas versões.

## Decisões minhas (o usuário pode corrigir)
- Artes originais enviadas pelo usuário guardadas em `docs/arte/`
  (`asa-coelhinha-original.webp`, `asa-caveira-original.webp`); as versões do site
  saem delas para `public/img/` (`asa-coelhinha.webp`, `asa-coelhinha-escuro.webp`).
- `/easter-egg` na Páscoa para quem **já liberou**: vale "já liberado" (mostra o
  prêmio), não "atalho fechado".
- Botão de tema: o ciclo começa no tema que está na tela (mesmo seguindo o sistema);
  depois do chocolate vem o claro. **Liberar não troca o tema sozinho**: a pessoa
  escolhe pelo botão. Salvo na chave existente `tema` como `'chocolate'`; o script do
  `<head>` só aplica a paleta se a liberação (`tema-chocolate=1`) existir.
- Esconderijos em notas, assuntos e tags valem **por tipo de página** ("o fim de
  qualquer nota", "qualquer página de assunto", "qualquer página de tag"): o ovo
  sorteado para esse tipo aparece em qualquer página daquele tipo.
- Páscoa ocidental (calendário gregoriano), calculada dentro de `estacaoDe`
  (precisa continuar autossuficiente por causa do `toString()`).

## Fora do escopo
1º de abril e Halloween (próximos temas). Se a janela da Páscoa um dia incluir 1º
de abril (ex.: 2029), a regra de prioridade é decidida no tema de 1º de abril.
