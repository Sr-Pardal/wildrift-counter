window.CAMADA_IMAGENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var EXCLUSIVOS_WR = ["Norra", "Yunara"];
  var EXCECOES_WIKI = { "Bardo": "Bard", "Nunu e Willump": "Nunu" };
  var EXCECOES_RIOT = {
    "K'Sante": "KSante", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", "Kog'Maw": "KogMaw",
    "Vel'Koz": "Velkoz", "Cho'Gath": "Chogath", "Dr. Mundo": "DrMundo", "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", "Nunu e Willump": "Nunu",
    "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Aurelion Sol": "AurelionSol",
    "Jarvan IV": "JarvanIV", "Wukong": "MonkeyKing", "Bardo": "Bard"
  };

  var FOTOS_WR_PRONTAS = {};
  var filaWiki = [];
  var rodandoWiki = 0;

  function urlWiki(nome) {
    var base = (EXCECOES_WIKI[nome] || nome).replace(/ /g, "_");
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(base + "_OriginalSquare_WR.png");
  }

  function urlRiot(nome) {
    if (FOTOS_WR_PRONTAS[nome]) return FOTOS_WR_PRONTAS[nome];
    if (EXCLUSIVOS_WR.indexOf(nome) !== -1) return urlWiki(nome);
    var chave = EXCECOES_RIOT[nome] || nome.replace(/[^a-zA-Z]/g, "");
    return ddragonHost + "/cdn/" + versaoRiot + "/img/champion/" + chave + ".png";
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#1e293b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function processarUpgradeWiki() {
    if (rodandoWiki >= 2 || filaWiki.length === 0) return;

    var item = filaWiki.shift();
    if (FOTOS_WR_PRONTAS[item.nome]) {
      item.img.src = FOTOS_WR_PRONTAS[item.nome];
      processarUpgradeWiki();
      return;
    }

    rodandoWiki++;
    var destinoWR = urlWiki(item.nome);
    var preLoader = new Image();

    preLoader.onload = function() {
      FOTOS_WR_PRONTAS[item.nome] = destinoWR;
      item.img.src = destinoWR;
      rodandoWiki--;
      setTimeout(processarUpgradeWiki, 400);
    };

    preLoader.onerror = function() {
      rodandoWiki--;
      setTimeout(processarUpgradeWiki, 600);
    };

    preLoader.src = destinoWR;
  }

  function enfileirar(img, nome) {
    img.setAttribute("data-champ", nome);

    if (FOTOS_WR_PRONTAS[nome]) {
      img.src = FOTOS_WR_PRONTAS[nome];
      return;
    }

    // 1. Abre instantaneamente com a foto da Riot (zero espera e zero icone quebrado)
    img.src = urlRiot(nome);
    img.onerror = function() {
      img.onerror = null;
      img.src = gerarFallback(nome);
    };

    // 2. Agenda a substituicao silenciosa pela arte exclusiva do Wild Rift
    if (EXCLUSIVOS_WR.indexOf(nome) === -1) {
      filaWiki.push({ img: img, nome: nome });
      processarUpgradeWiki();
    }
  }

  return {
    url: urlRiot,
    fallback: gerarFallback,
    enfileirar: enfileirar,
    coletarTodos: function() {},
    limparFila: function() {}
  };
})();
