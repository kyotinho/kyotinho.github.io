# Decorações sazonais: Natal

## Intenção
O blog se decora sozinho na época do Natal e volta ao normal depois. Começamos pelo
Natal; outras datas entram depois no mesmo calendário, sempre com prévia antes.
Regras de sempre: CSS/JS puro, respeitar `prefers-reduced-motion`, acessível (foco,
aria-label, contraste), claro/escuro, celular, textos novos nos 7 idiomas.

## O que aparece (aprovado na prévia)
1. **Luzes coloridas** penduradas logo abaixo da linha do cabeçalho: fio em curvas
   rasas, lâmpadas estilo antigo (soquete, vidro com reflexo, brilho em volta),
   inclinadas conforme o fio. Piscam devagar e fora de sincronia; paradas com
   movimento reduzido. Decorativas (`aria-hidden`), sem bloquear cliques.
2. **Árvore em pixel art** no rodapé, à esquerda, apoiada na linha; presentes embaixo;
   ao lado, "feliz natal ✦" no idioma da página. Enfeites piscam.
3. **Botão de floco de neve** ao lado do sol/lua, mesmo estilo, `aria-pressed` e
   `aria-label` traduzido. Liga/desliga a neve; a escolha fica em `localStorage`.
4. **Neve** em canvas fixo por cima da página, sem bloquear cliques; pausa com a aba
   escondida. Com movimento reduzido, o botão não anima nada (neve desativada).
5. **Papai Noel em pixel art** (2 quadros de passo, saco nas costas): ao ligar a neve,
   entra pela esquerda no rodapé do hero, anda até a altura da linha marcada e afunda
   na faixa do BCB como numa chaminé. Uma passagem por clique. Sem a faixa (build sem
   dados), afunda na borda de baixo do hero. Só em telas ≥ 56rem.
6. **Chapéu de Natal** (imagem enviada pelo usuário) sobre a cabeça da Asa Mitaka,
   inclinado, saindo um pouco do quadro; parado, sem participar das partículas.

## Como liga
- `src/lib/estacoes.ts`: função pura `estacaoDe(data)` → `'natal' | null`.
  Natal = 1º/dez a 6/jan (Dia de Reis), pela data **do visitante** (no navegador),
  já que o site é estático. Testada com datas de borda.
- Script pequeno e cedo no `<head>` põe `html[data-estacao="natal"]`; todo o CSS das
  decorações depende desse atributo, então fora da época nada aparece.
- `?estacao=natal` na URL força o tema (para ver e testar fora da época);
  `?estacao=nenhuma` desliga.

## Abordagens consideradas
- **Escolhida: componentes Astro com CSS/JS puro + SVG/canvas**, ligados por
  `data-estacao`. Segue o que o site já faz (tema, partículas), sem dependências.
- Decidir a época no build (GitHub Actions): descartado, exigiria rebuild agendado e
  erraria o fuso do visitante.
- Bibliotecas de neve/confete: descartado pela regra de não usar bibliotecas pesadas.

## Fica para quem constrói
Desenho final dos sprites (Papai Noel, presentes) com mais capricho que na prévia;
densidade e velocidade da neve; tons exatos das lâmpadas no tema claro.

## Adendo: chapéu que derrete (pedido de 20/12)
Na primeira vez que o mouse passa sobre o traço da Asa, o chapéu derrete em tinta
vermelha que escorre do topo; por onde a tinta passa, o traço fica com a cor do
gorro (vermelho; olhos mantêm a cor). Dura ~1,6 s. **Fica assim até recarregar**
(decisão do usuário); o chapéu não volta. Depois disso as partículas funcionam
normalmente sobre a versão vermelha. Só com mouse e sem movimento reduzido (mesma
regra das partículas). Versões vermelhas da arte são imagens estáticas
(`asa-mitaka-vermelha.webp`, `asa-mitaka-escuro-vermelha.webp`); a animação é canvas.
