window.CAMADA_ITENS = (function() {
  var CACHE_KEY = "rift_itens_txt_v6";
  var LISTA_ITENS = [];
  var ARVORES_RUNAS = {};
  var LISTA_FEITICOS = [];

  function parseItensTexto(texto) {
    if (!texto) return;
    var p2 = texto.split("PARTE 2 - FICHA COMPLETA DOS ITENS")[1] || "";
    var p3Split = p2.split("PARTE 3 - RUNAS");
    var secItens = p3Split[0] || "";
    var p4Split = (p3Split[1] || "").split("PARTE 4 - FEITIÇOS");
    var secRunas = p4Split[0] || "";
    var secFeiticos = p4Split[1] || "";

    var itens = [];
    secItens.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      var nome = linhas[0];
      var preco = "0", cats = "", receita = "", desc = [];

      linhas.slice(1).forEach(function(l) {
        if (l.indexOf("Preço:") === 0) preco = l.replace("Preço:", "").replace("ouro", "").trim();
        else if (l.indexOf("Categorias:") === 0) cats = l.replace("Categorias:", "").trim();
        else if (l.indexOf("Receita:") === 0) receita = l.replace("Receita:", "").trim();
        else if (l.indexOf("Aprimora") !== 0 && l.indexOf("Usado em:") !== 0 && l.indexOf("Descrição:") !== 0) desc.push(l);
      });

      if (!nome || cats === "-") return;
      var nomeLow = nome.toLowerCase();
      if (nomeLow.indexOf("removido") !== -1 || nomeLow === "escamas emergentes" || nomeLow === "ladrão de almas desperto") return;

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
      if (low.indexOf("penetração mágica") !== -1) tags.push("penetracao_magica");
      if (low.indexOf("reduz quaisquer escudos") !== -1) tags.push("quebra_escudo");
      if (low.indexOf("taxa de crítico") !== -1 || low.indexOf("taxa de critico") !== -1 || low.indexOf("acerto critico") !== -1) tags.push("critico");
      if (low.indexOf("poder de habilidade") !== -1) tags.push("ap");
      if (low.indexOf("dano de ataque") !== -1) tags.push("ad");
      if (nome === "Gume do Infinito") tags.push("gume");
      if (nome === "Capuz da Morte de Rabadon") tags.push("rabadon");
      if (nome === "Dança da Morte") tags.push("danca_morte");

      var listaReceita = (receita && receita !== "-" && receita.indexOf("sem receita") === -1)
        ? receita.split("+").map(function(x) { return x.trim(); }).filter(Boolean)
        : [];

      itens.push({ nome: nome, preco: preco, cats: cats, tier: tier, receita: listaReceita, tags: tags, desc: textoCompleto });
    });

    var arvores = {};
    secRunas.split("--- ").slice(1).forEach(function(sec) {
      var cab = sec.split(" ---")[0] || "";
      var nomeArvore = cab.replace(/\(\d+\)/, "").trim();
      var listaR = [];
      sec.split("### ").slice(1).forEach(function(bloco) {
        var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
        var nomeR = linhas[0];
        var resumo = "", descR = [];
        linhas.slice(1).forEach(function(l) {
          if (l.indexOf("Resumo:") === 0) resumo = l.replace("Resumo:", "").trim();
          else if (l.indexOf("Descrição:") !== 0) descR.push(l);
        });
        if (nomeR) listaR.push({ nome: nomeR, resumo: resumo, desc: descR.join(" ") });
      });
      if (nomeArvore) arvores[nomeArvore] = listaR;
    });

    var feiticos = [];
    secFeiticos.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      if (linhas[0] && linhas[0] !== "Golpe Congelante") {
        feiticos.push({ nome: linhas[0], desc: linhas.slice(1).join(" ") });
      }
    });

    LISTA_ITENS = itens;
    ARVORES_RUNAS = arvores;
    LISTA_FEITICOS = feiticos;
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
    arvoresRunas: function() { return ARVORES_RUNAS; },
    feiticos: function() { return LISTA_FEITICOS; },
    carregarManual: function(txt) { try { localStorage.setItem(CACHE_KEY, txt); } catch (e) {} parseItensTexto(txt); }
  };
})();
