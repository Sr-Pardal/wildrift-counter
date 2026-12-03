window.CAMADA_IMAGENS = (function() {
  var host = ["https://wiki", "leagueoflegends", "com"].join(".");
  var basePath = host + "/en-us/Special:FilePath/";

  var EXCECOES_NOME = {
    "Bardo": "Bard",
    "Nunu e Willump": "Nunu"
  };

  function pegarUrl(nome) {
    var nomeWiki = EXCECOES_NOME[nome] || nome;
    var formatado = nomeWiki.replace(/ /g, "_");
    return basePath + encodeURIComponent(formatado + "_OriginalSquare_WR.png");
  }

  function gerarAvatarFallback(nome) {
    var iniciais = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'>" +
              "<rect width='128' height='128' fill='#1e293b'/>" +
              "<text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + iniciais + "</text>" +
              "</svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function carregarIconesSkills(nome, callback) {
    callback({});
  }

  return {
    url: pegarUrl,
    fallback: gerarAvatarFallback,
    skills: carregarIconesSkills
  };
})();
