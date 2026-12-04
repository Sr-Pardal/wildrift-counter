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
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><rect width='64' height='64' rx='8' fill='#132238' stroke='#f59e0b' stroke-width='2'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='22' font-weight='bold'>" + txt + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function carregar(campeao) {
    var id = idRiot(campeao);
    if (!id) return;

    fetch(ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/champion/" + id + ".json")
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(json) {
        var d = json && json.data && json.data[id];
        if (!d) return;

        var listaUrls = [
          d.passive ? ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + d.passive.image.full : "",
          d.spells && d.spells[0] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[0].image.full : "",
          d.spells && d.spells[1] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[1].image.full : "",
          d.spells && d.spells[2] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[2].image.full : "",
          d.spells && d.spells[3] ? ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[3].image.full : ""
        ];

        // Localiza a caixa da "FICHA COMPLETA DE HABILIDADES" e preenche os 5 <img> na ordem
        var titulos = Array.from(document.querySelectorAll("h1, h2, h3, h4, div, span"));
        var cabecalho = titulos.find(function(el) {
          return el.children.length === 0 && (el.textContent || "").indexOf("FICHA COMPLETA DE HABILIDADES") !== -1;
        });

        var secaoSkills = cabecalho ? (cabecalho.closest("section, .card, div[style*='background']") || cabecalho.parentElement.parentElement) : document.body;
        var imgsSkills = Array.from(secaoSkills.querySelectorAll("img")).filter(function(img) {
          return img.width >= 30 && img.width <= 80;
        });

        imgsSkills.slice(0, 5).forEach(function(img, idx) {
          if (listaUrls[idx]) {
            img.referrerPolicy = "no-referrer";
            img.onerror = function() { this.onerror = null; this.src = fallbackSkill(["P", "Q", "W", "E", "R"][idx]); };
            img.src = listaUrls[idx];
          }
        });
      })
      .catch(function() {});
  }

  return {
    carregar: carregar,
    aplicar: function(img, c) { carregar(c); },
    fallback: fallbackSkill
  };
})();
