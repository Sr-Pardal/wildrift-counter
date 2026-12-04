window.CAMADA_IMAGENS_SKILLS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_ID_RIOT = {
    "bardo": "Bard", "wukong": "MonkeyKing",
    "nunu & willump": "Nunu", "nunu e willump": "Nunu",
    "dr. mundo": "DrMundo", "aurelion sol": "AurelionSol", "lee sin": "LeeSin",
    "master yi": "MasterYi", "miss fortune": "MissFortune", "twisted fate": "TwistedFate",
    "xin zhao": "XinZhao", "jarvan iv": "JarvanIV", "kai'sa": "Kaisa",
    "kha'zix": "Khazix", "vel'koz": "Velkoz", "cho'gath": "Chogath",
    "kog'maw": "KogMaw", "rek'sai": "RekSai", "bel'veth": "Belveth",
    "k'sante": "KSante", "renata glasc": "Renata"
  };

  function idRiot(nome) {
    var low = String(nome || "").toLowerCase().trim();
    if (MAPA_ID_RIOT[low]) return MAPA_ID_RIOT[low];
    return String(nome || "").replace(/[^a-zA-Z0-9]/g, "");
  }

  function fallbackSkill(tecla) {
    var txt = (tecla || "SK").toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><rect width='64' height='64' rx='8' fill='#132238' stroke='#38bdf8' stroke-width='2'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#38bdf8' font-family='sans-serif' font-size='22' font-weight='bold'>" + txt + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function buscarDadosRiot(campeao, cb) {
    var id = idRiot(campeao);
    if (!id) return cb(null);
    fetch(ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/champion/" + id + ".json")
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(json) { cb(json && json.data ? json.data[id] : null); })
      .catch(function() { cb(null); });
  }

  function carregar(campeao) {
    buscarDadosRiot(campeao, function(d) {
      if (!d) return;
      var urls = {
        P: d.passive ? ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + d.passive.image.full : "",
        Q: d.spells && d.spells[0] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[0].image.full : "",
        W: d.spells && d.spells[1] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[1].image.full : "",
        E: d.spells && d.spells[2] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[2].image.full : "",
        R: d.spells && d.spells[3] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[3].image.full : ""
      };

      document.querySelectorAll("[data-skill-icon], .skill-icon, #ficha-skills img").forEach(function(img) {
        var tecla = (img.getAttribute("data-skill-icon") || img.getAttribute("data-tecla") || img.alt || "").toUpperCase();
        if (tecla === "1") tecla = "Q";
        if (tecla === "2") tecla = "W";
        if (tecla === "3") tecla = "E";
        if (tecla === "4" || tecla === "ULT") tecla = "R";
        if (urls[tecla]) {
          img.referrerPolicy = "no-referrer";
          img.src = urls[tecla];
        }
      });
    });
  }

  return {
    carregar: carregar,
    aplicar: function(img, c, t) { carregar(c); },
    fallback: fallbackSkill
  };
})();

