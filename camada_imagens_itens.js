window.CAMADA_IMAGENS_ITENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";
  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem("rift_mapa_itens_v6") || "{}"); } catch (e) {}

  var PT_PARA_EN = {
    "orbe do infinito": "Infinity Orb",
    "tridente da oceânide": "Oceanid's Trident",
    "manto da aurora": "Dawnshroud",
    "eco harmônico": "Harmonic Echo",
    "armadilha de yordle": "Yordle Trap",
    "duplaguarda de amaranto": "Amaranth's Twinguard",
    "coroa calcinante": "Searing Crown",
    "botas do dinamismo": "Boots of Dynamism",
    "botas de mana": "Boots of Mana",
    "botas esmaga-armaduras": "Plated Steelcaps",
    "passos imortais": "Mercury's Treads",
    "dardos de caça-demônios": "Demonhunter Darts",
    "hexótica c44": "Magnetic Blaster",
    "proteção glacial": "Glacial Shroud",
    "anel da revelação": "Ring of Revelation",
    "faísca cintilante": "Bami's Cinder",
    "punho de jaurim": "Jaurim's Fist",
    "manto da meia-noite": "Mantle of the Twelfth Hour",
    "adagas rápidas navori": "Navori Quickblades",
    "égide de fogo solar": "Sunfire Aegis",
    "mandato imperial": "Imperial Mandate",
    "cajado aquafluxo": "Staff of Flowing Water",
    "convergência de zeke": "Zeke's Convergence",
    "turíbulo ardente": "Ardent Censer",
    "hino bélico de shurelya": "Shurelya's Battlesong",
    "foice espectral": "Spectral Sickle",
    "escudo relicário": "Relic Shield",
    "foice da névoa negra": "Black Mist Scythe",
    "bastião da montanha": "Bulwark of the Mountain",
    "medalhão dos solari de ferro": "Locket Enchant",
    "placa gargolítica": "Gargoyle Enchant",
    "estase": "Stasis Enchant",
    "redenção": "Redemption Enchant",
    "protocentro": "Protobelt Enchant",
    "mercúrio": "Quicksilver Enchant",
    "teleporte": "Teleport Enchant",
    "glória íntegra": "Glorious Enchant",
    "véu": "Veil Enchant",
    "repulsor": "Repulsor Enchant",
    "magnetron": "Magnetron Enchant"
  };

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function buscarNoBancoLocal(nomePt) {
    var db = window.DADOS_WR_ITENS || {};
    var chave = (nomePt || "").toLowerCase().trim();
    var nomeEn = PT_PARA_EN[chave] || nomePt;

    var achado = db[nomeEn] || db[nomePt];
    if (!achado) {
      var alvoLow = nomeEn.toLowerCase();
      var k = Object.keys(db).find(function(x) { return x.toLowerCase() === alvoLow; });
      if (k) achado = db[k];
    }
    return (achado && achado.img) ? achado.img : "";
  }

  function pegarUrl(nome) {
    var localImg = buscarNoBancoLocal(nome);
    if (localImg) return localImg;

    var chave = (nome || "").toLowerCase().trim();
    if (MAPA_RIOT[chave]) {
      return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[chave];
    }
    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
