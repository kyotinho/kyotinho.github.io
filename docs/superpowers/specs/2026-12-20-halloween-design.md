# Halloween: casa assombrada

## Por quê
Quinto tema sazonal do blog (depois de Natal, Ano-Novo, Páscoa e 1º de abril). Em
outubro o site vira uma casa assombrada: névoa no lugar da neve, fantasmas em pixel art
no lugar do Papai Noel, túmulos e abóboras no lugar da árvore e, na foto, uma lanterna
que mostra a caveira escondida atrás da Asa. É diversão para quem visita, no mesmo
padrão e com o mesmo cuidado dos outros temas.

## Época
**Outubro inteiro** (1 a 31). `?estacao=halloween` força. Segue o padrão: decidida no
navegador pelo script do `<head>` (`estacaoDe`, autossuficiente por causa do
`toString()`), `html[data-estacao='halloween']`.

## O que aparece

### Névoa (no lugar da neve)
- Faixas de névoa clara, lentas, passando por trás do conteúdo em todas as páginas,
  mais densas perto do pé da tela (névoa de cemitério). Nunca atrapalham a leitura: o
  texto continua com o contraste de sempre.
- Feita só com CSS (camadas de gradientes suaves que deslizam), não canvas: leve para
  um mês inteiro, inclusive no celular.
- Tema claro: cinza suave. Escuro: branco esverdeado bem fraco. Chocolate: segue o escuro.
- Movimento reduzido: a névoa aparece parada.

### Fantasmas (no lugar do Papai Noel)
- Dois ou três fantasmas em pixel art, no mesmo traço e escala do Papai Noel, passam
  pelo pé do topo da inicial, flutuando de leve (sobe e desce), e somem atravessando a
  faixa de baixo (a faixa dos indicadores, ou a borda do topo quando não há faixa), como
  o Papai Noel afunda.
- **Quando passam** (decisão do usuário): **sozinhos, na primeira vez que a inicial
  abre na visita** (sessionStorage; recarregar ou voltar à inicial na mesma visita não
  repete), e **de novo sempre que o botão religa os enfeites**. Diferente do Papai Noel,
  que só passa no clique. Com os enfeites desligados, não passam.
- Só em tela grande (mesma regra do Papai Noel). Movimento reduzido: não passam.

### Teia no cabeçalho (no lugar das luzinhas)
- Uma teia de aranha em pixel art no canto do cabeçalho, com uma aranhinha pendurada
  por um fio. Decorativa (`aria-hidden`). Com movimento, a aranha balança de leve;
  movimento reduzido, parada. *(Proposta minha; o usuário pode tirar.)*

### Rodapé (no lugar da árvore)
- Cena em pixel art apoiada na linha do rodapé: túmulos (um com "RIP" ou "404") e
  abóboras com rosto aceso (brilho laranja por dentro) e "feliz halloween" no idioma da
  página, como o "feliz natal" da árvore. Mesmo lugar e mesma regra de tamanho da árvore.

### Foto: lanterna que mostra a caveira
- Com o mouse sobre a foto, um círculo de luz segue o cursor e, dentro dele, aparece a
  **caveira** no lugar da Asa (a caveira fica por baixo, alinhada com a Asa). Fora do
  círculo, a Asa normal.
- As partículas da foto ficam **desligadas** no Halloween com os enfeites ligados (a
  lanterna substitui); desligou os enfeites, as partículas voltam.
- Borda do círculo suave (degradê), tamanho em torno de 1/3 da foto.
- Celular (sem mouse): encostar e arrastar o dedo na foto move a lanterna; soltar, ela
  some. A página não rola enquanto o dedo arrasta sobre a foto.
- Movimento reduzido: a lanterna continua (segue o cursor, não é animação), sem
  transição de entrada.
- A legenda da foto continua a de sempre: a caveira é surpresa. *(Decisão minha.)*
- Arte: `docs/arte/asa-caveira-original.webp` (fundo cinza-claro com moldura) vira
  `public/img/asa-caveira.webp` e `public/img/asa-caveira-escuro.webp`, com fundo
  transparente e o mesmo enquadramento da Asa, como foi feito com a coelhinha.
  Carregadas só no Halloween.

### Botão de enfeites
- O mesmo botão dos outros temas, com ícone de **abóbora** e rótulo "enfeites de
  halloween" (7 idiomas). Desliga tudo (névoa, fantasmas, teia, rodapé, lanterna, e as
  partículas voltam). Escolha salva em `enfeites-halloween`.

## Textos novos (7 idiomas)
"feliz halloween" do rodapé e o rótulo do botão de enfeites. Testados em
`tests/textos.test.ts`, diferentes do pt nos outros idiomas.

## Acessibilidade e movimento
- Tudo decorativo é `aria-hidden`; nada novo recebe foco; ordem de Tab igual.
- Movimento reduzido: névoa parada, fantasmas não passam, aranha parada; lanterna ok.
- Claro, escuro, chocolate e celular; sem rolagem horizontal.
- Contraste do texto não muda (a névoa fica atrás do conteúdo).

## Restrições
- Sem bibliotecas; CSS/JS puros. Não mudar o estilo existente, só incrementar.
- Fora de outubro, nada muda no visual e as artes da caveira não são baixadas.
- Os outros temas continuam funcionando (verificações de natal, ano-novo, páscoa e
  abril passam).
- Antes de dizer que terminou: `npm test`, `npm run build` e verificação no navegador.
- Nada vai para `main` sem o "Publicar no site" do usuário.

## Abordagens consideradas
**Caveira na foto**
1. Os pontos das partículas fogem e a caveira aparece no buraco: mais surpreendente,
   reaproveita as partículas, mas mais complexo.
2. **Lanterna** (escolhida pelo usuário): círculo no cursor mostra a caveira; simples e
   claro; partículas desligadas no Halloween.
3. Troca no hover com fade: mais simples, menos surpresa.

**Névoa**
- **CSS** (escolhida): camadas de gradiente deslizando; leve, fácil de parar.
- Canvas como a neve: mais viva, mas gasta mais bateria por um mês inteiro.

## Fica para quem constrói
Desenho dos fantasmas, túmulos, abóboras, teia e aranha (no traço da árvore e do Papai
Noel); tons exatos da névoa; tamanho exato do círculo; o ícone de abóbora; tratamento da
arte da caveira para fundo transparente nas duas versões.
