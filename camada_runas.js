window.CAMADA_RUNAS = (function() {
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");

  var sel = {
    essencial: "Ritmo Fatal",
    arvoreP: "Precisão", slot1: "Brutal", slot2: "Dilacerar", slot3: "Lenda: Linhagem",
    arvoreS: "Determinação", secundaria: "Osso Revestido",
    spell1: "Flash", spell2: "Barreira"
  };

  var ESSENCIAIS = [
    "Eletrocutar", "Colheita Sombria", "Fortalecimento", "Ritmo Fatal", "Agilidade nos Pés",
    "Conquistador", "Aperto dos Mortos-Vivos", "Guardião", "Invocar Aery", "Cometa Arcano",
    "Ímpeto Gradual", "Primeiro Ataque", "Suserano do Gelo"
  ];

  var ESTRUTURA_OFICIAL = {
    "Precisão": {
      subtitulo: "Ataques aprimorados e dano sustentado",
      slot1: ["Brutal", "Triunfo", "Zelo de Combate"],
      slot2: ["Até a Morte", "Dilacerar", "Golpe de Misericórdia"],
      slot3: ["Lenda: Espontaneidade", "Lenda: Aceleração", "Lenda: Linhagem"]
    },
    "Dominação": {
      subtitulo: "Dano explosivo e acesso ao alvo",
      slot1: ["Golpe Desleal", "Impacto Repentino", "Ataque Fortalecido"],
      slot2: ["Ataque em Sequência", "Tirano", "Húbris"],
      slot3: ["Coleção de Olhos", "Caça Incansável", "Sentinela Zumbi"]
    },
    "Determinação": {
      subtitulo: "Durabilidade e controle de grupo",
      slot1: ["Demolir", "Fonte da Vida", "Coragem do Colosso", "Inabalável"],
      slot2: ["Ventos Revigorantes", "Orbe Anulador", "Osso Revestido"],
      slot3: ["Crescimento Excessivo", "Revitalizar", "Perserverança"]
    },
    "Feitiçaria": {
      subtitulo: "Habilidades fortalecidas e manipulação de recursos",
      slot1: ["Arcanista do Axioma", "Faixa de Fluxo de Mana", "Especialista em Botânica", "Flash Hextec"],
      slot2: ["Transcendência", "Celeridade", "Foco Absoluto"],
      slot3: ["Chamuscar", "Manto de Nimbus", "Tempestade Crescente", "Fertilizador Ixtalense"]
    }
  };

  var RUNA_EN = {
    "Eletrocutar": "Electrocute", "Colheita Sombria": "Dark_Harvest", "Fortalecimento": "Empowerment",
    "Ritmo Fatal": "Lethal_Tempo", "Agilidade nos Pés": "Fleet_Footwork", "Conquistador": "Conqueror",
    "Aperto dos Mortos-Vivos": "Grasp_of_the_Undying", "Guardião": "Guardian", "Invocar Aery": "Summon_Aery",
    "Cometa Arcano": "Arcane_Comet", "Ímpeto Gradual": "Phase_Rush", "Primeiro Ataque": "First_Strike",
    "Suserano do Gelo": "Ice_Overlord", "Brutal": "Brutal", "Triunfo": "Triumph", "Zelo de Combate": "Battle_Zeal",
    "Até a Morte": "Last_Stand", "Dilacerar": "Cut_Down", "Golpe de Misericórdia": "Coup_de_Grace",
    "Lenda: Espontaneidade": "Legend-_Alacrity", "Lenda: Aceleração": "Legend-_Haste", "Lenda: Linhagem": "Legend-_Bloodline",
    "Golpe Desleal": "Cheap_Shot", "Impacto Repentino": "Sudden_Impact", "Ataque Fortalecido": "Empowered_Attack",
    "Ataque em Sequência": "Chain_Assault", "Tirano": "Tyrant", "Húbris": "Hubris",
    "Coleção de Olhos": "Eyeball_Collection", "Caça Incansável": "Relentless_Hunter", "Sentinela Zumbi": "Zombie_Ward",
    "Demolir": "Demolish", "Fonte da Vida": "Font_of_Life", "Coragem do Colosso": "Courage_of_the_Colossus",
    "Inabalável": "Unshakeable", "Ventos Revigorantes": "Second_Wind", "Orbe Anulador": "Nullifying_Orb",
    "Osso Revestido": "Bone_Plating", "Crescimento Excessivo": "Overgrowth", "Revitalizar": "Revitalize",
    "Perserverança": "Perseverance", "Arcanista do Axioma": "Axiom_Arcanist", "Faixa de Fluxo de Mana": "Manaflow_Band",
    "Especialista em Botânica": "Botanist", "Flash Hextec": "Hexflash", "Transcendência": "Transcendence",
    "Celeridade": "Celerity", "Foco Absoluto": "Absolute_Focus", "Chamuscar": "Scorch",
    "Manto de Nimbus": "Nimbus_Cloak", "Tempestade Crescente": "Gathering_Storm", "Fertilizador Ixtalense": "Ixtali_Seedjar"
  };

  var slotAtivo = "essencial";

  function urlIconeRuna(nomePt) {
    var en = RUNA_EN[nomePt];
    if (!en) return fallbackRuna(nomePt);
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(en + "_rune_WR.png");
  }

  function fallbackRuna(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><circle cx='32' cy='32' r='30' fill='#132238' stroke='#f59e0b' stroke-width='3'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='20' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function buscarDescRuna(nomePt) {
    if (!window.CAMADA_ITENS || !window.CAMADA_ITENS.arvoresRunas) return "Selecione uma runa para ver os detalhes.";
    var arvs = window.CAMADA_ITENS.arvoresRunas();
    var limpa = nomePt.toLowerCase().trim();
    var achada = null;
    Object.keys(arvs).forEach(function(k) {
      (arvs[k] || []).forEach(function(r) {
        if (r.nome.toLowerCase().trim() === limpa) achada = r.desc;
      });
    });
    return achada || "Efeito ativo na partida conforme a árvore selecionada.";
  }

  function renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback) {
    var el = document.getElementById(containerId);
    if (!el) return;

    var feiticosDb = (window.CAMADA_ITENS && window.CAMADA_ITENS.feiticos) ? window.CAMADA_ITENS.feiticos() : [];
    var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
    var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;
    var temCura = (tagsInimigas || []).indexOf("cura_alta") !== -1;

    var slotsVertical = [
      { id: "essencial", label: "Essencial (Keystone)", val: sel.essencial },
      { id: "slot1", label: sel.arvoreP + " • Slot 1", val: sel.slot1 },
      { id: "slot2", label: sel.arvoreP + " • Slot 2", val: sel.slot2 },
      { id: "slot3", label: sel.arvoreP + " • Slot 3", val: sel.slot3 },
      { id: "secundaria", label: "Secundária (" + sel.arvoreS + ")", val: sel.secundaria }
    ];

    var colEsq = "<div style='width:225px;background:#09111e;border-right:1px solid #1e293b;padding:12px;display:flex;flex-direction:column;gap:7px;flex-shrink:0;'>" +
      slotsVertical.map(function(s) {
        var on = slotAtivo === s.id;
        return "<div data-runa-slot='" + s.id + "' style='background:" + (on?"#132238":"#0f1b33") + ";border:" + (on?"2px solid #f59e0b":"1px solid #1e293b") + ";border-radius:7px;padding:7px 9px;cursor:pointer;display:flex;align-items:center;gap:8px;'>" +
          "<img data-fb-runa='" + s.val + "' src='" + urlIconeRuna(s.val) + "' style='width:32px;height:32px;border-radius:50%;flex-shrink:0;'>" +
          "<div style='overflow:hidden;'><div style='font-size:0.62rem;color:#94a3b8;text-transform:uppercase;font-weight:700;'>" + s.label + "</div>" +
          "<div style='font-size:0.78rem;color:#f59e0b;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>" + s.val + "</div></div></div>";
      }).join("") + "</div>";

    var opcoes = [];
    var titulo = "";
    var subtitulo = "";

    if (slotAtivo === "essencial") {
      titulo = "ESSENCIAL (KEYSTONES)";
      subtitulo = "Os efeitos mais fortes da sua build";
      opcoes = ESSENCIAIS;
    } else if (slotAtivo === "secundaria") {
      titulo = "RUNA SECUNDÁRIA — " + sel.arvoreS.toUpperCase();
      subtitulo = ESTRUTURA_OFICIAL[sel.arvoreS].subtitulo;
      var objS = ESTRUTURA_OFICIAL[sel.arvoreS];
      opcoes = objS.slot1.concat(objS.slot2, objS.slot3);
    } else {
      titulo = sel.arvoreP.toUpperCase() + " — " + slotAtivo.toUpperCase();
      subtitulo = ESTRUTURA_OFICIAL[sel.arvoreP].subtitulo;
      opcoes = ESTRUTURA_OFICIAL[sel.arvoreP][slotAtivo];
    }

    var arvoresBtns = Object.keys(ESTRUTURA_OFICIAL).map(function(arv) {
      var on = (slotAtivo === "secundaria" ? sel.arvoreS : sel.arvoreP) === arv;
      return "<button type='button' data-runa-arv='" + arv + "' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:5px 10px;border-radius:5px;font-size:0.74rem;font-weight:800;cursor:pointer;'>" + arv + "</button>";
    }).join(" ");

    var runaAtualNome = sel[slotAtivo];
    var descAtual = buscarDescRuna(runaAtualNome);

    var colDir = "<div style='flex:1;padding:14px;background:#0c1726;color:#fff;display:flex;flex-direction:column;justify-content:space-between;'>" +
      "<div><div style='margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;'>" +
        "<span style='font-size:0.72rem;color:#94a3b8;font-weight:800;'>CAMINHO:</span>" + arvoresBtns + "</div>" +
      "<div style='font-size:0.82rem;color:#f59e0b;font-weight:800;'>" + titulo + "</div>" +
      "<div style='font-size:0.72rem;color:#94a3b8;margin-bottom:10px;'>" + subtitulo + "</div>" +
      "<div style='display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px;'>" +
      opcoes.map(function(nomeOp) {
        var marcada = runaAtualNome === nomeOp;
        var rec = (nomeOp === "Osso Revestido" && temBurst) || (nomeOp === "Perserverança" && temCC);
        return "<div data-runa-pick='" + nomeOp + "' style='width:92px;background:" + (marcada?"#1e293b":"#09111e") + ";border:" + (marcada?"2px solid #f59e0b":(rec?"2px solid #16a34a":"1px solid #1e293b")) + ";border-radius:8px;padding:8px 4px;text-align:center;cursor:pointer;position:relative;'>" +
          (rec ? "<span style='position:absolute;top:-5px;right:4px;background:#16a34a;color:#fff;font-size:0.58rem;font-weight:800;padding:1px 4px;border-radius:3px;'>REC</span>" : "") +
          "<img data-fb-runa='" + nomeOp + "' src='" + urlIconeRuna(nomeOp) + "' style='width:42px;height:42px;border-radius:50%;display:block;margin:0 auto 4px;'>" +
          "<div style='font-size:0.7rem;font-weight:700;color:#fff;line-height:1.2;'>" + nomeOp + "</div></div>";
      }).join("") + "</div></div>" +
"" +
"" + runaAtualNome + ": " + descAtual + "";
var listaSp = feiticosDb.length ? feiticosDb : [
{ nome: "Flash" }, { nome: "Barreira" }, { nome: "Purificar" }, { nome: "Exaustão" },
{ nome: "Incendiar" }, { nome: "Curar" }, { nome: "Fantasma" }, { nome: "Golpear" }, { nome: "Teleporte" }
];
var spellsHtml = "" +
"FEITIÇOS DE INVOCADOR (2):" +
[1, 2].map(function(num) {
var atual = num === 1 ? sel.spell1 : sel.spell2;
var opts = listaSp.map(function(sp) {
return "<option value='" + sp.nome + "'" + (sp.nome === atual ? " selected" : "") + ">" + sp.nome + "";
}).join("");
return "" +
"F" + num + ":" +
"" + opts + "";
}).join("") +
(temCC ? "Sugestão: Purificar (CC Alto)" : "") +
(temBurst ? "Sugestão: Exaustão / Barreira" : "") +
(temCura ? "Sugestão: Incendiar (Corta-Cura)" : "") +
"";
el.innerHTML = "" +
"" + colEsq + colDir + "" + spellsHtml + "";
el.querySelectorAll("img[data-fb-runa]").forEach(function(img) {
img.onerror = function() { this.onerror = null; this.src = fallbackRuna(this.getAttribute("data-fb-runa")); };
});
el.querySelectorAll("[data-runa-slot]").forEach(function(b) {
b.onclick = function() { slotAtivo = this.getAttribute("data-runa-slot"); renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback); };
});
el.querySelectorAll("[data-runa-arv]").forEach(function(b) {
b.onclick = function() {
var nova = this.getAttribute("data-runa-arv");
if (slotAtivo === "secundaria") {
sel.arvoreS = nova;
sel.secundaria = ESTRUTURA_OFICIAL[nova].slot2[0];
} else {
sel.arvoreP = nova;
sel.slot1 = ESTRUTURA_OFICIAL[nova].slot1[0];
sel.slot2 = ESTRUTURA_OFICIAL[nova].slot2[0];
sel.slot3 = ESTRUTURA_OFICIAL[nova].slot3[0];
if (slotAtivo === "essencial") slotAtivo = "slot1";
}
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
