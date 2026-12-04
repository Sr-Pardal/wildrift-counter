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

  // Preenche o container de habilidades de um campeao selecionado
  function renderizarSkills(containerEl, campeao, onSelectSkill) {
    if (!containerEl) return;
    var ordem = [
      { key: "passive", label: "P" },
      { key: "q", label: "1 (Q)" },
      { key: "w", label: "2 (W)" },
      { key: "e", label: "3 (E)" },
      { key: "r", label: "ULT (R)" }
    ];

    containerEl.innerHTML = "<div style='color:#94a3b8;font-size:0.8rem;'>Carregando habilidades oficiais de " + campeao + "...</div>";

    if (window.API_WILDRIFT && window.API_WILDRIFT.buscarCampeao) {
      window.API_WILDRIFT.buscarCampeao(campeao).then(function(dados) {
        if (!dados || !dados.abilities) return carregarFallbackRiot(containerEl, campeao);

        var ativa = "passive";
        function pintar() {
          var ab = dados.abilities[ativa] || dados.abilities.passive;
          var botoes = ordem.map(function(o) {
            var item = dados.abilities[o.key];
            if (!item) return "";
            var on = ativa === o.key;
            return "<div data-sk-key='" + o.key + "' style='cursor:pointer;text-align:center;padding:6px;border-radius:8px;background:" + (on ? "#1e293b" : "#09111e") + ";border:" + (on ? "2px solid #f59e0b" : "1px solid #1e293b") + ";width:68px;'>" +
              "<img src='" + item.icon_url + "' style='width:42px;height:42px;border-radius:6px;display:block;margin:0 auto 4px;'>" +
              "<div style='font-size:0.68rem;font-weight:800;color:" + (on ? "#f59e0b" : "#cbd5e1") + ";'>" + o.label + "</div></div>";
          }).join("");

          containerEl.innerHTML =
            "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;'>" + botoes + "</div>" +
            "<div style='background:#09111e;border:1px solid #1e293b;border-radius:8px;padding:12px;color:#e2e8f0;font-size:0.82rem;line-height:1.45;'>" +
            "<div style='color:#f59e0b;font-weight:800;margin-bottom:4px;'>" + ab.name + "</div>" +
            "<div>" + ab.description + "</div></div>";

          containerEl.querySelectorAll("[data-sk-key]").forEach(function(b) {
            b.onclick = function() {
              ativa = this.getAttribute("data-sk-key");
              if (onSelectSkill) onSelectSkill(dados.abilities[ativa]);
              pintar();
            };
          });
        }
        pintar();
      }).catch(function() {
        carregarFallbackRiot(containerEl, campeao);
      });
    } else {
      carregarFallbackRiot(containerEl, campeao);
    }
  }

  function carregarFallbackRiot(containerEl, campeao) {
    var id = idRiot(campeao);
    if (!id) return;
    fetch(ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/champion/" + id + ".json")
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(json) {
        var d = json && json.data && json.data[id];
        if (!d) return;
        var lista = [
          { label: "P", name: d.passive.name, desc: d.passive.description, img: ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + d.passive.image.full }
        ].concat(d.spells.map(function(s, i) {
          return { label: ["1 (Q)", "2 (W)", "3 (E)", "ULT (R)"][i], name: s.name, desc: s.description, img: ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + s.image.full };
        }));

        var idxAtivo = 0;
        function pintarRiot() {
          var atual = lista[idxAtivo];
          containerEl.innerHTML =
            "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;'>" +
            lista.map(function(it, idx) {
              var on = idx === idxAtivo;
              return "<div data-r-idx='" + idx + "' style='cursor:pointer;text-align:center;padding:6px;border-radius:8px;background:" + (on ? "#1e293b" : "#09111e") + ";border:" + (on ? "2px solid #f59e0b" : "1px solid #1e293b") + ";width:68px;'>" +
                "<img src='" + it.img + "' style='width:42px;height:42px;border-radius:6px;display:block;margin:0 auto 4px;'>" +
                "<div style='font-size:0.68rem;font-weight:800;color:" + (on ? "#f59e0b" : "#cbd5e1") + ";'>" + it.label + "</div></div>";
            }).join("") + "</div>" +
            "<div style='background:#09111e;border:1px solid #1e293b;border-radius:8px;padding:12px;color:#e2e8f0;font-size:0.82rem;line-height:1.45;'>" +
            "<div style='color:#f59e0b;font-weight:800;margin-bottom:4px;'>" + atual.name + "</div>" +
            "<div>" + atual.desc + "</div></div>";

          containerEl.querySelectorAll("[data-r-idx]").forEach(function(b) {
            b.onclick = function() { idxAtivo = Number(this.getAttribute("data-r-idx")); pintarRiot(); };
          });
        }
        pintarRiot();
      }).catch(function() {});
  }

  return {
    renderizar: renderizarSkills,
    fallback: fallbackSkill
  };
})();
