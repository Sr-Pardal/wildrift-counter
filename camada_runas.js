window.CAMADA_RUNAS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");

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

  var ICONES_RIOT = {
    "Eletrocutar": "Domination/Electrocute/Electrocute.png",
    "Colheita Sombria": "Domination/DarkHarvest/DarkHarvest.png",
    "Fortalecimento": "Precision/PressTheAttack/PressTheAttack.png",
    "Ritmo Fatal": "Precision/LethalTempo/LethalTempoTemp.png",
    "Agilidade nos Pés": "Precision/FleetFootwork/FleetFootwork.png",
    "Conquistador": "Precision/Conqueror/Conqueror.png",
    "Aperto dos Mortos-Vivos": "Resolve/GraspOfTheUndying/GraspOfTheUndying.png",
    "Guardião": "Resolve/Guardian/Guardian.png",
    "Invocar Aery": "Sorcery/SummonAery/SummonAery.png",
    "Cometa Arcano": "Sorcery/ArcaneComet/ArcaneComet.png",
    "Ímpeto Gradual": "Sorcery/PhaseRush/PhaseRush.png",
    "Primeiro Ataque": "Inspiration/FirstStrike/FirstStrike.png",
    "Suserano do Gelo": "Inspiration/GlacialAugment/GlacialAugment.png",
    "Triunfo": "Precision/Triumph.png",
    "Até a Morte": "Sorcery/LastStand/LastStand.png",
    "Dilacerar": "Precision/CutDown/CutDown.png",
    "Golpe de Misericórdia": "Precision/CoupDeGrace/CoupDeGrace.png",
    "Lenda: Espontaneidade": "Precision/LegendAlacrity/LegendAlacrity.png",
    "Lenda: Aceleração": "Precision/LegendHaste/LegendHaste.png",
    "Lenda: Linhagem": "Precision/LegendBloodline/LegendBloodline.png",
    "Golpe Desleal": "Domination/CheapShot/CheapShot.png",
    "Impacto Repentino": "Domination/SuddenImpact/SuddenImpact.png",
    "Caça Incansável": "Domination/RelentlessHunter/RelentlessHunter.png",
    "Sentinela Zumbi": "Domination/ZombieWard/ZombieWard.png",
    "Demolir": "Resolve/Demolish/Demolish.png",
    "Fonte da Vida": "Resolve/FontOfLife/FontOfLife.png",
    "Ventos Revigorantes": "Resolve/SecondWind/SecondWind.png",
    "Osso Revestido": "Resolve/BonePlating/BonePlating.png",
    "Crescimento Excessivo": "Resolve/Overgrowth/Overgrowth.png",
    "Revitalizar": "Resolve/Revitalize/Revitalize.png",
    "Faixa de Fluxo de Mana": "Sorcery/ManaflowBand/ManaflowBand.png",
    "Flash Hextec": "Inspiration/HextechFlashtraption/HextechFlashtraption.png",
    "Transcendência": "Sorcery/Transcendence/Transcendence.png",
    "Celeridade": "Sorcery/Celerity/CelerityTemp.png",
    "Foco Absoluto": "Sorcery/AbsoluteFocus/AbsoluteFocus.png",
    "Chamuscar": "Sorcery/Scorch/Scorch.png",
    "Manto de Nimbus": "Sorcery/NimbusCloak/6361.png",
    "Tempestade Crescente": "Sorcery/GatheringStorm/GatheringStorm.png"
  };

  var SPELL_ICONS = {
    "Flash": "SummonerFlash.png", "Barreira": "SummonerBarrier.png", "Purificar": "SummonerBoost.png",
    "Exaustão": "SummonerExhaust.png", "Incendiar": "SummonerDot.png", "Curar": "SummonerHeal.png",
    "Fantasma": "SummonerHaste.png", "Golpear": "SummonerSmite.png", "Teleporte": "SummonerTeleport.png"
  };

  var slotAtivo = "essencial";
  var spellSlotAtivo = 1;

  function urlIconeRuna(nomePt) {
    if (ICONES_RIOT[nomePt]) {
      return ddragonHost + "/cdn/img/perk-images/Styles/" + ICONES_RIOT[nomePt];
    }
    return fallbackRuna(nomePt);
  }

  function urlSpell(nome) {
    var ver = localStorage.getItem("rift_versao_riot") || "16.23.1";
    var arq = SPELL_ICONS[nome] || "SummonerFlash.png";
    return ddragonHost + "/cdn/" + ver + "/img/spell/" + arq;
  }

  function fallbackRuna(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><circle cx='32' cy='32' r='30' fill='#132238' stroke='#f59e0b' stroke-width='3'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='20' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function buscarDescRuna(nomePt) {
    if (!window.CAMADA_ITENS || !window.CAMADA_ITENS.arvoresRunas) return "Selecione uma runa acima para ver os detalhes.";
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

    var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
    var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;

    var slotsVertical = [
      { id: "essencial", label: "Essencial (Keystone)", val: sel.essencial },
      { id: "slot1", label: sel.arvoreP + " • Slot 1", val: sel.slot1 },
      { id: "slot2", label: sel.arvoreP + " • Slot 2", val: sel.slot2 },
      { id: "slot3", label: sel.arvoreP + " • Slot 3", val: sel.slot3 },
      { id: "secundaria", label: "Secundária (" + sel.arvoreS + ")", val: sel.secundaria }
    ];

    var colEsq = "<div style='background:#09111e;border-right:1px solid #1e293b;padding:12px;display:flex;flex-direction:column;gap:7px;'>" +
      slotsVertical.map(function(s) {
        var on = slotAtivo === s.id;
        return "<div data-runa-slot='" + s.id + "' style='background:" + (on?"#132238":"#0f1b33") + ";border:" + (on?"2px solid #f59e0b":"1px solid #1e293b") + ";border-radius:7px;padding:7px 9px;cursor:pointer;display:flex;align-items:center;gap:8px;'>" +
          "<img data-fb-runa='" + s.val + "' src='" + urlIconeRuna(s.val) + "' style='width:32px;height:32px;border-radius:50%;flex-shrink:0;background:#09111e;'>" +
          "<div style='overflow:hidden;'><div style='font-size:0.62rem;color:#94a3b8;text-transform:uppercase;font-weight:700;'>" + s.label + "</div>" +
          "<div style='font-size:0.78rem;color:#f59e0b;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>" + s.val + "</div></div></div>";
      }).join("") + "</div>";

    var opcoes = [], titulo = "", subtitulo = "";
    if (slotAtivo === "essencial") {
      titulo = "ESSENCIAL (KEYSTONES)"; subtitulo = "Os efeitos mais fortes da sua build"; opcoes = ESSENCIAIS;
    } else if (slotAtivo === "secundaria") {
      titulo = "RUNA SECUNDÁRIA — " + sel.arvoreS.toUpperCase(); subtitulo = ESTRUTURA_OFICIAL[sel.arvoreS].subtitulo;
      var objS = ESTRUTURA_OFICIAL[sel.arvoreS]; opcoes = objS.slot1.concat(objS.slot2, objS.slot3);
    } else {
      titulo = sel.arvoreP.toUpperCase() + " — " + slotAtivo.toUpperCase(); subtitulo = ESTRUTURA_OFICIAL[sel.arvoreP].subtitulo;
      opcoes = ESTRUTURA_OFICIAL[sel.arvoreP][slotAtivo];
    }

    var arvoresBtns = Object.keys(ESTRUTURA_OFICIAL).map(function(arv) {
      var on = (slotAtivo === "secundaria" ? sel.arvoreS : sel.arvoreP) === arv;
      return "<button type='button' data-runa-arv='" + arv + "' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:5px 10px;border-radius:5px;font-size:0.74rem;font-weight:800;cursor:pointer;'>" + arv + "</button>";
    }).join(" ");

    var runaAtualNome = sel[slotAtivo];
    var colDir = "<div style='padding:14px;background:#0c1726;color:#fff;display:flex;flex-direction:column;justify-content:space-between;'>" +
      "<div><div style='margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;'>" +
        "<span style='font-size:0.72rem;color:#94a3b8;font-weight:800;'>CAMINHO:</span>" + arvoresBtns + "</div>" +
      "<div style='font-size:0.82rem;color:#f59e0b;font-weight:800;'>" + titulo + "</div>" +
      "<div style='font-size:0.72rem;color:#94a3b8;margin-bottom:10px;'>" + subtitulo + "</div>" +
      "<div style='display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;'>" +
      opcoes.map(function(nomeOp) {
        var marcada = runaAtualNome === nomeOp;
        var rec = (nomeOp === "Osso Revestido" && temBurst) || (nomeOp === "Perserverança" && temCC);
return "" +
(rec ? "REC" : "") +
"" +
"" + nomeOp + "";
}).join("") + "" +
"" +
"" + runaAtualNome + ": " + buscarDescRuna(runaAtualNome) + "";
var todosSpells = Object.keys(SPELL_ICONS);
var spellsHtml = "" +
"FEITIÇOS (2):" +
[1, 2].map(function(num) {
var spNome = num === 1 ? sel.spell1 : sel.spell2;
var ativo = spellSlotAtivo === num;
return "" +
"" +
"" + spNome + "";
}).join("") +
"" +
todosSpells.map(function(sp) {
return "" + sp + "";
}).join("") + "";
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
if (slotAtivo === "secundaria") { sel.arvoreS = nova; sel.secundaria = ESTRUTURA_OFICIAL[nova].slot2[0]; }
else { sel.arvoreP = nova; sel.slot1 = ESTRUTURA_OFICIAL[nova].slot1[0]; sel.slot2 = ESTRUTURA_OFICIAL[nova].slot2[0]; sel.slot3 = ESTRUTURA_OFICIAL[nova].slot3[0]; if (slotAtivo === "essencial") slotAtivo = "slot1"; }
renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback);
};
});
el.querySelectorAll("[data-runa-pick]").forEach(function(b) {
b.onclick = function() { sel[slotAtivo] = this.getAttribute("data-runa-pick"); if (onChangeCallback) onChangeCallback(); else renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback); };
});
el.querySelectorAll("[data-sp-slot]").forEach(function(b) {
b.onclick = function() { spellSlotAtivo = Number(this.getAttribute("data-sp-slot")); renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback); };
});
el.querySelectorAll("[data-sp-pick]").forEach(function(b) {
b.onclick = function() {
if (spellSlotAtivo === 1) sel.spell1 = this.getAttribute("data-sp-pick");
else sel.spell2 = this.getAttribute("data-sp-pick");
if (onChangeCallback) onChangeCallback(); else renderizar(containerId, tagsInimigas, campeaoAtual, onChangeCallback);
};
});
}
return { renderizar: renderizar, estado: function() { return sel; } };
})();
