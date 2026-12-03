window.CAMADA_ITENS = (function() {
  var CACHE_KEY = "rift_itens_txt_v3";
  var LISTA_ITENS = [];

  function parseItensTexto(texto) {
    if (!texto) return;
    var p2 = texto.split("PARTE 2 - FICHA COMPLETA DOS ITENS")[1] || "";
    var secItens = p2.split("PARTE 3 - RUNAS")[0] || "";
    var itens = [];

    secItens.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      var nome = linhas[0];
      var preco = "0", cats = "", desc = [];

      linhas.slice(1).forEach(function(l) {
        if (l.indexOf("Preço:") === 0) preco = l.replace("Preço:", "").replace("ouro", "").trim();
        else if (l.indexOf("Categorias:") === 0) cats = l.replace("Categorias:", "").trim();
        else if (l.indexOf("Receita:") !== 0 && l.indexOf("Aprimora") !== 0 && l.indexOf("Usado em:") !== 0 && l.indexOf("Descrição:") !== 0) {
          desc.push(l);
        }
      });

      if (!nome || cats === "-") return;

      var tier = "COMPLETO";
      if (cats.indexOf("Tier Base") !== -1) tier = "BASICO";
      else if (cats.indexOf("Tier Médio") !== -1) tier = "MEDIO";

      var textoCompleto = desc.join(" | ");
      var low = textoCompleto.toLowerCase();
      var tags = [];

      if (low.indexOf("salva-vidas") !== -1) tags.push("salva_vidas");
      if (low.indexOf("escudo") !== -1) tags.push("escudo");
      if (low.indexOf("feridas dolorosas") !== -1) tags.push("corta_cura");
      if (low.indexOf("resistência mágica") !== -1 || low.indexOf("resistencia magica") !== -1) tags.push("mr");
      if (low.indexOf("armadura") !== -1) tags.push("armadura");
      if (low.indexOf("tenacidade") !== -1) tags.push("tenacidade");
      if (low.indexOf("penetração de armadura") !== -1) tags.push("penetracao_armadura");
      if (low.indexOf("reduz quaisquer escudos") !== -1) tags.push("quebra_escudo");
      if (nome === "Gume do Infinito") tags.push("gume");
      if (nome === "Dança da Morte") tags.push("danca_morte");

      itens.push({ nome: nome, preco: preco, cats: cats, tier: tier, tags: tags, desc: textoCompleto });
    });

    LISTA_ITENS = itens;
  }

  var salvo = "";
  try { salvo = localStorage.getItem(CACHE_KEY) || ""; } catch (e) {}
  if (salvo) parseItensTexto(salvo);

  fetch("itens.txt")
    .then(function(r) { return r.ok ? r.text() : Promise.reject(); })
    .then(function(txt) {
      if (txt && txt !== salvo) {
        try { localStorage.setItem(CACHE_KEY, txt); } catch (e) {}
        parseItensTexto(txt);
        if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
      }
    }).catch(function() {});

  return {
    itens: function() { return LISTA_ITENS; },
    carregarManual: function(txt) { try { localStorage.setItem(CACHE_KEY, txt); } catch (e) {} parseItensTexto(txt); }
  };
})();
