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

  function aplicar(imgEl, campeao, tecla) {
    if (!imgEl) return;
    var t = String(tecla || "P").toUpperCase();
    imgEl.src = fallbackSkill(t);
    buscarDadosRiot(campeao, function(d) {
      if (!d) return;
      if (t === "P" && d.passive) {
        imgEl.src = ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + d.passive.image.full;
      } else {
        var idx = { Q: 0, "1": 0, W: 1, "2": 1, E: 2, "3": 2, R: 3, "4": 3 }[t];
        if (idx !== undefined && d.spells && d.spells[idx]) {
          imgEl.src = ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + d.spells[idx].image.full;
        }
      }
    });
  }

  function renderizar(containerEl, campeao) {
    if (!containerEl) return;
    buscarDadosRiot(campeao, function(d) {
      if (!d) return;
      var lista = [
        { label: "P", name: d.passive.name, desc: d.passive.description, img: ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + d.passive.image.full }
      ].concat(d.spells.map(function(s, i) {
        return {
          label: ["1 (Q)", "2 (W)", "3 (E)", "ULT (R)"][i],
          name: s.name,
          desc: s.description,
          img: ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + s.image.full
        };
      }));

      var ativo = 0;
      function desenhar() {
        var sk = lista[ativo];
        containerEl.innerHTML =
          "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;'>" +
          lista.map(function(it, idx) {
            var on = idx === ativo;
            return "<div data-sk='" + idx + "' style='cursor:pointer;text-align:center;padding:6px;border-radius:8px;background:" + (on ? "#1e293b" : "#09111e") + ";border:" + (on ? "2px solid #f59e0b" : "1px solid #1e293b") + ";width:68px;'>" +
              "<img src='" + it.img + "' style='width:42px;height:42px;border-radius:6px;display:block;margin:0 auto 4px;'>" +
              "<div style='font-size:0.68rem;font-weight:800;color:" + (on ? "#f59e0b" : "#cbd5e1") + ";'>" + it.label + "</div></div>";
          }).join("") + "</div>" +
          "<div style='background:#09111e;border:1px solid #1e293b;border-radius:8px;padding:12px;color:#e2e8f0;font-size:0.82rem;line-height:1.45;'>" +
          "<div style='color:#f59e0b;font-weight:800;margin-bottom:4px;'>" + sk.name + "</div>" +
          "<div>" + sk.desc + "</div></div>";

        containerEl.querySelectorAll("[data-sk]").forEach(function(b) {
          b.onclick = function() { ativo = Number(this.getAttribute("data-sk")); desenhar(); };
        });
      }
      desenhar();
    });
  }

  return {
    aplicar: aplicar,
    enfileirar: aplicar,
    urlSkill: function() { return ""; },
    renderizar: renderizar,
    fallback: fallbackSkill
  };
})();
