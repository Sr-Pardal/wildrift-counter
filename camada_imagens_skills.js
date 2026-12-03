window.CAMADA_IMAGENS_SKILLS = (function() {
  var ddragon = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var ver = localStorage.getItem("rift_versao_riot") || "16.23.1";
  var CACHE = {};

  var EXCECOES = {
    "K'Sante": "KSante", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", "Kog'Maw": "KogMaw",
    "Vel'Koz": "Velkoz", "Cho'Gath": "Chogath", "Dr. Mundo": "DrMundo", "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", "Nunu e Willump": "Nunu",
    "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Aurelion Sol": "AurelionSol",
    "Jarvan IV": "JarvanIV", "Wukong": "MonkeyKing", "Bardo": "Bard"
  };

  function carregar(nome, callback) {
    if (CACHE[nome]) return callback(CACHE[nome]);
    if (nome === "Norra" || nome === "Yunara") return callback({});

    var chave = EXCECOES[nome] || nome.replace(/[^a-zA-Z]/g, "");
    fetch(ddragon + "/cdn/" + ver + "/data/pt_BR/champion/" + chave + ".json")
      .then(function(r) { return r.json(); })
      .then(function(json) {
        var c = json.data[chave];
        var res = {};
        if (c.passive && c.passive.image) {
          res.PASSIVE = ddragon + "/cdn/" + ver + "/img/passive/" + c.passive.image.full;
        }
        var teclas = ["Q", "W", "E", "R"];
        (c.spells || []).forEach(function(sp, idx) {
          if (teclas[idx] && sp.image) {
            res[teclas[idx]] = ddragon + "/cdn/" + ver + "/img/spell/" + sp.image.full;
          }
        });
        CACHE[nome] = res;
        callback(res);
      })
      .catch(function() { callback({}); });
  }

  return { carregar: carregar };
})();
