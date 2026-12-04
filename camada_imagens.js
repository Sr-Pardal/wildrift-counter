window.CAMADA_IMAGENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";
  var CACHE_KEY = "rift_wr_portraits_v1";

  var CACHE_WR = {};
  try { CACHE_WR = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (e) {}

  var MAPA_ID_RIOT = {
    "bardo": "Bard",
    "wukong": "MonkeyKing",
    "nunu & willump": "Nunu",
    "dr. mundo": "DrMundo",
    "aurelion sol": "AurelionSol",
    "lee sin": "LeeSin",
    "master yi": "MasterYi",
    "miss fortune": "MissFortune",
    "twisted fate": "TwistedFate",
    "xin zhao": "XinZhao",
    "jarvan iv": "JarvanIV",
    "kai'sa": "Kaisa",
    "kha'zix": "Khazix",
    "vel'koz": "Velkoz",
    "cho'gath": "Chogath",
    "kog'maw": "KogMaw",
    "rek'sai": "RekSai",
    "bel'veth": "Belveth",
    "k'sante": "KSante",
    "renata glasc": "Renata"
  };

  var WIKI_NOME_EN = {
    "bardo": "Bard",
    "wukong": "Wukong",
    "nunu & willump": "Nunu_&_Willump"
  };

  var filaWiki = [];
  var rodando = false;

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "");
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='44' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function idRiot(nome) {
    var low = String(nome || "").toLowerCase().trim();
    if (MAPA_ID_RIOT[low]) return MAPA_ID_RIOT[low];
    return String(nome || "").replace(/[^a-zA-Z0-9]/g, "");
  }

  function nomeArquivoWiki(nome) {
    var low = String(nome || "").toLowerCase().trim();
    if (WIKI_NOME_EN[low]) return WIKI_NOME_EN[low] + "_WR_Square.png";
    var limpo = String(nome || "").trim().replace(/\s+/g, "_");
    return limpo + "_WR_Square.png";
  }

  function salvarCache() {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(CACHE_WR)); } catch (e) {}
  }

  // Fila gentil: 1 imagem a cada 650ms para nunca tomar bloqueio da Wiki
  function processarFilaWiki() {
    if (rodando || filaWiki.length === 0) return;
    var item = filaWiki.shift();
    var chave = norm(item.nome);

    if (CACHE_WR[chave]) {
      if (item.imgEl && item.imgEl.isConnected) {
        item.imgEl.referrerPolicy = "no-referrer";
        item.imgEl.src = CACHE_WR[chave];
      }
      return setTimeout(processarFilaWiki, 50);
    }

    rodando = true;
    var urlWiki = wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(nomeArquivoWiki(item.nome));
    var teste = new Image();
    teste.referrerPolicy = "no-referrer";

    teste.onload = function() {
      if (teste.naturalWidth > 40) {
        CACHE_WR[chave] = urlWiki;
        salvarCache();
        if (item.imgEl && item.imgEl.isConnected) {
          item.imgEl.referrerPolicy = "no-referrer";
          item.imgEl.src = urlWiki;
        }
      }
      rodando = false;
      setTimeout(processarFilaWiki, 650);
    };

    teste.onerror = function() {
      // Se falhar ou tomar 429, mantem a foto nitida da Riot sem quebrar e espera 1.2s
      rodando = false;
      setTimeout(processarFilaWiki, 1200);
    };

    teste.src = urlWiki;
  }

  function pegarUrlCampeao(nome) {
    var chave = norm(nome);
    if (CACHE_WR[chave]) return CACHE_WR[chave];
    var id = idRiot(nome);
    return id ? (ddragonHost + "/cdn/" + versaoRiot + "/img/champion/" + id + ".png") : gerarFallback(nome);
  }

  function enfileirar(imgEl, nome) {
    if (!imgEl) return;
    var chave = norm(nome);

    // 1. Pinta na hora com cache WR ou foto nitida da Riot (carregamento instantaneo)
    imgEl.referrerPolicy = "no-referrer";
    imgEl.onerror = function() {
      this.onerror = null;
      this.src = gerarFallback(nome);
    };
    imgEl.src = pegarUrlCampeao(nome);

    // 2. Se ainda nao tem a versao bonita do Wild Rift no cache, agenda na fila suave
    if (!CACHE_WR[chave] && filaWiki.every(function(x) { return norm(x.nome) !== chave; })) {
      filaWiki.push({ imgEl: imgEl, nome: nome });
      setTimeout(processarFilaWiki, 300);
    }
  }

  return {
    urlCampeao: pegarUrlCampeao,
    campeao: pegarUrlCampeao,
    enfileirar: enfileirar,
    fallback: gerarFallback
  };
})();
