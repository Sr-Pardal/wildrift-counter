window.CAMADA_RUNAS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");

  var sel = {
    essencial: "Fortalecimento",
    arvoreP: "Dominação", slot1: "Golpe Desleal", slot2: "Ataque em Sequência", slot3: "Coleção de Olhos",
    arvoreS: "Determinação", secundaria: "Osso Revestido",
    spell1: "Flash", spell2: "Barreira"
  };

  var ESSENCIAIS = [
    "Eletrocutar", "Colheita Sombria", "Fortalecimento", "Ritmo Fatal", "Agilidade nos Pés",
    "Conquistador", "Aperto dos Mortos-Vivos", "Guardião", "Invocar Aery", "Cometa Arcano",
    "Ímpeto Gradual", "Primeiro Ataque", "Suserano do Gelo"
  ];

  var ARVORES = {
    "Precisão": {
      sub: "Ataques aprimorados e dano sustentado",
      slot1: ["Brutal", "Triunfo", "Zelo de Combate"],
      slot2: ["Até a Morte", "Dilacerar", "Golpe de Misericórdia"],
      slot3: ["Lenda: Espontaneidade", "Lenda: Aceleração", "Lenda: Linhagem"]
    },
    "Dominação": {
      sub: "Dano explosivo e acesso ao alvo",
      slot1: ["Golpe Desleal", "Impacto Repentino", "Ataque Fortalecido"],
      slot2: ["Ataque em Sequência", "Tirano", "Húbris"],
      slot3: ["Coleção de Olhos", "Caça Incansável", "Sentinela Zumbi"]
    },
    "Determinação": {
      sub: "Durabilidade e controle de grupo",
      slot1: ["Demolir", "Fonte da Vida", "Coragem do Colosso", "Inabalável"],
      slot2: ["Ventos Revigorantes", "Orbe Anulador", "Osso Revestido"],
      slot3: ["Crescimento Excessivo", "Revitalizar", "Perserverança"]
    },
    "Feitiçaria": {
      sub: "Habilidades fortalecidas e manipulação de recursos",
      slot1: ["Arcanista do Axioma", "Faixa de Fluxo de Mana", "Especialista em Botânica", "Flash Hextec"],
      slot2: ["Transcendência", "Celeridade", "Foco Absoluto"],
      slot3: ["Chamuscar", "Manto de Nimbus", "Tempestade Crescente", "Fertilizador Ixtalense"]
    }
  };

  var PT_RUNA_EN = {
    "Eletrocutar": "Electrocute", "Colheita Sombria": "Dark Harvest", "Fortalecimento": "Empowerment",
    "Ritmo Fatal": "Lethal Tempo", "Agilidade nos Pés": "Fleet Footwork", "Conquistador": "Conqueror",
    "Aperto dos Mortos-Vivos": "Grasp of the Undying", "Guardião": "Guardian", "Invocar Aery": "Summon Aery",
    "Cometa Arcano": "Arcane Comet", "Ímpeto Gradual": "Phase Rush", "Primeiro Ataque": "First Strike",
    "Suserano do Gelo": "Glacial Augment", "Brutal": "Brutal", "Triunfo": "Triumph", "Zelo de Combate": "Battle Zeal",
    "Até a Morte": "Last Stand", "Dilacerar": "Cut Down", "Golpe de Misericórdia": "Coup de Grace",
    "Lenda: Espontaneidade": "Legend Alacrity", "Lenda: Aceleração": "Legend Haste", "Lenda: Linhagem": "Legend Bloodline",
    "Golpe Desleal": "Cheap Shot", "Impacto Repentino": "Sudden Impact", "Ataque Fortalecido": "Empowered Attack",
    "Ataque em Sequência": "Chain Assault", "Tirano": "Tyrant", "Húbris": "Hubris",
    "Coleção de Olhos": "Eyeball Collection", "Caça Incansável": "Relentless Hunter", "Sentinela Zumbi": "Zombie Ward",
    "Demolir": "Demolish", "Fonte da Vida": "Font of Life", "Coragem do Colosso": "Courage of the Colossus",
    "Inabalável": "Unshakeable", "Ventos Revigorantes": "Second Wind", "Orbe Anulador": "Nullifying Orb",
    "Osso Revestido": "Bone Plating", "Crescimento Excessivo": "Overgrowth", "Revitalizar": "Revitalize",
    "Perserverança": "Perseverance", "Arcanista do Axioma": "Axiom Arcanist", "Faixa de Fluxo de Mana": "Manaflow Band",
    "Especialista em Botânica": "Botanist", "Flash Hextec": "Hexflash", "Transcendência": "Transcendence",
    "Celeridade": "Celerity", "Foco Absoluto": "Absolute Focus", "Chamuscar": "Scorch",
    "Manto de Nimbus": "Nimbus Cloak", "Tempestade Crescente": "Gathering Storm", "Fertilizador Ixtalense": "Ixtali Seedjar"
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

  var PT_SPELL_EN = {
    "Flash": "Flash", "Barreira": "Barrier", "Purificar": "Cleanse",
    "Exaustão": "Exhaust", "Incendiar": "Ignite", "Curar": "Heal",
    "Fantasma": "Ghost", "Golpear": "Smite", "Teleporte": "Teleport"
  };

  var SPELLS_RIOT = {
    "Flash": "SummonerFlash.png", "Barreira": "SummonerBarrier.png", "Purificar": "SummonerBoost.png",
    "Exaustão": "SummonerExhaust.png", "Incendiar": "SummonerDot.png", "Curar": "SummonerHeal.png",
    "Fantasma": "SummonerHaste.png", "Golpear": "SummonerSmite.png", "Teleporte": "SummonerTeleport.png"
  };

  var slotAtivo = "essencial";
  var spellAtivo = 1;

  function fallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><circle cx='32' cy='32' r='30' fill='#132238' stroke='#f59e0b' stroke-width='3'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='20' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function acharLocalRuna(nomePt) {
    var db = (window.DADOS_WR_RUNAS && window.DADOS_WR_RUNAS.runas) ? window.DADOS_WR_RUNAS.runas : {};
    var en = PT_RUNA_EN[nomePt] || nomePt;
    if (db[en]) return db[en];
    var low = en.toLowerCase().replace(/[^a-z0-9]/g, "");
    var k = Object.keys(db).find(function(x) { return x.toLowerCase().replace(/[^a-z0-9]/g, "") === low; });
    return k ? db[k] : null;
  }

  function urlRuna(nome) {
    var loc = acharLocalRuna(nome);
    if (loc && loc.img) return loc.img;
    if (ICONES_RIOT[nome]) return ddragonHost + "/cdn/img/perk-images/Styles/" + ICONES_RIOT[nome];
    return fallback(nome);
  }

  function urlSpell(nome) {
    var dbSp = (window.DADOS_WR_RUNAS && window.DADOS_WR_RUNAS.feiticos) ? window.DADOS_WR_RUNAS.feiticos : {};
    var en = PT_SPELL_EN[nome] || nome;
    if (dbSp[en] && dbSp[en].img) return dbSp[en].img;
    var ver = localStorage.getItem("rift_versao_riot") || "16.23.1";
    return ddragonHost + "/cdn/" + ver + "/img/spell/" + (SPELLS_RIOT[nome] || "SummonerFlash.png");
  }

  function descRuna(nome) {
    var loc = acharLocalRuna(nome);
    if (loc && loc.texto) return loc.texto;
    if (window.CAMADA_ITENS && window.CAMADA_ITENS.arvoresRunas) {
      var arvs = window.CAMADA_ITENS.arvoresRunas();
      var limpa = (nome || "").toLowerCase().trim();
      var achada = null;
      Object.keys(arvs).forEach(function(k) {
        (arvs[k] || []).forEach(function(r) {
          if (r.nome.toLowerCase().trim() === limpa && r.desc) achada = r.desc;
        });
      });
      if (achada) return achada;
    }
    return "Efeito ativo na partida conforme a árvore selecionada.";
  }
  function renderizar(containerId, tagsInimigas, campeaoAtual, onChange) {
    var el = document.getElementById(containerId);
    if (!el) return;

    var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
    var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;

    var slots = [
      { id: "essencial", label: "Essencial (Keystone)", val: sel.essencial },
      { id: "slot1", label: sel.arvoreP + " • Slot 1", val: sel.slot1 },
      { id: "slot2", label: sel.arvoreP + " • Slot 2", val: sel.slot2 },
      { id: "slot3", label: sel.arvoreP + " • Slot 3", val: sel.slot3 },
      { id: "secundaria", label: "Secundária (" + sel.arvoreS + ")", val: sel.secundaria }
    ];

    var opcoes = [], titulo = "", sub = "";
    if (slotAtivo === "essencial") { titulo = "ESSENCIAL (KEYSTONES)"; sub = "Os efeitos mais fortes da sua build"; opcoes = ESSENCIAIS; }
    else if (slotAtivo === "secundaria") { titulo = "SECUNDÁRIA — " + sel.arvoreS.toUpperCase(); sub = ARVORES[sel.arvoreS].sub; var oS = ARVORES[sel.arvoreS]; opcoes = oS.slot1.concat(oS.slot2, oS.slot3); }
    else { titulo = sel.arvoreP.toUpperCase() + " — " + slotAtivo.toUpperCase(); sub = ARVORES[sel.arvoreP].sub; opcoes = ARVORES[sel.arvoreP][slotAtivo]; }

    var leftHtml = "<div style='width:225px;background:#09111e;border-right:1px solid #1e293b;padding:10px;flex-shrink:0;box-sizing:border-box;'>" +
      slots.map(function(s) {
        var on = slotAtivo === s.id;
        return "<div data-r-slot='" + s.id + "' style='display:flex;align-items:center;gap:8px;padding:7px;border-radius:7px;margin-bottom:6px;cursor:pointer;background:" + (on?"#132238":"#0f1b33") + ";border:" + (on?"2px solid #f59e0b":"1px solid #1e293b") + ";'>" +
          "<img data-r-name='" + s.val + "' alt='" + s.val + "' src='" + urlRuna(s.val) + "' style='width:32px;height:32px;border-radius:50%;flex-shrink:0;'>" +
          "<div><div style='font-size:0.62rem;color:#94a3b8;font-weight:700;'>" + s.label.toUpperCase() + "</div>" +
          "<div style='font-size:0.78rem;color:#f59e0b;font-weight:800;'>" + s.val + "</div></div></div>";
      }).join("") + "</div>";

    var arvBtns = Object.keys(ARVORES).map(function(a) {
      var ehSec = slotAtivo === "secundaria";
      var atualArv = ehSec ? sel.arvoreS : sel.arvoreP;
      var on = atualArv === a;
      return "<button type='button' data-r-arv='" + a + "' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:5px 10px;border-radius:5px;font-size:0.74rem;font-weight:800;cursor:pointer;'>" + a + "</button>";
    }).join("");

    var atualNome = sel[slotAtivo];
    var optsHtml = "<div style='display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;'>" +
      opcoes.map(function(op) {
        var on = atualNome === op;
        var rec = (op === "Osso Revestido" && temBurst) || (op === "Perserverança" && temCC);
        return "<div data-r-pick='" + op + "' style='width:88px;padding:8px 4px;background:" + (on?"#1e293b":"#09111e") + ";border:" + (on?"2px solid #f59e0b":(rec?"2px solid #16a34a":"1px solid #1e293b")) + ";border-radius:8px;text-align:center;cursor:pointer;box-sizing:border-box;'>" +
          "<img data-r-name='" + op + "' alt='" + op + "' src='" + urlRuna(op) + "' style='width:38px;height:38px;border-radius:50%;display:block;margin:0 auto 4px;'>" +
          "<div style='font-size:0.68rem;font-weight:700;color:#fff;line-height:1.2;'>" + op + "</div></div>";
      }).join("") + "</div>";

    var rightHtml = "<div style='flex:1;min-width:260px;padding:14px;color:#fff;box-sizing:border-box;'>" +
      "<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:10px;'><span style='font-size:0.72rem;color:#94a3b8;font-weight:800;'>CAMINHO:</span>" + arvBtns + "</div>" +
      "<div style='font-size:0.84rem;color:#f59e0b;font-weight:800;'>" + titulo + "</div>" +
      "<div style='font-size:0.72rem;color:#94a3b8;margin-bottom:10px;'>" + sub + "</div>" +
      optsHtml +
      "<div style='background:#09111e;border:1px solid #1e293b;border-radius:6px;padding:10px;font-size:0.78rem;color:#cbd5e1;line-height:1.4;'><strong style='color:#f59e0b;'>" + atualNome + ":</strong> " + descRuna(atualNome) + "</div>" +
      "</div>";

    var spHtml = "<div style='background:#09111e;border-top:1px solid #1e293b;padding:12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;'>" +
      "<span style='font-size:0.74rem;font-weight:800;color:#f59e0b;'>FEITIÇOS (2):</span>" +
      [1, 2].map(function(n) {
        var nm = n === 1 ? sel.spell1 : sel.spell2;
        var on = spellAtivo === n;
        return "<div data-s-slot='" + n + "' style='display:inline-flex;align-items:center;gap:6px;background:#132238;padding:5px 10px;border-radius:6px;border:" + (on?"2px solid #f59e0b":"1px solid #334155") + ";cursor:pointer;color:#fff;font-weight:800;font-size:0.78rem;'>" +
          "<img alt='" + nm + "' src='" + urlSpell(nm) + "' style='width:24px;height:24px;border-radius:4px;'><span>" + nm + "</span></div>";
      }).join("") +
      Object.keys(SPELLS_RIOT).map(function(sp) {
        return "<button type='button' data-s-pick='" + sp + "' style='background:#0f1b33;color:#cbd5e1;border:1px solid #334155;padding:4px 8px;border-radius:4px;font-size:0.72rem;font-weight:700;cursor:pointer;'>" + sp + "</button>";
      }).join("") + "</div>";

    el.innerHTML = "<div style='border:1px solid #1e293b;border-radius:10px;overflow:hidden;background:#0c1726;margin-bottom:12px;'>" +
      "<div style='display:flex;flex-wrap:wrap;'>" + leftHtml + rightHtml + "</div>" + spHtml + "</div>";

    el.querySelectorAll("img").forEach(function(img) {
      img.onerror = function() { this.onerror = null; this.src = fallback(this.alt || "RN"); };
    });

    el.querySelectorAll("[data-r-slot]").forEach(function(b) { b.onclick = function() { slotAtivo = this.getAttribute("data-r-slot"); renderizar(containerId, tagsInimigas, campeaoAtual, onChange); }; });
    el.querySelectorAll("[data-r-arv]").forEach(function(b) {
      b.onclick = function() {
        var nova = this.getAttribute("data-r-arv");
        var outras = Object.keys(ARVORES).filter(function(x) { return x !== nova; });
        var sorteada = outras[Math.floor(Math.random() * outras.length)];

        if (slotAtivo === "secundaria") {
          sel.arvoreS = nova;
          sel.secundaria = ARVORES[nova].slot2[0];
          if (sel.arvoreP === nova) {
            sel.arvoreP = sorteada;
            sel.slot1 = ARVORES[sorteada].slot1[0];
            sel.slot2 = ARVORES[sorteada].slot2[0];
            sel.slot3 = ARVORES[sorteada].slot3[0];
          }
        } else {
          sel.arvoreP = nova;
          sel.slot1 = ARVORES[nova].slot1[0];
          sel.slot2 = ARVORES[nova].slot2[0];
          sel.slot3 = ARVORES[nova].slot3[0];
          if (slotAtivo === "essencial") slotAtivo = "slot1";
          if (sel.arvoreS === nova) {
            sel.arvoreS = sorteada;
            sel.secundaria = ARVORES[sorteada].slot2[0];
          }
        }
        renderizar(containerId, tagsInimigas, campeaoAtual, onChange);
      };
    });
    el.querySelectorAll("[data-r-pick]").forEach(function(b) { b.onclick = function() { sel[slotAtivo] = this.getAttribute("data-r-pick"); if (onChange) onChange(); else renderizar(containerId, tagsInimigas, campeaoAtual, onChange); }; });
    el.querySelectorAll("[data-s-slot]").forEach(function(b) { b.onclick = function() { spellAtivo = Number(this.getAttribute("data-s-slot")); renderizar(containerId, tagsInimigas, campeaoAtual, onChange); }; });
    el.querySelectorAll("[data-s-pick]").forEach(function(b) {
      b.onclick = function() {
        var escolhido = this.getAttribute("data-s-pick");
        if (spellAtivo === 1) {
          if (sel.spell2 === escolhido) sel.spell2 = sel.spell1;
          sel.spell1 = escolhido;
        } else {
          if (sel.spell1 === escolhido) sel.spell1 = sel.spell2;
          sel.spell2 = escolhido;
        }
        if (onChange) onChange(); else renderizar(containerId, tagsInimigas, campeaoAtual, onChange);
      };
    });
  }

  return { renderizar: renderizar, estado: function() { return sel; } };
})();
