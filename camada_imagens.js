window.CAMADA_IMAGENS = (function() {
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var cdragonHost = ["https://raw", "communitydragon", "org"].join(".");
  var EXCECOES = { "Bardo": "Bard", "Nunu e Willump": "Nunu" };
  var IDS = {
    "Wukong": 62, "Lee Sin": 64, "Master Yi": 11, "Miss Fortune": 21,
    "Twisted Fate": 4, "Xin Zhao": 5, "Jarvan IV": 59, "Aurelion Sol": 136,
    "Dr. Mundo": 36, "K'Sante": 897, "Kai'Sa": 145, "Kha'Zix": 121,
    "Kog'Maw": 96, "Vel'Koz": 161, "Cho'Gath": 31
  };

  function urlWiki(nome) {
    var base = (EXCECOES[nome] || nome).replace(/ /g, "_");
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(base + "_OriginalSquare_WR.png");
  }

  function gerarFallback(nome) {
    var ini = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#1e293b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function enfileirar(img, nome) {
    img.loading = "lazy";
    img.src = urlWiki(nome);
    img.onerror = function() {
      if (!img.dataset.retry) {
        img.dataset.retry = "1";
        setTimeout(function() { img.src = urlWiki(nome) + "?r=1"; }, 1200);
      } else if (IDS[nome]) {
        img.onerror = function() { img.src = gerarFallback(nome); };
        img.src = cdragonHost + "/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/" + IDS[nome] + ".png";
      } else {
        img.src = gerarFallback(nome);
      }
    };
  }

  // Pré-carrega em lotes lentos (3 a cada 1.2s) para o navegador guardar no cache HTTP sem dar erro 429
  function preCarregarNativo(lista) {
    var idx = 0;
    function lote() {
      for (var i = 0; i < 3 && idx < lista.length; i++, idx++) {
        var imgCache = new Image();
        imgCache.src = urlWiki(lista[idx].nome);
      }
      if (idx < lista.length) setTimeout(lote, 1200);
    }
    setTimeout(lote, 1500);
  }

  return {
    url: urlWiki,
    fallback: gerarFallback,
    enfileirar: enfileirar,
    coletarTodos: preCarregarNativo,
    limparFila: function() {}
  };
})();
