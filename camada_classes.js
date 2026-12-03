window.CAMADA_CLASSES = (function() {
  var MAPA_OFICIAL = {};
  var MAPA_INFO = {};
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

        if (tagsPt[0] === "Suporte" && tagsPt[1] === "Mago") {
          MAPA_OFICIAL[k] = "Suporte Peel";
        } else {
          MAPA_OFICIAL[k] = tagsPt.join(" / ");
        }

        // Extrai os atributos oficiais (0 a 10) de Ataque, Magia e Defesa
        var info = c.info || {};
        var tagsOficiais = [];
        if (info.attack >= 7) tagsOficiais.push("dano_fisico");
        if (info.magic >= 6) tagsOficiais.push("dano_magico");
        if (info.defense >= 6) tagsOficiais.push("tanque_frontline");
        MAPA_INFO[k] = tagsOficiais;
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

  function obterTagsOficiais(nome, tagsTexto) {
    if (nome === "Norra") return ["dano_magico", "escudo", "controle_grupo"];
    var chave = EXCECOES_KEY[nome] || nome.replace(/[^a-zA-Z]/g, "");
    var oficiais = MAPA_INFO[chave] || [];

    // Combina os atributos oficiais da Riot com as mecanicas especificas do campeoes.txt
    var combinadas = oficiais.slice();
    var extrasPermitidos = ["critico", "dano_real", "dano_vida_max", "cura_alta", "escudo", "controle_grupo", "mobilidade_burst", "dano_magico_por_armadura", "ult_dano_magico", "rouba_status"];

    (tagsTexto || []).forEach(function(t) {
      if (extrasPermitidos.indexOf(t) !== -1 && combinadas.indexOf(t) === -1) {
        combinadas.push(t);
      }
    });

    return combinadas.length > 0 ? combinadas : (tagsTexto || []);
  }

  return {
    obter: obterClasse,
    tags: obterTagsOficiais
  };
})();
