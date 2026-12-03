window.CAMADA_RUNAS = (function() {
  var sel = {
    essencial: "Ritmo Fatal",
    arvoreP: "Precisão", slot1: "Brutal", slot2: "Dilacerar", slot3: "Lenda: Linhagem",
    arvoreS: "Determinação", secundaria: "Osso Revestido",
    spell1: "Flash", spell2: "Barreira"
  };

  var ESSENCIAIS = [
    "Ritmo Fatal", "Conquistador", "Agilidade nos Pés", "Fortalecimento",
    "Eletrocutar", "Colheita Sombria", "Cometa Arcano", "Invocar Aery",
    "Ímpeto Gradual", "Aperto dos Mortos-Vivos", "Primeiro Ataque"
  ];

  var slotAtivo = "essencial";

  function renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback) {
    var el = document.getElementById(containerId);
    if (!el) return;

    var arvoresDb = (window.CAMADA_ITENS && window.CAMADA_ITENS.arvoresRunas) ? window.CAMADA_ITENS.arvoresRunas() : {};
    var feiticosDb = (window.CAMADA_ITENS && window.CAMADA_ITENS.feiticos) ? window.CAMADA_ITENS.feiticos() : [];

    var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
    var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;
    var temCura = (tagsInimigas || []).indexOf("cura_alta") !== -1;

    var opcoes = [];
    var titulo = "";

    if (slotAtivo === "essencial") {
      titulo = "SELECIONE UMA RUNA ESSENCIAL:";
      opcoes = ESSENCIAIS.map(function(n) { return { nome: n, resumo: "Runa Essencial" }; });
    } else {
      var nomeArv = (slotAtivo === "secundaria") ? sel.arvoreS : sel.arvoreP;
      titulo = (slotAtivo === "secundaria" ? "RUNA SECUNDÁRIA (" : "CONJUNTO PRINCIPAL (") + nomeArv.toUpperCase() + "):";
      var todasArv = arvoresDb[nomeArv] || [];
      opcoes = todasArv.filter(function(r) { return ESSENCIAIS.indexOf(r.nome) === -1; });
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

    var nomesArvores = ["Precisão", "Dominação", "Feitiçaria", "Determinação", "Inspiração"];
    var arvoresBtns = nomesArvores.map(function(arv) {
      var on = (slotAtivo === "secundaria" ? sel.arvoreS : sel.arvoreP) === arv;
      return "<button type='button' data-runa-arv='" + arv + "' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:5px 10px;border-radius:5px;font-size:0.74rem;font-weight:800;cursor:pointer;'>" + arv + "</button>";
    }).join(" ");

    var colDir = "<div style='flex:1;padding:14px;background:#0c1726;color:#fff;'>" +
      "<div style='margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;'>" +
        "<span style='font-size:0.72rem;color:#94a3b8;font-weight:800;'>ÁRVORE:</span>" + arvoresBtns + "</div>" +
      "<div style='font-size:0.78rem;color:#f59e0b;font-weight:800;margin-bottom:10px;'>" + titulo + "</div>" +
      "<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:8px;max-height:220px;overflow-y:auto;'>" +
      opcoes.map(function(op) {
        var marcada = sel[slotAtivo] === op.nome;
        var rec = (op.nome === "Osso Revestido" && temBurst) || (op.nome === "Perserverança" && temCC);
        return "<div data-runa-pick='" + op.nome + "' title='" + (op.desc || "") + "' style='background:" + (marcada?"#1e293b":"#09111e") + ";border:" + (marcada?"2px solid #f59e0b":(rec?"2px solid #16a34a":"1px solid #1e293b")) + ";border-radius:6px;padding:8px 10px;cursor:pointer;'>" +
          (rec ? "<span style='background:#16a34a;color:#fff;font-size:0.62rem;font-weight:800;padding:1px 5px;border-radius:3px;display:inline-block;margin-bottom:3px;'>RECOMENDADA</span><br>" : "") +
          "<strong style='font-size:0.8rem;color:#fff;'>" + op.nome + "</strong>" +
          (op.resumo ? "<div style='font-size:0.68rem;color:#94a3b8;margin-top:2px;'>" + op.resumo + "</div>" : "") + "</div>";
      }).join("") + "</div></div>";

    var listaSp = feiticosDb.length ? feiticosDb : [
      { nome: "Flash" }, { nome: "Barreira" }, { nome: "Purificar" }, { nome: "Exaustão" },
      { nome: "Incendiar" }, { nome: "Curar" }, { nome: "Fantasma" }, { nome: "Golpear" }, { nome: "Teleporte" }
    ];

    var spellsHtml = "<div style='background:#09111e;border-top:1px solid #1e293b;padding:12px 14px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;'>" +
      "<div style='font-size:0.74rem;font-weight:800;color:#f59e0b;'>FEITIÇOS DE INVOCADOR (2):</div>" +
      [1, 2].map(function(num) {
        var atual = num === 1 ? sel.spell1 : sel.spell2;
        var opts = listaSp.map(function(sp) {
          return "<option value='" + sp.nome + "'" + (sp.nome === atual ? " selected" : "") + ">" + sp.nome + "</option>";
        }).join("");
        return "<div style='display:flex;align-items:center;gap:6px;background:#132238;padding:6px 10px;border-radius:6px;border:1px solid #334155;'>" +
          "<span style='color:#94a3b8;font-size:0.72rem;font-weight:800;'>F" + num + ":</span>" +
          "<select data-spell-slot='" + num + "' style='background:#0f1b33;color:#fff;border:1px solid #475569;padding:4px 8px;border-radius:4px;font-weight:700;font-size:0.8rem;'>" + opts + "</select></div>";
      }).join("") +
      (temCC ? "<span style='background:#2563eb;color:#fff;font-size:0.72rem;font-weight:800;padding:4px 8px;border-radius:4px;'>Sugestão: Purificar (CC Alto)</span>" : "") +
      (temBurst ? "<span style='background:#16a34a;color:#fff;font-size:0.72rem;font-weight:800;padding:4px 8px;border-radius:4px;'>Sugestão: Exaustão / Barreira</span>" : "") +
      (temCura ? "<span style='background:#dc2626;color:#fff;font-size:0.72rem;font-weight:800;padding:4px 8px;border-radius:4px;'>Sugestão: Incendiar (Corta-Cura)</span>" : "") +
    "</div>";

    el.innerHTML = "<div style='border:1px solid #1e293b;border-radius:10px;overflow:hidden;margin-bottom:12px;'>" +
      "<div style='display:flex;flex-wrap:wrap;'>" + colEsq + colDir + "</div>" + spellsHtml + "</div>";

    el.querySelectorAll("[data-runa-slot]").forEach(function(b) {
      b.onclick = function() { slotAtivo = this.getAttribute("data-runa-slot"); renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback); };
    });
    el.querySelectorAll("[data-runa-arv]").forEach(function(b) {
      b.onclick = function() {
        var nova = this.getAttribute("data-runa-arv");
        if (slotAtivo === "secundaria") sel.arvoreS = nova;
        else { sel.arvoreP = nova; if (slotAtivo === "essencial") slotAtivo = "slot1"; }
        renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback);
      };
    });
    el.querySelectorAll("[data-runa-pick]").forEach(function(b) {
      b.onclick = function() {
        sel[slotAtivo] = this.getAttribute("data-runa-pick");
        if (onChangeCallback) onChangeCallback();
        else renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback);
      };
    });
    el.querySelectorAll("[data-spell-slot]").forEach(function(s) {
      s.onchange = function() {
        if (this.getAttribute("data-spell-slot") === "1") sel.spell1 = this.value;
        else sel.spell2 = this.value;
        if (onChangeCallback) onChangeCallback();
      };
    });
  }

  return {
    renderizar: renderizar,
    estado: function() { return sel; }
  };
})();

