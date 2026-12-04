window.CAMADA_DADOS_WR = (function() {
  var CACHE_KEY = "rift_dados_json_v1";
  var estado = {
    campeoes: {},
    itens: {},
    runas: {},
    spells: {},
    pronto: false
  };

  var PT_CHAMP_EN = {
    "bardo": "Bard",
    "wukong": "Wukong",
    "nunu & willump": "Nunu",
    "nunu e willump": "Nunu"
  };


  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "");
  }

  function indexarLista(lista, destino) {
    if (!Array.isArray(lista)) return;
    lista.forEach(function(item) {
      if (!item || !item.nome) return;
      destino[norm(item.nome)] = item;
    });
  }

  function carregarCache() {
    try {
      var salvo = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (salvo && salvo.campeoes) {
        estado = salvo;
        estado.pronto = true;
      }
    } catch (e) {}
  }

  function iniciar() {
    carregarCache();
    Promise.all([
      fetch("dados/campeoes.json").then(function(r) { return r.ok ? r.json() : []; }).catch(function() { return []; }),
      fetch("dados/itens.json").then(function(r) { return r.ok ? r.json() : []; }).catch(function() { return []; }),
      fetch("dados/runas.json").then(function(r) { return r.ok ? r.json() : []; }).catch(function() { return []; }),
      fetch("dados/spells.json").then(function(r) { return r.ok ? r.json() : []; }).catch(function() { return []; })
    ]).then(function(res) {
      var novo = { campeoes: {}, itens: {}, runas: {}, spells: {}, pronto: true };
      indexarLista(res[0], novo.campeoes);
      indexarLista(res[1], novo.itens);
      indexarLista(res[2], novo.runas);
      indexarLista(res[3], novo.spells);

      if (Object.keys(novo.campeoes).length > 0) {
        estado = novo;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(novo)); } catch (e) {}
        if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
      }
    });
  }

  function imgCampeao(nome) {
    var low = String(nome || "").toLowerCase().trim();
    var en = PT_CHAMP_EN[low] || nome;
    var item = estado.campeoes[norm(en)];
    return (item && item.img) ? item.img : "";
  }

  function imgItem(nome) {
    var inv = (window.CAMADA_ITENS && window.CAMADA_ITENS.mapaEn) ? window.CAMADA_ITENS.mapaEn() : {};
    var low = String(nome || "").toLowerCase().trim();
    var en = inv[low] || nome;
    var item = estado.itens[norm(en)];
    return (item && item.img) ? item.img : "";
  }

  function imgRuna(nome) {
    var item = estado.runas[norm(nome)];
    return (item && item.img) ? item.img : "";
  }

  function imgSpell(nome) {
    var item = estado.spells[norm(nome)];
    return (item && item.img) ? item.img : "";
  }

  iniciar();

  return {
    imgCampeao: imgCampeao,
    imgItem: imgItem,
    imgRuna: imgRuna,
    imgSpell: imgSpell,
    estado: function() { return estado; }
  };
})();
