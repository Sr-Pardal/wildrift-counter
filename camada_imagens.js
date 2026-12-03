window.CAMADA_IMAGENS = (function() {
  // Busca automaticamente a versao mais recente da Riot e ja deixa uma versao atual como garantia
  var versaoAtual = "15.24.1";
  var dominio = ["https://ddragon", "leagueoflegends", "com"].join(".");

  fetch(dominio + "/api/versions.json")
    .then(function(r) { return r.json(); })
    .then(function(v) {
      if (v && v[0]) {
        versaoAtual = v[0];
        // Atualiza imagens ja visiveis na tela caso a versao mude
        var imgs = document.querySelectorAll("img[data-champ]");
        for (var i = 0; i < imgs.length; i++) {
          var nome = imgs[i].getAttribute("data-champ");
          imgs[i].src = pegarUrl(nome);
        }
      }
    })
    .catch(function() {});

  var EXCECOES = {
    "K'Sante": "KSante",
    "Kai'Sa": "Kaisa",
    "Kha'Zix": "Khazix",
    "Kog'Maw": "KogMaw",
    "Vel'Koz": "Velkoz",
    "Cho'Gath": "Chogath",
    "Dr. Mundo": "DrMundo",
    "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi",
    "Miss Fortune": "MissFortune",
    "Nunu e Willump": "Nunu",
    "Twisted Fate": "TwistedFate",
    "Xin Zhao": "XinZhao",
    "Aurelion Sol": "AurelionSol",
    "Jarvan IV": "JarvanIV",
    "Wukong": "MonkeyKing",
    "Bardo": "Bard"
  };

  function pegarUrl(nome) {
    var clean = EXCECOES[nome] || nome.replace(/[^a-zA-Z]/g, "");
    return dominio + "/cdn/" + versaoAtual + "/img/champion/" + clean + ".png";
  }

  // Gera um avatar elegante com as iniciais caso seja um campeao exclusivo mobile sem foto no PC (ex: Norra)
  function gerarAvatarFallback(nome) {
    var iniciais = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'>" +
              "<rect width='128' height='128' fill='#1e293b'/>" +
              "<text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + iniciais + "</text>" +
              "</svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  return {
    url: pegarUrl,
    fallback: gerarAvatarFallback
  };
})();
