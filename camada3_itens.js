window.CAMADA_ITENS = (function() {
  var CACHE_KEY = "rift_itens_txt_v4";
  var LISTA_ITENS = [];
  var LISTA_RUNAS = [];

  function parseItensTexto(texto) {
    if (!texto) return;
    var p2 = texto.split("PARTE 2 - FICHA COMPLETA DOS ITENS")[1] || "";
    var partes = p2.split("PARTE 3 - RUNAS");
    var secItens = partes[0] || "";
    var secRunas = (partes[1] || "").split("PARTE 4 -")[0] || "";
    var itens = [];

    secItens.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      var nome = linhas[0];
      var preco = "0", cats = "", receita = "", usadoEm = "", desc = [];

      linhas.slice(1).forEach(function(l) {
        if (l.indexOf("Preço:") === 0) preco = l.replace("Preço:", "").replace("ouro", "").trim();
        else if (l.indexOf("Categorias:") === 0) cats = l.replace("Categorias:", "").trim();
        else if (l.indexOf("Receita:") === 0) receita = l.replace("Receita:", "").trim();
        else if (l.indexOf("Usado em:") === 0) usadoEm = l.replace("Usado em:", "").trim();
        else if (l.indexOf("Aprimora") !== 0 && l.indexOf("Descrição:") !== 0) desc.push(l);
      });

      if (!nome || cats === "-") return;

      var tier = "COMPLETO";
      if (cats.indexOf("Tier Base") !== -1) tier = "BASICO";
      else if (cats.indexOf("Tier Médio") !== -1) tier = "MEDIO";
      else if (cats.indexOf("Encantamento") !== -1 || cats.indexOf("Ativo") !== -1) tier = "ATIVO";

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

      var listaReceita = (receita && receita !== "-" && receita.toLowerCase() !== "nenhuma")
        ? receita.split("+").map(function(x) { return x.trim(); }).filter(Boolean)
        : [];

      itens.push({ nome: nome, preco: preco, cats: cats, tier: tier, receita: listaReceita, usadoEm: usadoEm, tags: tags, desc: textoCompleto });
    });

    var runas = [];
    secRunas.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      var nome = linhas[0];
      var tipo = "", desc = [];
      linhas.slice(1).forEach(function(l) {
        if (l.indexOf("Tipo:") === 0 || l.indexOf("Árvore:") === 0 || l.indexOf("Categoria:") === 0) tipo = l.split(":")[1].trim();
        else desc.push(l);
      });
      if (nome) runas.push({ nome: nome, tipo: tipo || "Geral", desc: desc.join(" ") });
    });

    LISTA_ITENS = itens;
    LISTA_RUNAS = runas;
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
    runas: function() { return LISTA_RUNAS; },
    carregarManual: function(txt) { try { localStorage.setItem(CACHE_KEY, txt); } catch (e) {} parseItensTexto(txt); }
  };
})();
