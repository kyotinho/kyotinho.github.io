# Notas ligadas entre si (Diátaxis)

Data: 28/12/2026. Aprovado na conversa.

## Por quê

O blog vai ensinar assuntos, e não só publicar textos soltos. Quem lê precisa saber
o que ler antes e para onde ir depois.

## O que muda

1. **Tipo da nota** (`tipo`, opcional): `entender`, `aprender`, `fazer` ou `consultar`.
   São as quatro necessidades do [Diátaxis](https://diataxis.fr/). Serve para quem escreve e não aparece no site
   (mudança de 29/12/2026: o rótulo junto da data foi retirado a pedido do dono).
2. **Ligações** (`antes` e `depois`, opcionais): listas com o nome do arquivo de outras notas.
   "Citada em" sai sozinho dos links que as outras notas fazem.
3. **Link quebrado não publica**: a compilação para se uma nota aponta para outra que
   não existe ou que ainda é rascunho.
4. **Primeira nota**: "Por que uma empresa vende ações?", como rascunho.
5. **Peças para o texto**: `Fluxo` (de → para), pergunta com resposta escondida e um
   controle de preço para ver a diluição.

## O que fica de fora

- Seções ou páginas vazias dos quatro tipos. O Diátaxis pede para não criar.
- Mudança nas listas, na página inicial ou no RSS.
- Publicar. A nota fica com `draft: true` até o dono decidir.

## Caminhos considerados

- **Quatro seções no menu:** fácil de ver, mas quase tudo ficaria vazio por meses.
- **Só links à mão no texto:** nada a construir, mas ninguém avisa quando um link quebra.
- **Campos no cabeçalho da nota (escolhido):** cresce uma nota por vez e o site confere sozinho.

## Onde fica

| O quê | Arquivo |
| --- | --- |
| Regras das ligações, sem Astro, com teste | `src/lib/ligacoes.ts` |
| Conta da diluição, com teste | `src/lib/diluicao.ts` |
| Campos da nota | `src/content.config.ts`, tipos em `src/config.ts` |
| Página da nota | `src/layouts/Post.astro` |
| Peças | `src/components/mdx/Fluxo.astro`, `src/components/notas/Diluicao.astro` |
