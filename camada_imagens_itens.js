window.CAMADA_IMAGENS_ITENS = (function() {
  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function pegarUrl(nome) {
    if (window.CAMADA_DADOS_WR && window.CAMADA_DADOS_WR.imgItem) {
      var uJson = window.CAMADA_DADOS_WR.imgItem(nome);
      if (uJson) return uJson;
    }

    var db = window.DADOS_WR_ITENS || {};
    var inv = (window.CAMADA_ITENS && window.CAMADA_ITENS.mapaEn) ? window.CAMADA_ITENS.mapaEn() : {};
    var alvo = (nome || "").toLowerCase().trim();
    var nomeEn = inv[alvo] || nome;

    if (db[nomeEn] && db[nomeEn].img) return db[nomeEn].img;
    var k = Object.keys(db).find(function(x) { return x.toLowerCase().trim() === nomeEn.toLowerCase(); });
    if (k && db[k].img) return db[k].img;

    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
