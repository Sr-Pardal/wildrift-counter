window.CAMADA_IMAGENS_SKILLS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_ID_RIOT = {
    "bardo": "Bard", "wukong": "MonkeyKing", "nunu & willump": "Nunu",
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

  function aplicarSkill(imgEl, campeao, tecla) {
    if (!imgEl) return;
    var t = (tecla || "P").toLowerCase();
    if (t === "1") t = "q";
    if (t === "2") t = "w";
    if (t === "3") t = "e";
    if (t === "4" || t === "ult") t = "r";
    var chaveApi = (t === "p") ? "passive" : t;

    imgEl.src = fallbackSkill(t);

    // 1. Tenta buscar direto da API oficial do Wild Rift
    if (window.API_WILDRIFT && window.API_WILDRIFT.buscarCampeao) {
      window.API_WILDRIFT.buscarCampeao(campeao).then(function(dados) {
        if (dados && dados.abilities && dados.abilities[chaveApi] && dados.abilities[chaveApi].icon_url) {
          imgEl.src = dados.abilities[chaveApi].icon_url;
          imgEl.title = dados.abilities[chaveApi].name + ": " + dados.abilities[chaveApi].description;
          return;
        }
        usarReservaRiot(imgEl, campeao, t);
      }).catch(function() {
        usarReservaRiot(imgEl, campeao, t);
      });
    } else {
      usarReservaRiot(imgEl, campeao, t);
    }
  }

  function usarReservaRiot(imgEl, campeao, t) {
    var id = idRiot(campeao);
    if (!id) return;
    fetch(ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/champion/" + id + ".json")
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(json) {
        var d = json && json.data && json.data[id];
        if (!d) return;
        if (t === "p" && d.passive) imgEl.src = ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + d.passive.image.full;
        else {
          var idx = { q: 0, w: 1, e: 2, r: 3 }[t];
          if (d.spells && d.spells[idx]) imgEl.src = ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[idx].image.full;
        }
      }).catch(function() {});
  }

  return { aplicar: aplicarSkill, fallback: fallbackSkill };
})();
