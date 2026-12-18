# kyotinho.github.io

Blog pessoal do William: anotações sobre quant, finanças, economia, computação e o resto.
Feito com [Jekyll](https://jekyllrb.com) e o tema [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy).
Publicado automaticamente em <https://kyotinho.github.io> a cada push na `main`.

## Escrever um post

Crie um arquivo em `_posts/` com o nome `AAAA-MM-DD-titulo-do-post.md`:

```markdown
---
title: "Título do post"
date: 2026-12-20 14:00:00 -0300
categories: [Quant]            # uma de: Quant, Finanças, Economia, Computação, Vida
tags: [python, backtest]       # livres, em minúsculas
description: Resumo de uma linha que aparece na listagem.
# image:                        # opcional: capa do post (ideal 1200x630)
#   path: /assets/img/posts/minha-imagem.png
#   alt: Descrição da imagem
# pin: true                     # opcional: fixa no topo da página inicial
---

Texto em Markdown...
```

Faça commit e push. Em uns 2 minutos o post está no ar
(acompanhe na aba **Actions** do repositório).

Dá para fazer tudo pelo próprio GitHub: botão **Add file → Create new file** dentro de `_posts/`.

> A data não pode estar no futuro, senão o post não aparece até lá.

## Fórmulas

Já vêm ligadas em todos os posts.

- Inline, no meio da frase: `$$\sigma^2$$`
- Em bloco: `$$` sozinho numa linha, a fórmula, e `$$` de novo, com uma linha em branco antes e depois.

`R$` e `US$` no texto não viram fórmula, pode usar à vontade.

## Caixas de destaque

```markdown
> Texto da dica.
{: .prompt-tip }
```

Tipos: `prompt-tip`, `prompt-info`, `prompt-warning`, `prompt-danger`.

## Imagens

Coloque em `assets/img/posts/` e use:

```markdown
![Descrição](/assets/img/posts/arquivo.png){: w="800" h="400" }
_Legenda opcional_
```

## Rascunhos

Arquivos em `_drafts/` (sem data no nome) não são publicados.

## Onde mudar o resto

| O quê | Arquivo |
| --- | --- |
| Título, tagline, descrição | `_config.yml` |
| Avatar | `assets/img/avatar.svg` (troque por uma foto e ajuste `avatar:` no `_config.yml`) |
| Links da barra lateral | `_data/contact.yml` |
| Página "Sobre" | `_tabs/about.md` |
| Ícone da aba do navegador | `assets/img/favicons/` |

## Rodar localmente (opcional)

Precisa de Ruby 3.1 ou mais novo.

```bash
bundle install
bash tools/run.sh      # abre em http://127.0.0.1:4000
bash tools/test.sh     # compila e checa links quebrados
```
