---
layout: compress
# WARNING: Don't use '//' to comment out code, use '{% comment %}' and '{% endcomment %}' instead.
---

{%- comment -%}
  Sobrescreve o arquivo do tema Chirpy.
  O tema usa '$...$' como fórmula inline, o que quebra textos com "R$" e "US$".
  Aqui a fórmula inline fica só com \( ... \), que é o que o kramdown gera
  quando você escreve $$x$$ no meio de uma frase. Fórmula em bloco continua
  sendo $$ ... $$ em linha própria.
  See: <https://docs.mathjax.org/en/latest/options/input/tex.html#tex-options>
{%- endcomment -%}

MathJax = {
  tex: {
    inlineMath: [
      ['\\(', '\\)']
    ],
    displayMath: [
      ['$$', '$$'],
      ['\\[', '\\]']
    ],
    tags: 'ams'
  },
  output: {
    displayOverflow: 'scroll'
  }
};
