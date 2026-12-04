window.CAMADA_IMAGENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_ID_RIOT = {
    "bardo": "Bard", "wukong": "MonkeyKing", "nunu & willump": "Nunu",
    "dr. mundo": "DrMundo", "aurelion sol": "AurelionSol", "lee sin": "LeeSin",
    "master yi": "MasterYi", "miss fortune": "MissFortune", "twisted fate": "TwistedFate",
    "xin zhao": "XinZhao", "jarvan iv": "JarvanIV", "kai'sa": "Kaisa",
    "kha'zix": "Khazix", "vel'koz": "Velkoz", "cho'gath": "Chogath",
    "kog'maw": "KogMaw", "rek'sai": "RekSai", "bel'veth": "Belveth",
    "k'sante": "KSante", "renata glasc": "Renata"
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function idRiot(nome) {
    var low = String(nome || "").toLowerCase().trim();
    if (MAPA_ID_RIOT[low]) return MAPA_ID_RIOT[low];
    return String(nome || "").replace(/[^a-zA-Z0-9]/g, "");
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='44' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function pegarUrlCampeao(nome) {
    // 1. Verifica se a API oficial do Wild Rift ja carregou a imagem HD deste campeao
    if (window.API_WILDRIFT && window.API_WILDRIFT.headers && window.API_WILDRIFT.headers.length) {
      var alvo = norm(nome);
      var achado = window.API_WILDRIFT.headers.find(function(h) { return norm(h.name) === alvo; });
      if (achado && achado.image_url) return achado.image_url;
    }

    // 2. Carregamento imediato via Data Dragon da Riot
    var id = idRiot(nome);
    return id ? (ddragonHost + "/cdn/" + versaoRiot + "/img/champion/" + id + ".png") : gerarFallback(nome);
  }

  function enfileirar(imgEl, nome) {
    if (!imgEl) return;
    imgEl.setAttribute("data-champ", nome);
    imgEl.onerror = function() {
      this.onerror = null;
      this.src = gerarFallback(nome);
    };
    imgEl.src = pegarUrlCampeao(nome);
  }

  return {
    urlCampeao: pegarUrlCampeao,
    campeao: pegarUrlCampeao,
    enfileirar: enfileirar,
    fallback: gerarFallback
  };
})();
