window.CAMADA_IMAGENS_ITENS = (function() {
  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function pegarUrl(nome) {
    var db = window.DADOS_WR_ITENS || {};
    if (db[nome] && db[nome].img) return db[nome].img;

    var alvo = (nome || "").toLowerCase().trim();
    var k = Object.keys(db).find(function(x) { return x.toLowerCase().trim() === alvo; });
    if (k && db[k].img) return db[k].img;

    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
