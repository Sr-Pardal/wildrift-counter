window.CAMADA_IMAGENS = (function() {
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

  function pegarUrlCampeao(nome) {
    var db = window.DADOS_WR_CAMPEOES || {};
    if (db[nome] && db[nome].img) return db[nome].img;

    var alvo = norm(nome);
    var keys = Object.keys(db);
    for (var i = 0; i < keys.length; i++) {
      if (norm(keys[i]) === alvo && db[keys[i]].img) {
        return db[keys[i]].img;
      }
    }

    return gerarFallback(nome);
  }

  // Mantem compatibilidade com a chamada do index.html aplicando a foto local na hora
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
