---
title: "Retorno simples vs. retorno logarítmico"
date: 2026-12-18 11:00:00 -0300
categories: [Quant]
tags: [retornos, estatística, python]
description: Quando usar cada um, por que o log soma no tempo e o simples soma entre ativos.
image:
  path: /assets/img/posts/retorno-simples-vs-log.png
  alt: Gráfico comparando retorno simples e retorno logarítmico entre -50% e +50%.
---

> Post de exemplo: mostra fórmulas, código, tabela, imagem de capa e caixas de destaque. Pode editar ou apagar à vontade.
{: .prompt-tip }

Existem duas formas comuns de medir quanto um ativo rendeu num período. Para variações pequenas elas quase coincidem, mas se afastam rápido quando o movimento é grande, e cada uma tem uma propriedade que a outra não tem.

## Definições

Para um preço $$P_t$$, o retorno simples $$R_t$$ e o retorno logarítmico $$r_t$$ são:

$$
R_t = \frac{P_t}{P_{t-1}} - 1
\qquad\qquad
r_t = \ln\!\left(\frac{P_t}{P_{t-1}}\right) = \ln(1 + R_t)
$$

## O log soma no tempo

O retorno log de vários períodos é a soma dos retornos log de cada período:

$$
r_{t \to t+k} = \ln\frac{P_{t+k}}{P_t} = \sum_{i=1}^{k} r_{t+i}
$$

Já o retorno simples precisa ser composto: $$1 + R_{t \to t+k} = \prod_{i=1}^{k} (1 + R_{t+i})$$.

Isso deixa o log confortável para séries temporais. Somar, tirar média e usar modelos que supõem incrementos somáveis (um random walk com drift, por exemplo) fica direto.

## O simples soma entre ativos

Numa carteira com pesos $$w_i$$, o retorno simples da carteira é a média ponderada dos retornos dos ativos:

$$
R_p = \sum_{i} w_i R_i
$$

Com log isso não vale: $$r_p = \ln\!\left(\sum_i w_i \, e^{r_i}\right) \neq \sum_i w_i r_i$$. Para agregar ativos, o retorno simples é o certo.

## Quanto eles diferem

Pela série de Taylor, $$\ln(1+R) = R - \frac{R^2}{2} + \frac{R^3}{3} - \cdots$$, então para $$R$$ pequeno vale $$r \approx R - R^2/2$$. Em dados diários a diferença costuma ser desprezível. Em retornos anuais ou em crises, não é.

O log também é simétrico. Cair 50% é $$\ln(0{,}5) \approx -69{,}3\%$$, e dobrar é $$\ln 2 \approx +69{,}3\%$$. Isso deixa explícito por que uma queda de 50% exige uma alta de 100% para voltar ao preço inicial.

## Em Python

```python
import numpy as np
import pandas as pd

precos = pd.Series([100.0, 110.0, 99.0, 105.0])

simples = precos.pct_change().dropna()
log = np.log(precos).diff().dropna()

# retorno acumulado no período
print((1 + simples).prod() - 1)  # 0.05
print(log.sum())                 # 0.04879... = ln(1.05)
print(np.expm1(log.sum()))       # 0.05, de volta ao retorno simples
```

## Resumo

| Propriedade                        | Simples          | Log  |
| :--------------------------------- | :--------------- | :--- |
| Soma no tempo                      | Não (multiplica) | Sim  |
| Soma entre ativos de uma carteira  | Sim              | Não  |
| Alta e queda de mesmo tamanho se anulam | Não         | Sim  |
| Limite inferior                    | −100%            | −∞   |

> Para comunicar desempenho a alguém, use retorno simples: é o número que corresponde a "quanto eu ganhei".
{: .prompt-info }
