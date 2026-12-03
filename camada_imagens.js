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

  var fila = [];
  var ativas = 0;
  var MAX_SIMULTANEAS = 3;
  var PAUSA_MS = 250;

  function urlWiki(nome) {
    var base = (EXCECOES[nome] || nome).replace(/ /g, "_");
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(base + "_OriginalSquare_WR.png");
  }

  function gerarFallback(nome) {
    var ini = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#1e293b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function processarFila() {
    if (ativas >= MAX_SIMULTANEAS || fila.length === 0) return;

    var item = fila.shift();
    if (!document.body.contains(item.img)) {
      processarFila();
      return;
    }

    ativas++;
    var destino = urlWiki(item.nome) + (item.retry ? "?r=" + item.retry : "");

    item.img.onload = function() {
      ativas--;
      setTimeout(processarFila, PAUSA_MS);
    };

    item.img.onerror = function() {
      ativas--;
      if (!item.retry) {
        item.retry = 1;
        setTimeout(function() {
          fila.push(item);
          processarFila();
        }, 2000);
      } else if (IDS[item.nome]) {
        item.img.onerror = function() { item.img.src = gerarFallback(item.nome); };
        item.img.src = cdragonHost + "/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/" + IDS[item.nome] + ".png";
      } else {
        item.img.src = gerarFallback(item.nome);
      }
      setTimeout(processarFila, PAUSA_MS);
    };

    item.img.src = destino;
  }

  function enfileirar(img, nome) {
    img.src = gerarFallback(nome);
    fila.push({ img: img, nome: nome, retry: 0 });
    processarFila();
  }

  function limparFila() {
    fila = [];
  }

  return {
    url: urlWiki,
    fallback: gerarFallback,
    enfileirar: enfileirar,
    limparFila: limparFila
  };
})();
