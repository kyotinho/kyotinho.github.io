/* kyotinho — comportamento do site (sem dependências) */
(function () {
  'use strict';

  /* ---------- Remove o cache offline do tema antigo, se ainda existir ---------- */

  if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
    });
  }

  /* ---------- Tema: automático → claro → escuro ---------- */

  var NOMES = { auto: 'automático', claro: 'claro', escuro: 'escuro' };
  var ORDEM = ['auto', 'claro', 'escuro'];
  var raiz = document.documentElement;

  function temaAtual() {
    var t = raiz.getAttribute('data-tema');
    return t === 'claro' || t === 'escuro' ? t : 'auto';
  }

  function aplicarTema(t) {
    if (t === 'auto') raiz.removeAttribute('data-tema');
    else raiz.setAttribute('data-tema', t);
    try {
      if (t === 'auto') localStorage.removeItem('tema');
      else localStorage.setItem('tema', t);
    } catch (e) {}
    atualizarBotaoTema();
  }

  function atualizarBotaoTema() {
    var b = document.querySelector('[data-tema-botao]');
    if (!b) return;
    var t = temaAtual();
    var prox = ORDEM[(ORDEM.indexOf(t) + 1) % ORDEM.length];
    b.textContent = 'Tema: ' + NOMES[t];
    b.setAttribute('aria-label', 'Tema ' + NOMES[t] + '. Mudar para ' + NOMES[prox] + '.');
  }

  var botaoTema = document.querySelector('[data-tema-botao]');
  if (botaoTema) {
    atualizarBotaoTema();
    botaoTema.addEventListener('click', function () {
      var t = temaAtual();
      aplicarTema(ORDEM[(ORDEM.indexOf(t) + 1) % ORDEM.length]);
    });
  }

  /* ---------- Índice: busca e filtro por assunto/tag ---------- */

  function normalizar(s) {
    return (s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  var busca = document.querySelector('[data-busca]');
  var linhas = Array.prototype.slice.call(document.querySelectorAll('.lancamento[data-assunto]'));

  if (busca && linhas.length) {
    var anos = Array.prototype.slice.call(document.querySelectorAll('[data-ano]'));
    var filtros = Array.prototype.slice.call(document.querySelectorAll('[data-filtro]'));
    var semResultado = document.querySelector('[data-sem-resultado]');
    var ativo = document.querySelector('[data-filtro-ativo]');
    var ativoTexto = document.querySelector('[data-filtro-texto]');
    var params = new URLSearchParams(location.search);
    var estado = {
      assunto: params.get('assunto') || '',
      tag: params.get('tag') || '',
      q: params.get('q') || ''
    };

    var nomesTags = {};
    try {
      var blocoTags = document.querySelector('[data-nomes-tags]');
      if (blocoTags) nomesTags = JSON.parse(blocoTags.textContent);
    } catch (e) {}

    var textos = linhas.map(function (li) {
      return normalizar(li.getAttribute('data-texto'));
    });

    busca.value = estado.q;

    function aplicar(gravar) {
      var termos = normalizar(estado.q).split(/\s+/).filter(Boolean);
      var visiveis = 0;

      linhas.forEach(function (li, i) {
        var ok = true;
        if (estado.assunto && li.getAttribute('data-assunto') !== estado.assunto) ok = false;
        if (ok && estado.tag) {
          var tags = (li.getAttribute('data-tags') || '').split(' ');
          if (tags.indexOf(estado.tag) === -1) ok = false;
        }
        if (ok && termos.length) {
          ok = termos.every(function (t) { return textos[i].indexOf(t) !== -1; });
        }
        li.hidden = !ok;
        if (ok) visiveis++;
      });

      anos.forEach(function (sec) {
        sec.hidden = !sec.querySelector('.lancamento:not([hidden])');
      });

      filtros.forEach(function (a) {
        var atual = !estado.tag && a.getAttribute('data-filtro') === estado.assunto;
        if (atual) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });

      if (ativo) {
        if (estado.tag) {
          ativoTexto.textContent = 'Notas com a tag “' + (nomesTags[estado.tag] || estado.tag.replace(/-/g, ' ')) + '”.';
          ativo.hidden = false;
        } else {
          ativo.hidden = true;
        }
      }

      if (semResultado) semResultado.hidden = visiveis > 0;

      if (gravar) {
        var p = new URLSearchParams();
        if (estado.assunto) p.set('assunto', estado.assunto);
        if (estado.tag) p.set('tag', estado.tag);
        if (estado.q) p.set('q', estado.q);
        var qs = p.toString();
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
      }
    }

    filtros.forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        ev.preventDefault();
        estado.assunto = a.getAttribute('data-filtro');
        estado.tag = '';
        aplicar(true);
      });
    });

    busca.addEventListener('input', function () {
      estado.q = busca.value;
      aplicar(true);
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-limpar]'), function (b) {
      b.addEventListener('click', function () {
        estado = { assunto: '', tag: '', q: '' };
        busca.value = '';
        aplicar(true);
        busca.focus();
      });
    });

    aplicar(false);
  }

  /* ---------- Nota: sumário automático ---------- */

  var sumario = document.querySelector('[data-sumario]');
  var texto = document.querySelector('[data-corpo-nota]');
  if (sumario && texto) {
    var secoes = texto.querySelectorAll(':scope > h2[id]');
    if (secoes.length >= 3) {
      var ol = sumario.querySelector('ol');
      Array.prototype.forEach.call(secoes, function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        ol.appendChild(li);
      });
      sumario.hidden = false;
    }
  }

  /* ---------- Código: botão de copiar ---------- */

  if (navigator.clipboard) {
    Array.prototype.forEach.call(document.querySelectorAll('.texto div.highlighter-rouge'), function (bloco) {
      var pre = bloco.querySelector('pre');
      if (!pre) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'copiar';
      b.textContent = 'Copiar';
      b.addEventListener('click', function () {
        var cod = pre.querySelector('code') || pre;
        navigator.clipboard.writeText(cod.innerText.replace(/\n$/, '')).then(function () {
          b.textContent = 'Copiado';
          b.setAttribute('data-copiado', '');
          setTimeout(function () {
            b.textContent = 'Copiar';
            b.removeAttribute('data-copiado');
          }, 2000);
        });
      });
      bloco.appendChild(b);
    });
  }
})();
