window.CAMADA_LOJA = (function() {
  var inimigos = [];
  var build = [];
  var catAtiva = "Atirador";
  var itemInspecionado = null;
  var filtroItem = "";
  var filtroInimigo = "";

  function escHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function obterTagsInimigas() {
    var tags = [];
    inimigos.filter(function(x) { return x.state !== "weak"; }).forEach(function(x) {
      var baseRiot = (window.CAMADA_CLASSES && window.CAMADA_CLASSES.tags) ? window.CAMADA_CLASSES.tags(x.champ.nome, x.champ.tags) : x.champ.tags;
      var reais = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar) ? window.CAMADA_TAGS.analisar(x.champ, baseRiot) : baseRiot;
      tags = tags.concat(reais);
    });
    return tags;
  }

  function blocoItensTier(titulo, lista, tagsInim) {
    if (!lista.length) return "";
    var contar = function(t) { return tagsInim.filter(function(x) { return x === t; }).length; };

    var cards = lista.map(function(it) {
      var counter = false;
      if (it.tags.indexOf("corta_cura") !== -1 && contar("cura_alta") >= 1) counter = true;
      if (it.tags.indexOf("quebra_escudo") !== -1 && contar("escudo") >= 2) counter = true;
      if (it.nome === "Limite da Razão" && (contar("dano_magico") >= 2 || tagsInim.indexOf("dano_magico_por_armadura") !== -1)) counter = true;
      if (it.tags.indexOf("salva_vidas") !== -1 && (contar("mobilidade_burst") >= 1 || tagsInim.indexOf("dano_real") !== -1)) counter = true;

      var sel = itemInspecionado && itemInspecionado.nome === it.nome;
      var chaveIt = escHtml(it.nome.toLowerCase().trim());
      var foto = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);

      return "<div data-insp-item='" + escHtml(it.nome) + "' data-add-item='" + escHtml(it.nome) + "' style='width:64px;text-align:center;cursor:pointer;position:relative;'>" +
        (counter ? "<span style='position:absolute;top:-4px;right:4px;background:#f59e0b;color:#000;font-size:0.6rem;font-weight:900;padding:0 4px;border-radius:3px;'>★</span>" : "") +
        "<img data-item-key='" + chaveIt + "' src='" + foto + "' data-fb-nome='" + escHtml(it.nome) + "' style='width:50px;height:50px;border-radius:6px;border:" + (sel?"2px solid #f59e0b":(counter?"2px solid #eab308":"1px solid #334155")) + ";display:block;margin:0 auto;'>" +
        "<div style='font-size:0.72rem;color:#e2e8f0;font-weight:700;margin-top:2px;'>" + escHtml(it.preco) + "</div></div>";
    }).join("");

    return "<div style='margin-bottom:14px;'>" +
      "<div style='font-size:0.74rem;font-weight:800;color:#94a3b8;letter-spacing:0.5px;border-bottom:1px solid #1e293b;padding-bottom:4px;margin-bottom:8px;'>" + titulo + "</div>" +
      "<div style='display:flex;flex-wrap:wrap;gap:10px;'>" + cards + "</div></div>";
  }
