# kyotinho.github.io

Blog do William: notas sobre quant, finanças, economia, computação e o resto.
Feito com [Astro](https://astro.build) e publicado no GitHub Pages pelo GitHub Actions
a cada push na `main` (e nos dias úteis à noite, para atualizar a faixa do Banco Central).

## Escrever uma nota

Crie um arquivo `.mdx` em `src/content/notas/`. O nome do arquivo vira o endereço:
`retorno-log.mdx` → `/notas/retorno-log/`.

```mdx
---
title: "Título da nota"
description: Resumo de uma linha (aparece na lista, no topo da nota e no link compartilhado).
date: 2026-12-20
assunto: Quant          # Quant, Finanças, Economia, Computação ou Vida
tags: [python, backtest]
---

Texto em Markdown...
```

Faça commit e push na `main`. Em uns 2 minutos a nota está no ar (acompanhe na aba **Actions**).

O arquivo `src/content/notas/modelo.mdx` é um rascunho com **todos os recursos** e não é publicado.
Copie dele o que precisar. Qualquer nota com `draft: true` também fica de fora.

## Recursos dentro da nota

**Fórmulas (KaTeX).** Inline, no meio da frase: `$$\sigma^2$$`. Em bloco: `$$` sozinho numa linha,
a fórmula, e `$$` de novo. Um `$` sozinho não abre fórmula, então `R$ 10` e `US$ 5` ficam como texto.

**Caixas de destaque.** Não precisa importar nada:

```mdx
<Nota>Observação.</Nota>
<Dica titulo="Opcional">Atalho ou sugestão.</Dica>
<Aviso>Atenção.</Aviso>
<Perigo>Algo que pode dar errado.</Perigo>
```

**Gráficos (Plotly).** O Plotly só é baixado nas notas que têm gráfico.

```mdx
<Grafico
  dados={[{ x: [1, 2, 3], y: [2, 1, 3], type: 'scatter', name: 'série' }]}
  layout={{ yaxis: { title: { text: 'retorno (%)' } } }}
  legenda="Fonte: ..."
  descricao="Texto para leitores de tela"
/>
```

**Sumário.** Notas com 2 ou mais seções `##` ganham sumário fixo ao lado, que marca a seção atual.

**Notas de rodapé, tabelas e código** funcionam como em Markdown comum.

## Comentários (Giscus)

Os comentários ficam escondidos até serem configurados:

1. Em **Settings → General → Features**, ligue **Discussions**.
2. Instale o app em <https://github.com/apps/giscus> e dê acesso a este repositório.
3. Em <https://giscus.app>, preencha `kyotinho/kyotinho.github.io`, escolha a categoria **Announcements**
   e copie o valor de `data-category-id`.
4. Cole esse valor em `categoriaId` no arquivo `src/config.ts`.

## Onde mudar o resto

| O quê | Arquivo |
| --- | --- |
| Título, descrição, links, assuntos, frases da digitação, Giscus | `src/config.ts` |
| Página "Sobre" | `src/pages/sobre.mdx` |
| Cores e fontes | `src/styles/global.css` |
| Estilo do texto das notas | `src/styles/prosa.css` |
| Página inicial (hero, faixa, blocos) | `src/components/Hero.astro`, `Faixa.astro`, `Bento.astro` |
| Página da nota | `src/layouts/Post.astro` |
| Indicadores da faixa (séries do Banco Central) | `src/lib/bcb.ts` |
| Imagem de compartilhamento | `src/lib/og.ts` |

## Rodar no computador (opcional)

Precisa de Node 22.23 ou mais novo.

```bash
npm install
npm run dev               # abre em http://localhost:4321
npm run build             # compila em dist/
npm run build:rascunhos   # compila incluindo rascunhos (para ver o modelo)
npm test                  # testes da faixa do Banco Central
```

Fontes: Newsreader e JetBrains Mono (licença OFL), servidas pelo próprio site.
