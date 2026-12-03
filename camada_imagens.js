window.CAMADA_IMAGENS = (function() {
  var versaoRiot = "15.24.1";
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");

  var EXCLUSIVOS_WR = ["Norra", "Yunara"];

  var EXCECOES_RIOT = {
    "K'Sante": "KSante", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", "Kog'Maw": "KogMaw",
    "Vel'Koz": "Velkoz", "Cho'Gath": "Chogath", "Dr. Mundo": "DrMundo", "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", "Nunu e Willump": "Nunu",
    "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Aurelion Sol": "AurelionSol",
    "Jarvan IV": "JarvanIV", "Wukong": "MonkeyKing", "Bardo": "Bard"
  };

  fetch(ddragonHost + "/api/versions.json")
    .then(function(r) { return r.json(); })
    .then(function(v) { if (v && v[0]) versaoRiot = v[0]; })
    .catch(function() {});

  function urlWiki(nome) {
    var base = nome.replace(/ /g, "_");
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(base + "_OriginalSquare_WR.png");
  }

  function urlRiot(nome) {
    if (EXCLUSIVOS_WR.indexOf(nome) !== -1) return urlWiki(nome);
    var chave = EXCECOES_RIOT[nome] || nome.replace(/[^a-zA-Z]/g, "");
    return ddragonHost + "/cdn/" + versaoRiot + "/img/champion/" + chave + ".png";
  }

  function gerarFallback(nome) {
    var ini = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#1e293b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function enfileirar(img, nome) {
    img.src = urlRiot(nome);
    img.onerror = function() {
      if (img.src.indexOf("wiki.") === -1 && !img.dataset.tentouWiki) {
        img.dataset.tentouWiki = "1";
        img.src = urlWiki(nome);
      } else {
        img.onerror = null;
        img.src = gerarFallback(nome);
      }
    };
  }

  return {
    url: urlRiot,
    fallback: gerarFallback,
    enfileirar: enfileirar,
    coletarTodos: function() {},
    limparFila: function() {}
  };
})();
