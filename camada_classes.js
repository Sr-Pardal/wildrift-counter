window.CAMADA_CLASSES = (function() {
  var MAPA_OFICIAL = {};
  var dominio = ["https://ddragon", "leagueoflegends", "com"].join(".");

  var TRADUCAO = {
    "Fighter": "Lutador",
    "Tank": "Tanque",
    "Mage": "Mago",
    "Assassin": "Assassino",
    "Marksman": "Atirador",
    "Support": "Suporte"
  };

  var EXCECOES_KEY = {
    "K'Sante": "KSante", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", "Kog'Maw": "KogMaw",
    "Vel'Koz": "Velkoz", "Cho'Gath": "Chogath", "Dr. Mundo": "DrMundo", "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", "Nunu e Willump": "Nunu",
    "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Aurelion Sol": "AurelionSol",
    "Jarvan IV": "JarvanIV", "Wukong": "MonkeyKing", "Bardo": "Bard"
  };

  // Busca as tags oficiais da Riot automaticamente e atualiza a tela
  fetch(dominio + "/api/versions.json")
    .then(function(r) { return r.json(); })
    .then(function(versoes) {
      return fetch(dominio + "/cdn/" + versoes[0] + "/data/pt_BR/champion.json");
    })
    .then(function(r) { return r.json(); })
    .then(function(json) {
      var dados = json.data || {};
      Object.keys(dados).forEach(function(k) {
        var c = dados[k];
        var tagsPt = (c.tags || []).map(function(t) { return TRADUCAO[t] || t; });
        // Ajuste fino para suportes de escudo/cura (Lulu, Janna, Karma, Soraka, Nami, Yuumi, Milio)
        if (tagsPt[0] === "Suporte" && tagsPt[1] === "Mago") {
          MAPA_OFICIAL[k] = "Suporte Peel";
        } else {
          MAPA_OFICIAL[k] = tagsPt.join(" / ");
        }
      });
      if (typeof window.atualizarClassesNaTela === "function") {
        window.atualizarClassesNaTela();
      }
    })
    .catch(function() {});

  function obterClasse(nome, fallback) {
    if (nome === "Norra") return "Mago / Suporte";
    var chave = EXCECOES_KEY[nome] || nome.replace(/[^a-zA-Z]/g, "");
    return MAPA_OFICIAL[chave] || fallback || "Versátil";
  }

  return { obter: obterClasse };
})();
