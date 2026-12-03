window.CAMADA_RUNAS = (function() {
  var sel = {
    essencial: "Ritmo Fatal", arvoreP: "Precisão",
    slot1: "Brutal", slot2: "Dilacerar", slot3: "Lenda: Linhagem",
    arvoreS: "Determinação", secundaria: "Osso Revestido",
    spell1: "Flash", spell2: "Barreira"
  };

  var SPELLS = [
    { nome: "Flash", desc: "Teletransporta seu campeão por uma curta distância." },
    { nome: "Purificar", desc: "Remove todos os controles de grupo e desarmes (exceto Supressão)." },
    { nome: "Exaustão", desc: "Reduz a velocidade e o dano causado por um inimigo em 35%." },
    { nome: "Barreira", desc: "Concede um escudo temporário para bloquear explosões de dano." },
    { nome: "Incendiar", desc: "Causa dano verdadeiro ao longo do tempo e aplica Corta-Cura." },
    { nome: "Curar", desc: "Restaura vida e concede velocidade de movimento para você e um aliado." },
    { nome: "Fantasma", desc: "Aumenta bastante a velocidade de movimento e ignora colisão." },
    { nome: "Golpear", desc: "Essencial para Caçadores (Selva) garantirem monstros épicos." }
  ];

  var ARVORES = {
    "Essencial": ["Ritmo Fatal", "Eletrocutar", "Colheita Sombria", "Fortalecimento", "Conquistador", "Agilidade nos Pés", "Aperto dos Mortos-Vivos", "Pós-Choque", "Invocar Aery", "Cometa Arcano", "Primeiro Ataque", "Aprimoramento Glacial"],
    "Precisão": [["Brutal", "Triunfo", "Tempestade Crescente"], ["Dilacerar", "Golpe de Misericórdia", "Último Esforço"], ["Lenda: Linhagem", "Lenda: Espontaneidade", "Lenda: Tenacidade"]],
    "Dominação": [["Impacto Repentino", "Chamuscar", "Golpe Desleal"], ["Caçador: Vampirismo", "Marca dos Fracos", "Globos Oculares"], ["Caçador: Gênio", "Caçador Ardil", "Caçador Implacável"]],
    "Determinação": [["Osso Revestido", "Ventos Revigorantes", "Crescimento Excessivo"], ["Revitalizar", "Perseverança", "Orbe Anulador"], ["Demolir", "Fonte da Vida", "Colosso"]],
    "Feitiçaria": [["Faixa de Fluxo de Mana", "Manto de Nimbus", "Transcendência"], ["Celeridade", "Foco Absoluto", "Chamuscar"], ["Caminhar Sobre as Águas", "Tempestade Crescente", "Tempestade"]]
  };

  var slotAtivo = "essencial";

  function renderizar(containerId, tagsInimigas) {
    var el = document.getElementById(containerId);
    if (!el) return;

    var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
    var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;

    var opcoes = [];
    var titulo = "";
    if (slotAtivo === "essencial") { titulo = "SELECIONE UMA RUNA ESSENCIAL:"; opcoes = ARVORES["Essencial"]; }
    else if (slotAtivo === "slot1") { titulo = "CONJUNTO " + sel.arvoreP.toUpperCase() + " (1):"; opcoes = ARVORES[sel.arvoreP][0]; }
    else if (slotAtivo === "slot2") { titulo = "CONJUNTO " + sel.arvoreP.toUpperCase() + " (2):"; opcoes = ARVORES[sel.arvoreP][1]; }
    else if (slotAtivo === "slot3") { titulo = "CONJUNTO " + sel.arvoreP.toUpperCase() + " (3):"; opcoes = ARVORES[sel.arvoreP][2]; }
    else if (slotAtivo === "secundaria") {
      titulo = "RUNA SECUNDÁRIA (" + sel.arvoreS.toUpperCase() + "):";
      var g = ARVORES[sel.arvoreS];
      opcoes = g[0].concat(g[1], g[2]);
    }

    var slotsVertical = [
      { id: "essencial", label: "Essencial", val: sel.essencial },
      { id: "slot1", label: sel.arvoreP + " 1", val: sel.slot1 },
      { id: "slot2", label: sel.arvoreP + " 2", val: sel.slot2 },
      { id: "slot3", label: sel.arvoreP + " 3", val: sel.slot3 },
      { id: "secundaria", label: "Secundária (" + sel.arvoreS + ")", val: sel.secundaria }
    ];

    var colEsq = "<div style='width:215px;background:#09111e;border-right:1px solid #1e293b;padding:12px;display:flex;flex-direction:column;gap:7px;flex-shrink:0;'>" +
      slotsVertical.map(function(s) {
        var on = slotAtivo === s.id;
        return "<div data-runa-slot='" + s.id + "' style='background:" + (on?"#132238":"#0f1b33") + ";border:" + (on?"2px solid #f59e0b":"1px solid #1e293b") + ";border-radius:7px;padding:7px 10px;cursor:pointer;'>" +
          "<div style='font-size:0.64rem;color:#94a3b8;text-transform:uppercase;font-weight:700;'>" + s.label + "</div>" +
          "<div style='font-size:0.8rem;color:#f59e0b;font-weight:800;'>" + s.val + "</div></div>";
      }).join("") + "</div>";

    var arvoresBtns = ["Precisão", "Dominação", "Determinação", "Feitiçaria"].map(function(arv) {
      var on = (slotAtivo === "secundaria" ? sel.arvoreS : sel.arvoreP) === arv;
      return "<button type='button' data-runa-arv='" + arv + "' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:5px 10px;border-radius:5px;font-size:0.74rem;font-weight:800;cursor:pointer;'>" + arv + "</button>";
    }).join(" ");

    var colDir = "<div style='flex:1;padding:14px;background:#0c1726;color:#fff;'>" +
      "<div style='margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;'>" +
        "<span style='font-size:0.72rem;color:#94a3b8;font-weight:800;'>CONJUNTO:</span>" + arvoresBtns + "</div>" +
      "<div style='font-size:0.78rem;color:#f59e0b;font-weight:800;margin-bottom:10px;'>" + titulo + "</div>" +
      "<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;'>" +
      opcoes.map(function(op) {
        var marcada = sel[slotAtivo] === op;
        var rec = (op === "Osso Revestido" && temBurst) || (op === "Perseverança" && temCC);
        return "<div data-runa-pick='" + op + "' style='background:" + (marcada?"#1e293b":"#09111e") + ";border:" + (marcada?"2px solid #f59e0b":(rec?"2px solid #16a34a":"1px solid #1e293b")) + ";border-radius:6px;padding:8px 10px;cursor:pointer;'>" +
          (rec ? "<span style='background:#16a34a;color:#fff;font-size:0.62rem;font-weight:800;padding:1px 5px;border-radius:3px;display:inline-block;margin-bottom:3px;'>RECOMENDADA</span><br>" : "") +
          "<strong style='font-size:0.8rem;color:#fff;'>" + op + "</strong></div>";
      }).join("") + "</div></div>";

    var spellsHtml = "<div style='background:#09111e;border-top:1px solid #1e293b;padding:12px 14px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;'>" +
      "<div style='font-size:0.74rem;font-weight:800;color:#f59e0b;'>FEITIÇOS DE INVOCADOR (2):</div>" +
      [1, 2].map(function(num) {
        var atual = num === 1 ? sel.spell1 : sel.spell2;
        var opts = SPELLS.map(function(sp) {
          return "<option value='" + sp.nome + "'" + (sp.nome === atual ? " selected" : "") + ">" + sp.nome + "</option>";
        }).join("");
        return "<div style='display:flex;align-items:center;gap:6px;background:#132238;padding:6px 10px;border-radius:6px;border:1px solid #334155;'>" +
          "<span style='color:#94a3b8;font-size:0.72rem;font-weight:800;'>F" + num + ":</span>" +
          "<select data-spell-slot='" + num + "' style='background:#0f1b33;color:#fff;border:1px solid #475569;padding:4px 8px;border-radius:4px;font-weight:700;font-size:0.8rem;'>" + opts + "</select></div>";
      }).join("") +
      (temCC ? "<span style='background:#2563eb;color:#fff;font-size:0.72rem;font-weight:800;padding:4px 8px;border-radius:4px;'>Dica: Purificar recomendado contra CC alto</span>" : "") +
      (temBurst ? "<span style='background:#16a34a;color:#fff;font-size:0.72rem;font-weight:800;padding:4px 8px;border-radius:4px;'>Dica: Exaustão ou Barreira segura Burst</span>" : "") +
    "</div>";

    el.innerHTML = "<div style='border:1px solid #1e293b;border-radius:10px;overflow:hidden;margin-bottom:12px;'>" +
      "<div style='display:flex;flex-wrap:wrap;'>" + colEsq + colDir + "</div>" + spellsHtml + "</div>";

    el.querySelectorAll("[data-runa-slot]").forEach(function(b) {
      b.onclick = function() { slotAtivo = this.getAttribute("data-runa-slot"); renderizar(containerId, tagsInimigas); };
    });
    el.querySelectorAll("[data-runa-arv]").forEach(function(b) {
      b.onclick = function() {
        var nova = this.getAttribute("data-runa-arv");
        if (slotAtivo === "secundaria") { sel.arvoreS = nova; sel.secundaria = ARVORES[nova][0][0]; }
        else {
          sel.arvoreP = nova; sel.slot1 = ARVORES[nova][0][0]; sel.slot2 = ARVORES[nova][1][0]; sel.slot3 = ARVORES[nova][2][0];
          if (slotAtivo === "essencial") slotAtivo = "slot1";
        }
        renderizar(containerId, tagsInimigas);
      };
    });
    el.querySelectorAll("[data-runa-pick]").forEach(function(b) {
      b.onclick = function() { sel[slotAtivo] = this.getAttribute("data-runa-pick"); renderizar(containerId, tagsInimigas); };
    });
    el.querySelectorAll("[data-spell-slot]").forEach(function(s) {
      s.onchange = function() {
        if (this.getAttribute("data-spell-slot") === "1") sel.spell1 = this.value;
        else sel.spell2 = this.value;
      };
    });
  }

  return { renderizar: renderizar };
})();

  return { renderizar: renderizar };
})();
