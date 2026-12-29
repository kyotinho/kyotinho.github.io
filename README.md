Notas sobre quant, finanças, economia, computação e o resto.

Feito com [Astro](https://astro.build) e publicado no GitHub Pages pelo GitHub Actions
a cada push na `main` (e nos dias úteis à noite, para atualizar as cotações).

## Escrever uma nota

Crie um arquivo `.mdx` em `src/content/notas/`. O nome do arquivo vira o endereço:
`retorno-log.mdx` → `/notas/retorno-log/`.

```mdx
---
title: "Título da nota"
description: Resumo de uma linha (aparece na lista, no topo da nota e no link compartilhado).
date: 2026-12-20
assunto: Quant          # Quant, Finanças, Economia, Matemática, Computação ou Hobbies
tags: [python, backtest]
# tipo: entender        # entender, aprender, fazer ou consultar (veja "Ligar as notas")
# antes: [outra-nota]   # notas para ler antes
# depois: [outra-nota]  # notas para continuar
# ia: "revisar o texto." # como a IA foi usada (opcional; aparece pequeno no rodapé da nota)
# destaque: true        # fixa a nota no bloco de destaque da página inicial (senão, vale a mais nova)
# idioma: en            # se a nota for escrita em outra língua (padrão: pt)
---

Texto em Markdown...
```

Faça commit e push na `main`. Em uns 2 minutos a nota está no ar (acompanhe na aba **Actions**).

O arquivo `src/content/notas/modelo.mdx` é um rascunho com **todos os recursos** e não é publicado.
Copie dele o que precisar. Qualquer nota com `draft: true` também fica de fora.

## Ligar as notas

Cada nota atende uma necessidade de quem lê, como no [Diátaxis](https://diataxis.fr/):

| `tipo` | A pessoa quer | Exemplo |
| --- | --- | --- |
| `entender` | saber por quê | Por que uma empresa vende ações? |
| `aprender` | fazer junto, passo a passo | Vamos financiar a Padaria Aurora |
| `fazer` | resolver algo que já sabe o que é | Como ler o prospecto de uma oferta |
| `consultar` | lembrar um termo ou uma fórmula | Ofertas de ações: termos e fórmulas |

O `tipo` ajuda quem escreve a não misturar necessidades. Ele não aparece no site.

`antes` e `depois` recebem o nome do arquivo de outras notas, sem `.mdx`. "Citada em" aparece sozinho
quando outra nota aponta para esta. No texto, ligue assim: `[o que é uma ação](/notas/o-que-e-uma-acao/)`.

**Link quebrado não publica:** se uma nota aponta para outra que não existe ou ainda é rascunho, a
compilação para e mostra qual é. O site no ar continua como estava.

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

**Caminhos.** Caixas ligadas por seta, uma linha para cada caminho:

```mdx
<Fluxo linhas={[{ de: 'Investidor', rotulo: 'oferta primária', para: 'Caixa da empresa' }]} legenda="..." />
```

**Pergunta com resposta escondida.** Deixe uma linha em branco antes e depois da resposta:

```mdx
<details>
<summary>Pergunta?</summary>

Resposta.

</details>
```

**Notas do autor.** Bloco opcional para o fim da nota, só com o que você escreve:

```mdx
<Autor>

Texto do autor.

</Autor>
```

**Uso de IA.** Também opcional. O campo `ia` do cabeçalho vira uma linha pequena no rodapé, perto das tags.

**Sumário.** Notas com 2 ou mais seções `##` ganham sumário fixo ao lado, que marca a seção atual.

**Notas de rodapé, tabelas e código** funcionam como em Markdown comum.

## Idiomas

O site tem versões em português (na raiz), inglês (`/en/`), espanhol (`/es/`), francês (`/fr/`),
alemão (`/de/`), italiano (`/it/`) e chinês (`/zh/`). Na primeira visita, o site abre no idioma do
navegador de quem visita (inglês se não for nenhum desses); o seletor no topo troca e guarda a escolha.

As notas aparecem na língua em que você escreveu, com a interface no idioma de quem lê.

Todos os textos do site (menu, página inicial, Sobre, seções do perfil, certificados) ficam em
`src/i18n/textos/`, um arquivo por idioma. Ao mudar algo em `pt.ts`, mude também nos outros.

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
| Textos do site, frases da digitação, Sobre e seções do perfil | `src/i18n/textos/*.ts` |
| Assuntos e Giscus | `src/config.ts` |
| Certificados | `src/data/certificados.ts` (descrições em `src/i18n/textos/*.ts`) |
| Ícones das redes (X, GitHub, LinkedIn, Discord, guns.lol) | `src/data/redes.ts` |
| Cores e fontes | `src/styles/global.css` |
| Estilo do texto das notas | `src/styles/prosa.css` |
| Página inicial (hero, faixa, blocos) | `src/components/Hero.astro`, `Faixa.astro`, `Bento.astro` |
| Página da nota | `src/layouts/Post.astro` |
| Mercados da faixa e de /mercado/ (Binance, FRED, Banco Central) | `src/lib/mercado.ts` e `src/lib/bcb.ts` |
| Imagem de compartilhamento | `src/lib/og.ts` |

## Rodar no computador (opcional)

Precisa de Node 22.23 ou mais novo.

```bash
npm install
npm run dev               # abre em http://localhost:4321
npm run build             # compila em dist/
npm run build:rascunhos   # compila incluindo rascunhos (para ver o modelo)
npm test                  # testes das cotações, épocas e textos
```

Fontes: Newsreader e JetBrains Mono (licença OFL), servidas pelo próprio site.
