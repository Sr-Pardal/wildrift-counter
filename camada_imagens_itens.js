window.CAMADA_IMAGENS_ITENS = (function() {
  var CACHE_KEY = "rift_mapa_itens_v5";
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (e) {}

  var MAPA_WIKI_EN = {
    "adagas rápidas navori": "Navori_Quickblades", "muramana": "Muramana", "manamune": "Manamune",
    "abraço de seraph": "Seraph's_Embrace", "cajado do arcanjo": "Archangel's_Staff",
    "armadura de espinhos": "Thornmail", "bastão das eras": "Rod_of_Ages", "cajado do vazio": "Void_Staff",
    "canhão fumegante": "Rapid_Firecannon", "coração congelado": "Frozen_Heart", "coração de aço": "Heartsteel",
    "crepúsculo de draktharr": "Duskblade_of_Draktharr", "gume do infinito": "Infinity_Edge",
    "limite da razão": "Wit's_End", "arco-escudo imortal": "Immortal_Shieldbow", "sinal de sterak": "Sterak's_Gage",
    "dança da morte": "Death's_Dance", "lembrete mortal": "Mortal_Reminder", "morellonomicon": "Morellonomicon",
    "flechatroz de yun tal": "Yun_Tal_Wildarrows", "sedenta por sangue": "Bloodthirster",
    "rei destruído": "Blade_of_the_Ruined_King", "força da trindade": "Trinity_Force",
    "cutelo negro": "Black_Cleaver", "ruptor divino": "Divine_Sunderer", "presságio de randuin": "Randuin's_Omen",
    "semblante espiritual": "Spirit_Visage", "força da natureza": "Force_of_Nature",
    "capuz da morte de rabadon": "Rabadon's_Deathcap", "tormento de liandry": "Liandry's_Torment",
    "dente de na'shor": "Nashor's_Tooth", "perdição de lich": "Lich_Bane", "criafendas": "Riftmaker",
    "presa da serpente": "Serpent's_Fang", "anjo guardião": "Guardian_Angel",
    "mandíbula de malmortius": "Maw_of_Malmortius", "a coletora": "The_Collector",
    "colhedor de essência": "Essence_Reaver", "furacão de runaan": "Runaan's_Hurricane",
    "dançarina fantasma": "Phantom_Dancer", "faca de statikk": "Statikk_Shiv", "mata-cráquens": "Kraken_Slayer",
    "chuva de canivete": "Stormrazor", "espada longa": "Long_Sword", "adaga": "Dagger",
    "tomo amplificador": "Amplifying_Tome", "cristal de rubi": "Ruby_Crystal", "cristal de safira": "Sapphire_Crystal",
    "couraça de pano": "Cloth_Armor", "manto anula-magia": "Null-Magic_Mantle",
    "luvas da briga": "Brawler's_Gloves", "espada g. p. c.": "B._F._Sword", "picareta": "Pickaxe",
    "arco recurvo": "Recurve_Bow", "capa da agilidade": "Cloak_of_Agility", "zelo": "Zeal",
    "fago": "Phage", "fulgor": "Sheen", "cetro vampírico": "Vampiric_Scepter",
    "último sussurro": "Last_Whisper", "chamado do carrasco": "Executioner's_Calling",
    "orbe do oblívio": "Oblivion_Orb", "colete espinhoso": "Bramble_Vest",
    "botas da velocidade": "Boots_of_Speed",
    "botas galvanizadas de aço": "Plated_Steelcaps", "passos de mercúrio": "Mercury's_Treads",
    "grevas vorazes": "Gluttonous_Greaves", "botas da rapidez": "Boots_of_Swiftness",
    "botas ionianas da lucidez": "Ionian_Boots_of_Lucidity", "botas de mana": "Boots_of_Mana",
    "grevas do berserker": "Berserker's_Greaves",
    "estase": "Stasis_Enchant", "ampulheta de zhonya": "Stasis_Enchant",
    "mercúrio": "Quicksilver_Enchant", "placa gargolítica": "Gargoyle_Enchant",
    "protocentro": "Protobelt_Enchant", "redenção": "Redemption_Enchant",
    "medalhão": "Locket_Enchant", "sombras gêmeas": "Shadows_Enchant",
    "teleporte": "Teleport_Enchant", "glória íntegra": "Glorious_Enchant",
    "véu": "Veil_Enchant", "repulsor": "Repulsor_Enchant", "magnetron": "Magnetron_Enchant"
  };

  var FOTOS_WR = {};
  var fila = [];
  var rodando = 0;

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
      var novo = {};
      Object.keys(json.data).forEach(function(id) {
        var n = (json.data[id].name || "").toLowerCase().trim();
        if (n && !novo[n]) novo[n] = id + ".png";
      });
      MAPA_RIOT = novo;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(MAPA_RIOT)); } catch (e) {}
      if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
    }).catch(function() {});

  function urlWiki(chave) {
    var en = MAPA_WIKI_EN[chave];
    return en ? (wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(en + "_item_WR.png")) : null;
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function processarFila() {
    if (rodando >= 2 || fila.length === 0) return;
    var item = fila.shift();
    if (FOTOS_WR[item.chave]) { atualizarDom(item.chave, FOTOS_WR[item.chave]); return processarFila(); }
    var dest = urlWiki(item.chave);
    if (!dest) return processarFila();

    rodando++;
    var img = new Image();
    img.onload = function() { FOTOS_WR[item.chave] = dest; atualizarDom(item.chave, dest); rodando--; setTimeout(processarFila, 350); };
    img.onerror = function() { rodando--; setTimeout(processarFila, 500); };
    img.src = dest;
  }

  function atualizarDom(chave, url) {
    document.querySelectorAll("img[data-item-key='" + chave.replace(/'/g, "\\'") + "']").forEach(function(el) { el.src = url; });
  }

  function pegarUrl(nome) {
    var chave = (nome || "").toLowerCase().trim();
    if (FOTOS_WR[chave]) return FOTOS_WR[chave];
    if (MAPA_WIKI_EN[chave] && fila.every(function(x) { return x.chave !== chave; })) {
      fila.push({ chave: chave });
      setTimeout(processarFila, 100);
    }
    if (MAPA_RIOT[chave]) return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[chave];
    return urlWiki(chave) || gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
