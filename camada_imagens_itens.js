window.CAMADA_IMAGENS_ITENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem("rift_mapa_itens_v6") || "{}"); } catch (e) {}

  var ALIAS_PT = {
    "anel da revelação": "partícula brilhante",
    "botas galvanizadas de aço": "botas galvanizadas de aço",
    "passos de mercúrio": "passos de mercúrio",
    "botas ionianas da lucidez": "botas ionianas da lucidez",
    "grevas do berserker": "grevas do berserker",
    "botas da velocidade": "botas",
    "faísca cintilante": "brasas de bami",
    "punho de jaurim": "punho de jaurim",
    "manto da meia-noite": "véu da banshee",
    "garra de na'shor": "dente de na'shor",
    "ametista do vazio": "joia da ruína",
    "adagas rápidas navori": "celeridade de navori"
  };

  var WIKI_WR = {
    "tridente da oceânide": "Oceanid's_Trident",
    "manto da aurora": "Dawnshroud",
    "eco harmônico": "Harmonic_Echo",
    "armadilha de yordle": "Yordle_Trap",
    "duplaguarda de amaranto": "Amaranth's_Twinguard",
    "coroa calcinante": "Searing_Crown",
    "orbe do infinito": "Infinity_Orb",
    "botas do dinamismo": "Boots_of_Dynamism",
    "botas de mana": "Boots_of_Mana",
    "passos imortais": "Immortal_Treads",
    "botas esmaga-armaduras": "Armor_Boots",
    "dardos de caça-demônios": "Demonhunter_Darts",
    "hexótica c44": "Magnetic_Blaster",
    "proteção glacial": "Glacial_Shroud",
    "anel da revelação": "Glowing_Mote",
    "faísca cintilante": "Glowing_Ember",
    "punho de jaurim": "Jaurim's_Fist",
    "manto da meia-noite": "Mantle_of_the_Twelfth_Hour",
    "garra de na'shor": "Nashor's_Talon",
    "ametista do vazio": "Void_Amethyst",
    "adagas rápidas navori": "Navori_Quickblades"
  };

  var PRONTAS_WR = {};
  var fila = [];
  var rodando = 0;

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function aplicarNoDom(chave, url) {
    document.querySelectorAll("img[data-item-key='" + chave.replace(/'/g, "\\'") + "']").forEach(function(el) {
      el.referrerPolicy = "no-referrer";
      el.src = url;
    });
  }

  function processarFila() {
    if (rodando >= 1 || fila.length === 0) return;
    var item = fila.shift();
    if (PRONTAS_WR[item.chave]) { aplicarNoDom(item.chave, PRONTAS_WR[item.chave]); return processarFila(); }

    var en = WIKI_WR[item.chave];
    if (!en) return processarFila();

    rodando++;
    var dest = wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(en + "_item.png");
    var teste = new Image();
    teste.referrerPolicy = "no-referrer";
    teste.onload = function() {
      PRONTAS_WR[item.chave] = dest;
      aplicarNoDom(item.chave, dest);
      rodando--;
      setTimeout(processarFila, 350);
    };
    teste.onerror = function() {
      rodando--;
      setTimeout(processarFila, 450);
    };
    teste.src = dest;
  }

  function pegarUrl(nome) {
    var chave = (nome || "").toLowerCase().trim();
    if (PRONTAS_WR[chave]) return PRONTAS_WR[chave];

    if (WIKI_WR[chave] && fila.every(function(x) { return x.chave !== chave; })) {
      fila.push({ chave: chave });
      setTimeout(processarFila, 100);
    }

    var buscaRiot = ALIAS_PT[chave] || chave;
    if (MAPA_RIOT[buscaRiot]) {
      return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[buscaRiot];
    }

    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
