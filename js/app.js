// Monta o conteúdo a partir de js/content.js.
// Todo texto é inserido com textContent, nunca como HTML.
(function () {
  "use strict";
  var S = window.SITE;

  function el(tag, texto, classe) {
    var e = document.createElement(tag);
    if (texto !== undefined) e.textContent = texto;
    if (classe) e.className = classe;
    return e;
  }

  function preencher(id, texto) {
    var e = document.getElementById(id);
    if (e) e.textContent = texto;
  }

  function lista(id, itens, criar) {
    var ul = document.getElementById(id);
    if (!ul) return;
    ul.textContent = "";
    itens.forEach(function (item) { ul.appendChild(criar(item)); });
  }

  // Caatinga
  preencher("caatinga-intro", S.caatinga.intro);
  preencher("caatinga-dado", S.caatinga.dado);
  preencher("caatinga-fonte", "Fonte: " + S.caatinga.fonteDado);
  lista("caatinga-pontos", S.caatinga.pontos, function (t) { return el("li", t); });

  // Dicas
  var dl = document.getElementById("lista-dicas");
  if (dl) {
    dl.textContent = "";
    S.dicas.forEach(function (d) {
      dl.appendChild(el("dt", d.titulo));
      dl.appendChild(el("dd", d.texto));
    });
  }

  // Ações (oculta a seção se a lista estiver vazia)
  var secAcoes = document.getElementById("acoes");
  if (S.acoes.length === 0) {
    secAcoes.hidden = true;
  } else {
    lista("lista-acoes", S.acoes, function (a) {
      var li = el("li");
      li.appendChild(el("strong", a.titulo));
      li.appendChild(el("p", a.data + " · " + a.local, "meta"));
      li.appendChild(el("p", a.descricao));
      return li;
    });
  }

  // Energia
  preencher("energia-texto", S.energia.texto);
  lista("lista-energia", S.energia.usos, function (t) { return el("li", t); });

  // Como contribuir
  lista("lista-contribuir", S.comoContribuir, function (t) { return el("li", t); });

  // Fontes
  lista("lista-fontes", S.fontes, function (t) { return el("li", t); });

  // Origem do QR Code: ?origem=escola-x mostra de onde a pessoa veio
  var params = new URLSearchParams(window.location.search);
  var origem = (params.get("origem") || "").trim().slice(0, 80);
  if (origem) {
    var aviso = document.getElementById("origem");
    aviso.textContent = "Você chegou pelo QR Code de: " + origem;
    aviso.hidden = false;
  }

  // Formulário: abre o e-mail com a mensagem pronta
  var form = document.getElementById("form-sugestao");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nome = document.getElementById("nome").value.trim();
      var tipo = document.getElementById("tipo").value;
      var mensagem = document.getElementById("mensagem").value.trim();
      var assunto = "[Currais Novos Sustentável] " + tipo + " de " + nome;
      var corpo = "Nome: " + nome + "\nTipo: " + tipo + "\n\n" + mensagem;
      var url = "mailto:" + encodeURIComponent(S.contato.email) +
        "?subject=" + encodeURIComponent(assunto) +
        "&body=" + encodeURIComponent(corpo);
      window.location.href = url;
    });
  }
})();
