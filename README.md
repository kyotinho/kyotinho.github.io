# kyotinho.github.io

Blog pessoal do William: notas sobre quant, finanças, economia, computação e o resto.
Feito com [Jekyll](https://jekyllrb.com) e um tema próprio, "livro-razão".
Publicado automaticamente em <https://kyotinho.github.io> a cada push na `main`.

## Escrever uma nota

Crie um arquivo em `_posts/` com o nome `AAAA-MM-DD-titulo-da-nota.md`:

```markdown
---
title: "Título da nota"
date: 2026-12-20 14:00:00 -0300
categories: [Quant]            # uma de: Quant, Finanças, Economia, Computação, Vida
tags: [python, backtest]       # livres
description: Resumo de uma linha que aparece no índice e embaixo do título.
---

Texto em Markdown...
```

Faça commit e push. Em uns 2 minutos a nota está no ar
(acompanhe na aba **Actions** do repositório).

Dá para fazer tudo pelo próprio GitHub: botão **Add file → Create new file** dentro de `_posts/`.

- A data não pode estar no futuro, senão a nota só aparece quando chegar o dia.
- O número da nota (Nota 1, Nota 2...) é a ordem cronológica e é calculado sozinho.
- Com 3 ou mais seções (`##`), a nota ganha um sumário no topo.

## Fórmulas

Já vêm ligadas. O MathJax só é carregado nas notas que têm fórmula.

- Inline, no meio da frase: `$$\sigma^2$$`
- Em bloco: `$$` sozinho numa linha, a fórmula, e `$$` de novo, com uma linha em branco antes e depois.

`R$` e `US$` no texto não viram fórmula.

## Caixas de destaque

```markdown
> Texto da caixa.
{: .destaque }
```

Use `.destaque` (verde) para observações e `.alerta` (vermelho) para avisos.

## Imagens

Coloque em `assets/img/notas/` e use:

```markdown
![Descrição da imagem](/assets/img/notas/arquivo.png)
_Legenda opcional_
```

## Notas de rodapé

```markdown
Uma frase com nota[^1].

[^1]: O texto da nota.
```

## Rascunhos

Arquivos em `_drafts/` (sem data no nome) não são publicados.

## Onde mudar o resto

| O quê | Arquivo |
| --- | --- |
| Título, frase de abertura, descrição | `_config.yml` |
| Ordem dos assuntos no filtro | `_data/assuntos.yml` |
| Links do rodapé | `_data/links.yml` |
| Página "Sobre" | `sobre.md` |
| Cores, fontes e layout | `assets/css/site.css` |
| Busca, filtros, tema claro/escuro | `assets/js/site.js` |
| Estrutura das páginas | `_layouts/` e `_includes/` |
| Ícone e imagem de compartilhamento | `assets/img/` |

Fontes: Literata e JetBrains Mono, hospedadas no próprio site (licença OFL, em `assets/fonts/`).

## Rodar localmente (opcional)

Precisa de Ruby 3.1 ou mais novo.

```bash
bundle install
bash tools/run.sh      # abre em http://127.0.0.1:4000
bash tools/test.sh     # compila e checa links quebrados
```

Qualquer branch que não seja a `main` também é compilado e testado no GitHub, mas não é publicado.
