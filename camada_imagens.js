window.CAMADA_IMAGENS = (function() {
  var ALIAS_NOMES = {
    "nunu & willump": "nunu",
    "wukong": "wukong",
    "bardo": "bard"
  };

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

  function buscarNoMapa(mapa, nome) {
    if (!mapa) return "";
    if (mapa[nome]) return typeof mapa[nome] === "string" ? mapa[nome] : (mapa[nome].img || "");

    var low = String(nome || "").toLowerCase().trim();
    var alias = ALIAS_NOMES[low] || low;
    var alvo = norm(alias);

    var keys = Object.keys(mapa);
    for (var i = 0; i < keys.length; i++) {
      if (norm(keys[i]) === alvo) {
        var val = mapa[keys[i]];
        return typeof val === "string" ? val : (val.img || "");
      }
    }
    return "";
  }

  function pegarUrlCampeao(nome) {
    // 1. Prioridade maxima: imagens_campeoes_hd.js
    var hd = buscarNoMapa(window.IMAGENS_CAMPEOES_HD, nome);
    if (hd) return hd;

    // 2. Reserva local: dados_campeoes.js
    var local = buscarNoMapa(window.DADOS_WR_CAMPEOES, nome);
    if (local) return local;

    return gerarFallback(nome);
  }

  function enfileirar(imgEl, nome) {
    if (!imgEl) return;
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
