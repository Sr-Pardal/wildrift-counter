window.CAMADA_IMAGENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_ID_RIOT = {
    "bardo": "Bard", "wukong": "MonkeyKing",
    "nunu & willump": "Nunu", "nunu e willump": "Nunu",
    "dr. mundo": "DrMundo", "aurelion sol": "AurelionSol", "lee sin": "LeeSin",
    "master yi": "MasterYi", "miss fortune": "MissFortune", "twisted fate": "TwistedFate",
    "xin zhao": "XinZhao", "jarvan iv": "JarvanIV", "kai'sa": "Kaisa",
    "kha'zix": "Khazix", "vel'koz": "Velkoz", "cho'gath": "Chogath",
    "kog'maw": "KogMaw", "rek'sai": "RekSai", "bel'veth": "Belveth",
    "k'sante": "KSante", "renata glasc": "Renata"
  };

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='44' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function urlRiot(nome) {
    var low = String(nome || "").toLowerCase().trim();
    var id = MAPA_ID_RIOT[low] || String(nome || "").replace(/[^a-zA-Z0-9]/g, "");
    return id ? (ddragonHost + "/cdn/" + versaoRiot + "/img/champion/" + id + ".png") : gerarFallback(nome);
  }

  function pegarUrlCampeao(nome) {
    if (window.CAMADA_DADOS_WR && window.CAMADA_DADOS_WR.imgCampeao) {
      var u = window.CAMADA_DADOS_WR.imgCampeao(nome);
      if (u) return u;
    }
    return urlRiot(nome);
  }

  function enfileirar(imgEl, nome) {
    if (!imgEl) return;
    imgEl.referrerPolicy = "no-referrer";
    imgEl.onerror = function() {
      this.onerror = null;
      this.src = urlRiot(nome);
    };
    imgEl.src = pegarUrlCampeao(nome);
  }

  return {
    url: pegarUrlCampeao,
    urlCampeao: pegarUrlCampeao,
    campeao: pegarUrlCampeao,
    enfileirar: enfileirar,
    fallback: gerarFallback
  };
})();
