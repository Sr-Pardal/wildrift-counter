window.CAMADA_RUNAS = (function() {
    var NOMES_RUNAS_PT = {
    // Keystones (Essenciais)
    "Empowerment": "Fortalecimento",
    "Lethal Tempo": "Ritmo Fatal",
    "Conqueror": "Conquistador",
    "Fleet Footwork": "Agilidade nos Pés",
    "Electrocute": "Eletrocutar",
    "Dark Harvest": "Colheita Sombria",
    "Grasp of the Undying": "Aperto dos Mortos-Vivos",
    "Guardian": "Guardião",
    "Summon Aery": "Invocar Aery",
    "Arcane Comet": "Cometa Arcano",
    "Phase Rush": "Ímpeto Gradual",
    "First Strike": "Primeiro Ataque",
    "Glacial Augment": "Aprimoramento Glacial",

    // Precisão
    "Brutal": "Brutal",
    "Gathering Storm": "Tempestade Crescente",
    "Triumph": "Triunfo",
    "Coup de Grace": "Golpe de Misericórdia",
    "Cut Down": "Dilacerar",
    "Last Stand": "Até a Morte",
    "Legend: Alacrity": "Lenda: Espontaneidade",
    "Legend: Haste": "Lenda: Aceleração",
    "Legend: Bloodline": "Lenda: Linhagem",
    "Giant Slayer": "Mata-Gigantes",

    // Dominação
    "Scorch": "Chamuscar",
    "Shield Bash": "Golpe de Escudo",
    "Sudden Impact": "Impacto Repentino",
    "Cheap Shot": "Golpe Desleal",
    "Zombie Ward": "Sentinela Zumbi",
    "Eyeball Collector": "Globos Oculares",
    "Mark of the Weak": "Marca do Fraco",
    "Empowered Attack": "Ataque Fortalecido",
    "Ingenious Hunter": "Caça Ardilosa",
    "Psychic Wave": "Onda Psíquica",

    // Determinação
    "Font of Life": "Fonte da Vida",
    "Courage of the Colossus": "Coragem do Colosso",
    "Nullifying Orb": "Orbe Anulador",
    "Second Wind": "Ventos Revigorantes",
    "Bone Plating": "Osso Revestido",
    "Loyalty": "Lealdade",
    "Overgrowth": "Crescimento Excessivo",
    "Revitalize": "Revitalizar",
    "Perseverance": "Perseverança",
    "Unflinching": "Inabalável",

    // Feitiçaria / Inspiração
    "Sweet Tooth": "Guloseima",
    "Hextech Flashtraption": "Flashtrapção Hextec",
    "Item Crafting": "Criação de Itens",
    "Transcendence": "Transcendência",
    "Nimbus Cloak": "Manto de Nimbus",
    "Manaflow Band": "Faixa de Fluxo de Mana",
    "Pathfinder": "Desbravador",
    "Demolish": "Demolir",
    "Future's Market": "Mercado do Futuro",
    "Axiom Arcanist": "Arcanista do Axioma",

    // Feitiços de Invocador
    "Flash": "Flash",
    "Ignite": "Incendiar",
    "Barrier": "Barreira",
    "Exhaust": "Exaustão",
    "Heal": "Curar",
    "Ghost": "Fantasma",
    "Cleanse": "Purificar",
    "Smite": "Golpear",
    "Teleport": "Teleporte"
  };

  var DESCS_RUNAS_PT = {
    "Empowerment": "Acertar 3 ataques consecutivos em um Campeão inimigo causa dano adaptativo adicional e o deixa vulnerável, aumentando todo o dano que ele recebe.",
    "Lethal Tempo": "Atacar Campeões inimigos concede Velocidade de Ataque acumulável. No máximo de acúmulos, concede alcance de ataque e velocidade adicional.",
    "Conqueror": "Acertar ataques ou habilidades concede acúmulos de Força Adaptativa. No máximo de acúmulos, converte parte do dano causado em cura.",
    "Fleet Footwork": "Mover-se e atacar gera Energia. Com 100 acúmulos, seu próximo ataque cura você e concede Velocidade de Movimento.",
    "Electrocute": "Acertar um Campeão com 3 ataques ou habilidades distintos em até 3s causa alto dano adaptativo explosivo.",
    "Dark Harvest": "Causar dano a um Campeão abaixo de 50% de Vida causa dano adaptativo adicional e coleta uma alma permanente.",
    "Grasp of the Undying": "Em combate a cada 4s, seu próximo ataque contra um Campeão causa dano mágico baseado na sua Vida Máxima, cura você e aumenta sua Vida permanentemente.",
    "Guardian": "Protege você e um aliado próximo com um Escudo ao sofrerem dano, além de conceder Velocidade de Movimento.",
    "Summon Aery": "Seus ataques e habilidades enviam Aery para causar dano a inimigos ou conceder Escudo a aliados.",
    "Arcane Comet": "Causar dano com uma habilidade lança um cometa no local do inimigo, causando dano adaptativo em área.",
    "Phase Rush": "Acertar 3 ataques ou habilidades distintos em um Campeão concede grande Velocidade de Movimento e resistência a lentidão.",
    "First Strike": "Causar dano antes de ser atingido concede ouro adicional e aumenta todo o dano causado nos próximos segundos.",
    "Glacial Augment": "Imobilizar um Campeão inimigo cria raios congelantes que reduzem a velocidade e o dano dos inimigos atingidos.",
    "Bone Plating": "Após sofrer dano de um Campeão, reduz o dano dos próximos 3 ataques ou habilidades recebidos dele.",
    "Perseverance": "Concede Tenacidade e aumenta Armadura e Resistência Mágica enquanto você estiver sob efeito de Controle de Grupo.",
    "Nullifying Orb": "Ao ficar com pouca Vida, cria automaticamente um Escudo que absorve dano físico ou mágico.",
    "Second Wind": "Após sofrer dano de um Campeão inimigo, regenera parte da Vida perdida ao longo de alguns segundos.",
    "Overgrowth": "Absorve essência de tropas e monstros abatidos próximos para aumentar permanentemente sua Vida Máxima.",
    "Cut Down": "Causa mais dano contra Campeões que possuem mais Vida Máxima do que você.",
    "Last Stand": "Causa dano adicional a Campeões enquanto você estiver com pouca Vida.",
    "Coup de Grace": "Causa dano adicional a Campeões inimigos que estejam abaixo de 40% de Vida.",
    "Triumph": "Abates ou assistências restauram parte da sua Vida perdida e concedem ouro adicional.",
    "Legend: Alacrity": "Concede Velocidade de Ataque permanente conforme você participa de abates.",
    "Legend: Haste": "Concede Aceleração de Habilidade permanente conforme você participa de abates.",
    "Legend: Bloodline": "Concede Vampirismo Físico e Mágico permanente conforme você participa de abates.",
    "Flash": "Teletransporta seu Campeão por uma curta distância na direção do cursor.",
    "Ignite": "Incendeia o Campeão inimigo alvo, causando dano verdadeiro ao longo de 5s e aplicando Feridas Dolorosas (Corta-Cura).",
    "Barrier": "Protege seu Campeão com um Escudo temporário que absorve grande quantidade de dano.",
    "Exhaust": "Exaure o Campeão inimigo alvo, reduzindo drasticamente sua Velocidade de Movimento e o dano causado por ele.",
    "Heal": "Restaura Vida e concede Velocidade de Movimento para você e o aliado mais ferido próximo.",
    "Ghost": "Concede grande aumento de Velocidade de Movimento e permite atravessar unidades por vários segundos.",
    "Cleanse": "Remove imediatamente todos os efeitos de Controle de Grupo e penalidades de feitiços, concedendo Tenacidade logo em seguida.",
    "Smite": "Causa dano verdadeiro a monstros da selva ou tropas, restaurando Vida."
  };

  function nomePt(en) {
    return NOMES_RUNAS_PT[en] || en;
  }

  var sel = {
    essencial: "Empowerment",
    arvoreP: "Domination", slot1: "Cheap Shot", slot2: "Chain Assault", slot3: "Eyeball Collection",
    arvoreS: "Resolve", secundaria: "Bone Plating",
    spell1: "Flash", spell2: "Barrier"
  };

  var ESSENCIAIS = [
    "Electrocute", "Dark Harvest", "Empowerment", "Lethal Tempo", "Fleet Footwork",
    "Conqueror", "Grasp of the Undying", "Guardian", "Summon Aery", "Arcane Comet",
    "Phase Rush", "First Strike", "Glacial Augment"
  ];

  var ARVORES = {
    "Precision": {
      sub: "Ataques aprimorados e dano sustentado",
      slot1: ["Brutal", "Triumph", "Battle Zeal"],
      slot2: ["Last Stand", "Cut Down", "Coup de Grace"],
      slot3: ["Legend: Alacrity", "Legend: Haste", "Legend: Bloodline"]
    },
    "Domination": {
      sub: "Dano explosivo e acesso ao alvo",
      slot1: ["Cheap Shot", "Sudden Impact", "Empowered Attack"],
      slot2: ["Chain Assault", "Tyrant", "Hubris"],
      slot3: ["Eyeball Collection", "Relentless Hunter", "Zombie Ward"]
    },
    "Resolve": {
      sub: "Durabilidade e controle de grupo",
      slot1: ["Demolish", "Font of Life", "Courage of the Colossus", "Unshakeable"],
      slot2: ["Second Wind", "Nullifying Orb", "Bone Plating"],
      slot3: ["Overgrowth", "Revitalize", "Perseverance"]
    },
    "Sorcery": {
      sub: "Habilidades fortalecidas e manipulação de recursos",
      slot1: ["Axiom Arcanist", "Manaflow Band", "Botanist", "Hexflash"],
      slot2: ["Transcendence", "Celerity", "Absolute Focus"],
      slot3: ["Scorch", "Nimbus Cloak", "Gathering Storm", "Ixtali Seedjar"]
    }
  };

  var SPELLS_LISTA = [
    "Flash", "Barrier", "Cleanse", "Exhaust", "Ignite", "Heal", "Ghost", "Smite", "Teleport"
  ];

  var slotAtivo = "essencial";
  var spellAtivo = 1;

  function fallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><circle cx='32' cy='32' r='30' fill='#132238' stroke='#f59e0b' stroke-width='3'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='20' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function buscarNoArquivo(grupoObj, nome) {
    if (!grupoObj) return null;
    if (grupoObj[nome]) return grupoObj[nome];
    var alvo = norm(nome);
    var k = Object.keys(grupoObj).find(function(x) { return norm(x) === alvo; });
    return k ? grupoObj[k] : null;
  }

function urlSpell(nome) {
    if (window.CAMADA_DADOS_WR && window.CAMADA_DADOS_WR.imgSpell) {
      var uJson = window.CAMADA_DADOS_WR.imgSpell(nome);
      if (uJson) return uJson;
    }
    var db = (window.DADOS_WR_RUNAS && window.DADOS_WR_RUNAS.feiticos) ? window.DADOS_WR_RUNAS.feiticos : {};
    var item = buscarNoArquivo(db, nome);
    return (item && item.img) ? item.img : fallback(nome);
  }

    var ALIAS_WIKI_RUNA = {
    "Summon Aery": "Aery",
    "Glacial Augment": "Ice Overlord",
    "Legend: Alacrity": "Legend Alacrity",
    "Legend: Haste": "Legend Haste",
    "Legend: Bloodline": "Legend Bloodline"
  };

  function urlRuna(nome) {
    var nomeWiki = ALIAS_WIKI_RUNA[nome] || nome;
    if (window.CAMADA_DADOS_WR && window.CAMADA_DADOS_WR.imgRuna) {
      var uJson = window.CAMADA_DADOS_WR.imgRuna(nomeWiki) || window.CAMADA_DADOS_WR.imgRuna(nome);
      if (uJson) return uJson;
    }
    var db = (window.DADOS_WR_RUNAS && window.DADOS_WR_RUNAS.runas) ? window.DADOS_WR_RUNAS.runas : {};
    var item = buscarNoArquivo(db, nomeWiki) || buscarNoArquivo(db, nome);
    return (item && item.img) ? item.img : fallback(nome);
  }

  function descRuna(nome) {
    if (DESCS_RUNAS_PT[nome]) return DESCS_RUNAS_PT[nome];
    var nomeWiki = ALIAS_WIKI_RUNA[nome] || nome;
    var db = (window.DADOS_WR_RUNAS && window.DADOS_WR_RUNAS.runas) ? window.DADOS_WR_RUNAS.runas : {};
    var item = buscarNoArquivo(db, nomeWiki) || buscarNoArquivo(db, nome);
    var bruto = (item && item.texto) ? String(item.texto) : "";

    if (bruto) {
      // 1. Corta tudo antes do nome da runa selecionada
      var idxInicio = bruto.toLowerCase().indexOf(nomeWiki.toLowerCase());
      if (idxInicio === -1) idxInicio = bruto.toLowerCase().indexOf(nome.toLowerCase());
      if (idxInicio !== -1) bruto = bruto.slice(idxInicio + nomeWiki.length);

      // 2. Remove cabecalho PATH / SLOT da propria runa
      bruto = bruto.replace(/^\s*(PATH\s*:[^\n·]+)?(\s*·?\s*SLOT\s*:\s*\d+)?/i, "").trim();

      // 3. Corta imediatamente antes de qualquer outra runa conhecida que venha colada abaixo
      var todasRunas = ESSENCIAIS.concat(
        ARVORES.Precision.slot1, ARVORES.Precision.slot2, ARVORES.Precision.slot3,
        ARVORES.Domination.slot1, ARVORES.Domination.slot2, ARVORES.Domination.slot3,
        ARVORES.Resolve.slot1, ARVORES.Resolve.slot2, ARVORES.Resolve.slot3,
        ARVORES.Sorcery.slot1, ARVORES.Sorcery.slot2, ARVORES.Sorcery.slot3
      );

      var menorCorte = bruto.length;
      todasRunas.forEach(function(outra) {
        if (outra === nome || outra === nomeWiki) return;
        var altOut = ALIAS_WIKI_RUNA[outra] || outra;
        [outra, altOut].forEach(function(termo) {
          var pos = bruto.indexOf(termo);
          if (pos > 15 && pos < menorCorte) menorCorte = pos;
        });
      });

      var posPath = bruto.search(/\s+PATH\s*:/i);
      if (posPath > 10 && posPath < menorCorte) menorCorte = posPath;

      return bruto.slice(0, menorCorte).trim();
    }

    return "Efeito ativo na partida.";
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
          "<img referrerpolicy='no-referrer' data-r-name='" + s.val + "' alt='" + s.val + "' src='" + urlRuna(s.val) + "' style='width:32px;height:32px;border-radius:50%;flex-shrink:0;'>" +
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
        var rec = (op === "Bone Plating" && temBurst) || (op === "Perseverance" && temCC);
        return "<div data-r-pick='" + op + "' style='width:88px;padding:8px 4px;background:" + (on?"#1e293b":"#09111e") + ";border:" + (on?"2px solid #f59e0b":(rec?"2px solid #16a34a":"1px solid #1e293b")) + ";border-radius:8px;text-align:center;cursor:pointer;box-sizing:border-box;'>" +
          "<img referrerpolicy='no-referrer' data-r-name='" + op + "' alt='" + op + "' src='" + urlRuna(op) + "' style='width:38px;height:38px;border-radius:50%;display:block;margin:0 auto 4px;'>" +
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
          "<img referrerpolicy='no-referrer' alt='" + nm + "' src='" + urlSpell(nm) + "' style='width:24px;height:24px;border-radius:4px;'><span>" + nm + "</span></div>";
      }).join("") +
      SPELLS_LISTA.map(function(sp) {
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
