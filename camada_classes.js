window.CAMADA_CLASSES = (function() {
  var CACHE_KEY = "rift_classes_cache_v1";
  var SALVO = {};
  try { SALVO = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (e) {}

  var MAPA_OFICIAL = SALVO.classes || {};
  var MAPA_INFO = SALVO.info || {};
  var dominio = ["https://ddragon", "leagueoflegends", "com"].join(".");

  var TRADUCAO = { "Fighter": "Lutador", "Tank": "Tanque", "Mage": "Mago", "Assassin": "Assassino", "Marksman": "Atirador", "Support": "Suporte" };
  var EXCECOES = { "K'Sante": "KSante", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", "Kog'Maw": "KogMaw", "Vel'Koz": "Velkoz", "Cho'Gath": "Chogath", "Dr. Mundo": "DrMundo", "Lee Sin": "LeeSin", "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", "Nunu e Willump": "Nunu", "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Aurelion Sol": "AurelionSol", "Jarvan IV": "JarvanIV", "Wukong": "MonkeyKing", "Bardo": "Bard" };

  fetch(dominio + "/api/versions.json")
    .then(function(r) { return r.json(); })
    .then(function(v) { return fetch(dominio + "/cdn/" + v[0] + "/data/pt_BR/champion.json"); })
    .then(function(r) { return r.json(); })
    .then(function(json) {
      var dados = json.data || {};
      Object.keys(dados).forEach(function(k) {
        var c = dados[k];
        var pt = (c.tags || []).map(function(t) { return TRADUCAO[t] || t; });
        MAPA_OFICIAL[k] = (pt[0] === "Suporte" && pt[1] === "Mago") ? "Suporte Peel" : pt.join(" / ");
        var info = c.info || {};
        var tOf = [];
        if (info.attack >= 7) tOf.push("dano_fisico");
        if (info.magic >= 6) tOf.push("dano_magico");
        if (info.defense >= 6) tOf.push("tanque_frontline");
        MAPA_INFO[k] = tOf;
      });
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ classes: MAPA_OFICIAL, info: MAPA_INFO })); } catch (e) {}
      if (typeof window.atualizarClassesNaTela === "function") window.atualizarClassesNaTela();
    }).catch(function() {});

  function chaveOficial(nome) { return EXCECOES[nome] || nome.replace(/[^a-zA-Z]/g, ""); }

  function obterClasse(nome, fallback) {
    if (nome === "Norra") return "Mago / Suporte";
    return MAPA_OFICIAL[chaveOficial(nome)] || fallback || "Versátil";
  }

  function obterTagsOficiais(nome, tagsTexto) {
    if (nome === "Norra") return ["dano_magico", "escudo", "controle_grupo"];
    var comb = (MAPA_INFO[chaveOficial(nome)] || []).slice();
    var extras = ["critico", "dano_real", "dano_vida_max", "cura_alta", "escudo", "controle_grupo", "mobilidade_burst", "dano_magico_por_armadura", "ult_dano_magico", "rouba_status"];
    (tagsTexto || []).forEach(function(t) { if (extras.indexOf(t) !== -1 && comb.indexOf(t) === -1) comb.push(t); });
    return comb.length > 0 ? comb : (tagsTexto || []);
  }

  return { obter: obterClasse, tags: obterTagsOficiais };
})();
