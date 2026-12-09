// Monta o conteúdo a partir de js/content.js.
// Todo texto é inserido com textContent, nunca como HTML.
(function () {
  "use strict";
  var S = window.SITE;
  var SVG_NS = "http://www.w3.org/2000/svg";

  // Ícones simples em SVG (contorno), usados nas dicas
  var ICONES = {
    agua: '<path d="M24 6c-7 9-11 15-11 22a11 11 0 0 0 22 0c0-7-4-13-11-22z"/><path d="M17 30a7 7 0 0 0 7 7"/>',
    energia: '<path d="M27 4 12 26h11l-2 18 15-22H25z"/>',
    residuos: '<path d="M14 14h20l-2 26H16z"/><path d="M11 14h26"/><path d="M19 14V9h10v5"/><path d="M24 20v12"/>',
    consumo: '<path d="M10 16h28v6a14 14 0 0 1-28 0z"/><path d="M24 36v6"/><path d="M16 42h16"/><path d="M38 20h2a4 4 0 0 1 0 8h-2"/>'
  };

  function el(tag, texto, classe) {
    var e = document.createElement(tag);
    if (texto !== undefined) e.textContent = texto;
    if (classe) e.className = classe;
    return e;
  }

  function icone(nome) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 48 48");
    svg.setAttribute("class", "dica-icone");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.innerHTML = ICONES[nome] || "";
    return svg;
  }

  function preencher(id, texto) {
    var e = document.getElementById(id);
    if (e) e.textContent = texto;
  }

  function lista(id, itens, criar) {
    var pai = document.getElementById(id);
    if (!pai) return;
    pai.textContent = "";
    itens.forEach(function (item) { pai.appendChild(criar(item)); });
  }

  // Estatísticas
  lista("lista-estatisticas", S.estatisticas, function (n) {
    var li = el("li");
    li.appendChild(el("strong", n.valor));
    li.appendChild(el("span", n.texto));
    return li;
  });

  // Caatinga
  preencher("caatinga-intro", S.caatinga.intro);
  preencher("caatinga-dado", S.caatinga.dado);
  preencher("caatinga-fonte", "Fonte: " + S.caatinga.fonteDado);
  lista("caatinga-pontos", S.caatinga.pontos, function (t) { return el("li", t); });

  // Dicas
  lista("lista-dicas", S.dicas, function (d) {
    var art = el("article", undefined, "dica");
    art.appendChild(icone(d.icone));
    art.appendChild(el("h3", d.titulo));
    art.appendChild(el("p", d.texto));
    return art;
  });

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
      window.location.href = "mailto:" + encodeURIComponent(S.contato.email) +
        "?subject=" + encodeURIComponent(assunto) +
        "&body=" + encodeURIComponent(corpo);
    });
  }
})();
