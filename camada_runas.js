window.CAMADA_RUNAS = (function() {
  var selecionadas = {
    essencial: "Ritmo Fatal",
    arvorePrincipal: "Precisão",
    slot1: "Brutal",
    slot2: "Dilacerar",
    slot3: "Lenda: Linhagem",
    arvoreSecundaria: "Determinação",
    secundaria: "Osso Revestido"
  };

  var ARVORES = {
    "Essencial": ["Ritmo Fatal", "Eletrocutar", "Colheita Sombria", "Fortalecimento", "Conquistador", "Agilidade nos Pés", "Aperto dos Mortos-Vivos", "Pós-Choque", "Invocar Aery", "Cometa Arcano", "Primeiro Ataque", "Aprimoramento Glacial"],
    "Precisão": [
      ["Brutal", "Triunfo", "Tempestade Crescente"],
      ["Dilacerar", "Golpe de Misericórdia", "Último Esforço"],
      ["Lenda: Linhagem", "Lenda: Espontaneidade", "Lenda: Tenacidade"]
    ],
    "Dominação": [
      ["Impacto Repentino", "Chamuscar", "Golpe Desleal"],
      ["Caçador: Vampirismo", "Marca dos Fracos", "Globos Oculares"],
      ["Caçador: Gênio", "Caçador Ardil", "Caçador Implacável"]
    ],
    "Determinação": [
      ["Osso Revestido", "Ventos Revigorantes", "Crescimento Excessivo"],
      ["Revitalizar", "Perseverança", "Orbe Anulador"],
      ["Demolir", "Fonte da Vida", "Colosso"]
    ],
    "Feitiçaria": [
      ["Faixa de Fluxo de Mana", "Manto de Nimbus", "Transcendência"],
      ["Celeridade", "Foco Absoluto", "Chamuscar"],
      ["Caminhar Sobre as Águas", "Tempestade Crescente", "Tempestade"]
    ]
  };

  var slotEditando = "essencial";

  function renderizar(containerId, tagsInimigas) {
    var el = document.getElementById(containerId);
    if (!el) return;

    var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
    var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;

    var opcoes = [];
    var tituloSeletor = "";
    if (slotEditando === "essencial") { tituloSeletor = "SELECIONE UMA RUNA ESSENCIAL:"; opcoes = ARVORES["Essencial"]; }
    else if (slotEditando === "slot1") { tituloSeletor = "CONJUNTO " + selecionadas.arvorePrincipal.toUpperCase() + " (LINHA 1):"; opcoes = ARVORES[selecionadas.arvorePrincipal][0]; }
    else if (slotEditando === "slot2") { tituloSeletor = "CONJUNTO " + selecionadas.arvorePrincipal.toUpperCase() + " (LINHA 2):"; opcoes = ARVORES[selecionadas.arvorePrincipal][1]; }
    else if (slotEditando === "slot3") { tituloSeletor = "CONJUNTO " + selecionadas.arvorePrincipal.toUpperCase() + " (LINHA 3):"; opcoes = ARVORES[selecionadas.arvorePrincipal][2]; }
    else if (slotEditando === "secundaria") {
      tituloSeletor = "RUNA SECUNDÁRIA (" + selecionadas.arvoreSecundaria.toUpperCase() + "):";
      var g = ARVORES[selecionadas.arvoreSecundaria];
      opcoes = g[0].concat(g[1], g[2]);
    }

    var slotsVertical = [
      { id: "essencial", label: "Essencial", val: selecionadas.essencial },
      { id: "slot1", label: selecionadas.arvorePrincipal + " 1", val: selecionadas.slot1 },
      { id: "slot2", label: selecionadas.arvorePrincipal + " 2", val: selecionadas.slot2 },
      { id: "slot3", label: selecionadas.arvorePrincipal + " 3", val: selecionadas.slot3 },
      { id: "secundaria", label: "Secundária (" + selecionadas.arvoreSecundaria + ")", val: selecionadas.secundaria }
    ];

    var colEsq = "<div style='width:220px;background:#09111e;border-right:1px solid #1e293b;padding:12px;display:flex;flex-direction:column;gap:8px;flex-shrink:0;'>" +
      slotsVertical.map(function(s) {
        var ativo = slotEditando === s.id;
        return "<div data-runa-slot='" + s.id + "' style='background:" + (ativo?"#132238":"#0f1b33") + ";border:" + (ativo?"2px solid #f59e0b":"1px solid #1e293b") + ";border-radius:8px;padding:8px 10px;cursor:pointer;'>" +
          "<div style='font-size:0.66rem;color:#94a3b8;text-transform:uppercase;font-weight:700;'>" + s.label + "</div>" +
          "<div style='font-size:0.82rem;color:#f59e0b;font-weight:800;'>" + s.val + "</div></div>";
      }).join("") + "</div>";

    var arvoresBtns = ["Precisão", "Dominação", "Determinação", "Feitiçaria"].map(function(arv) {
      var on = (slotEditando === "secundaria" ? selecionadas.arvoreSecundaria : selecionadas.arvorePrincipal) === arv;
      return "<button type='button' data-runa-arv='" + arv + "' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:5px 10px;border-radius:5px;font-size:0.75rem;font-weight:800;cursor:pointer;'>" + arv + "</button>";
    }).join(" ");

    var colDir = "<div style='flex:1;padding:14px;background:#0c1726;color:#fff;'>" +
      "<div style='margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;'>" +
        "<span style='font-size:0.72rem;color:#94a3b8;font-weight:800;'>CONJUNTO:</span>" + arvoresBtns + "</div>" +
      "<div style='font-size:0.78rem;color:#f59e0b;font-weight:800;margin-bottom:10px;'>" + tituloSeletor + "</div>" +
      "<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:8px;'>" +
      opcoes.map(function(op) {
        var marcada = selecionadas[slotEditando] === op;
        var rec = (op === "Osso Revestido" && temBurst) || (op === "Perseverança" && temCC);
        return "<div data-runa-pick='" + op + "' style='background:" + (marcada?"#1e293b":"#09111e") + ";border:" + (marcada?"2px solid #f59e0b":(rec?"2px solid #16a34a":"1px solid #1e293b")) + ";border-radius:6px;padding:8px 10px;cursor:pointer;'>" +
          (rec ? "<span style='background:#16a34a;color:#fff;font-size:0.62rem;font-weight:800;padding:1px 5px;border-radius:3px;display:inline-block;margin-bottom:3px;'>RECOMENDADA</span><br>" : "") +
          "<strong style='font-size:0.8rem;color:#fff;'>" + op + "</strong></div>";
      }).join("") + "</div></div>";

    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;border:1px solid #1e293b;border-radius:10px;overflow:hidden;margin-bottom:12px;'>" + colEsq + colDir + "</div>";

    el.querySelectorAll("[data-runa-slot]").forEach(function(b) {
      b.onclick = function() { slotEditando = this.getAttribute("data-runa-slot"); renderizar(containerId, tagsInimigas); };
    });
    el.querySelectorAll("[data-runa-arv]").forEach(function(b) {
      b.onclick = function() {
        var nova = this.getAttribute("data-runa-arv");
        if (slotEditando === "secundaria") {
          selecionadas.arvoreSecundaria = nova;
          selecionadas.secundaria = ARVORES[nova][0][0];
        } else {
          selecionadas.arvorePrincipal = nova;
          selecionadas.slot1 = ARVORES[nova][0][0];
          selecionadas.slot2 = ARVORES[nova][1][0];
          selecionadas.slot3 = ARVORES[nova][2][0];
          if (slotEditando === "essencial") slotEditando = "slot1";
        }
        renderizar(containerId, tagsInimigas);
      };
    });
    el.querySelectorAll("[data-runa-pick]").forEach(function(b) {
      b.onclick = function() { selecionadas[slotEditando] = this.getAttribute("data-runa-pick"); renderizar(containerId, tagsInimigas); };
    });
  }

  return { renderizar: renderizar };
})();
