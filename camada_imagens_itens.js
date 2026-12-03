window.CAMADA_IMAGENS_ITENS = (function() {
  var CACHE_KEY = "rift_mapa_itens_v2";
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (e) {}

  // Mapa PT -> EN para puxar a arte oficial exclusiva do Wild Rift na Wiki
  var MAPA_WIKI_EN = {
    "gume do infinito": "Infinity_Edge",
    "limite da razão": "Wit's_End",
    "arco-escudo imortal": "Immortal_Shieldbow",
    "sinal de sterak": "Sterak's_Gage",
    "dança da morte": "Death's_Dance",
    "lembrete mortal": "Mortal_Reminder",
    "morellonomicon": "Morellonomicon",
    "coração congelado": "Frozen_Heart",
    "placa gargolítica": "Gargoyle_Enchant",
    "flechatroz de yun tal": "Yun_Tal_Wildarrows",
    "sedenta por sangue": "Bloodthirster",
    "rei destruído": "Blade_of_the_Ruined_King",
    "força da trindade": "Trinity_Force",
    "cutelo negro": "Black_Cleaver",
    "ruptor divino": "Divine_Sunderer",
    "coração de aço": "Heartsteel",
    "armadura de espinhos": "Thornmail",
    "presságio de randuin": "Randuin's_Omen",
    "semblante espiritual": "Spirit_Visage",
    "força da natureza": "Force_of_Nature",
    "capuz da morte de rabadon": "Rabadon's_Deathcap",
    "cajado do vazio": "Void_Staff",
    "ampulheta de zhonya": "Stasis_Enchant",
    "tormento de liandry": "Liandry's_Torment",
    "dente de na'shor": "Nashor's_Tooth",
    "perdição de lich": "Lich_Bane",
    "criafendas": "Riftmaker",
    "presa da serpente": "Serpent's_Fang",
    "anjo guardião": "Guardian_Angel",
    "mandíbula de malmortius": "Maw_of_Malmortius",
    "botas galvanizadas de aço": "Plated_Steelcaps",
    "passos de mercúrio": "Mercury's_Treads",
    "grevas vorazes": "Gluttonous_Greaves",
    "botas da rapidez": "Boots_of_Swiftness",
    "botas ionianas da lucidez": "Ionian_Boots_of_Lucidity",
    "botas de mana": "Boots_of_Mana",
    "grevas do berserker": "Berserker's_Greaves"
  };

  var FOTOS_WR_PRONTAS = {};
  var filaWiki = [];
  var rodandoWiki = 0;

  fetch(ddragonHost + "/api/versions.json")
    .then(function(r) { return r.json(); })
    .then(function(v) {
      var vAtual = (v && v[0]) ? v[0] : versaoRiot;
      if (Object.keys(MAPA_RIOT).length > 0 && vAtual === versaoRiot) return null;
      versaoRiot = vAtual;
      return fetch(ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/item.json");
    })
    .then(function(r) { return r ? r.json() : null; })
    .then(function(json) {
      if (!json || !json.data) return;
      var novoMapa = {};
      Object.keys(json.data).forEach(function(id) {
        var nomePt = (json.data[id].name || "").toLowerCase().trim();
        if (nomePt && !novoMapa[nomePt]) novoMapa[nomePt] = id + ".png";
      });
      MAPA_RIOT = novoMapa;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(MAPA_RIOT)); } catch (e) {}
      if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
    })
    .catch(function() {});

  function urlWikiItem(nomePt) {
    var chave = (nomePt || "").toLowerCase().trim();
    var nomeEn = MAPA_WIKI_EN[chave];
    if (!nomeEn) return null;
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(nomeEn + "_item_WR.png");
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#0f1b33'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function processarUpgradeWiki() {
    if (rodandoWiki >= 2 || filaWiki.length === 0) return;

    var item = filaWiki.shift();
    if (FOTOS_WR_PRONTAS[item.chave]) {
      atualizarImgsItem(item.chave, FOTOS_WR_PRONTAS[item.chave]);
      processarUpgradeWiki();
      return;
    }

    var destinoWR = urlWikiItem(item.chave);
    if (!destinoWR) {
      processarUpgradeWiki();
      return;
    }

    rodandoWiki++;
    var pre = new Image();
    pre.onload = function() {
      FOTOS_WR_PRONTAS[item.chave] = destinoWR;
      atualizarImgsItem(item.chave, destinoWR);
      rodandoWiki--;
      setTimeout(processarUpgradeWiki, 400);
    };
    pre.onerror = function() {
      rodandoWiki--;
      setTimeout(processarUpgradeWiki, 600);
    };
    pre.src = destinoWR;
  }

  function atualizarImgsItem(chave, url) {
    var imgs = document.querySelectorAll("img[data-item-key='" + chave.replace(/'/g, "\\'") + "']");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].src = url;
    }
  }

  function pegarUrlItem(nomeItem) {
    var chave = (nomeItem || "").toLowerCase().trim();
    if (FOTOS_WR_PRONTAS[chave]) return FOTOS_WR_PRONTAS[chave];

    // Agenda upgrade silencioso para arte exclusiva do Wild Rift
    if (MAPA_WIKI_EN[chave] && filaWiki.every(function(x) { return x.chave !== chave; })) {
      filaWiki.push({ chave: chave });
      setTimeout(processarUpgradeWiki, 100);
    }

    if (MAPA_RIOT[chave]) {
      return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[chave];
    }
    return urlWikiItem(chave) || gerarFallback(nomeItem);
  }

  return {
    url: pegarUrlItem,
    fallback: gerarFallback
  };
})();
