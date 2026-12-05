window.CAMADA_RUNAS = (function() {
  var NOMES_RUNAS_PT = {
    // Caminhos (Árvores)
    "Precision": "Precisão",
    "Domination": "Dominação",
    "Resolve": "Determinação",
    "Sorcery": "Feitiçaria",

    // Essenciais (Keystones)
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
    "Triumph": "Triunfo",
    "Battle Zeal": "Zelo de Batalha",
    "Last Stand": "Até a Morte",
    "Cut Down": "Dilacerar",
    "Coup de Grace": "Golpe de Misericórdia",
    "Legend: Alacrity": "Lenda: Espontaneidade",
    "Legend: Haste": "Lenda: Aceleração",
    "Legend: Bloodline": "Lenda: Linhagem",
    "Gathering Storm": "Tempestade Crescente",
    "Giant Slayer": "Mata-Gigantes",

    // Dominação
    "Cheap Shot": "Golpe Desleal",
    "Sudden Impact": "Impacto Repentino",
    "Empowered Attack": "Ataque Fortalecido",
    "Chain Assault": "Investida em Cadeia",
    "Tyrant": "Tirano",
    "Hubris": "Húbris",
    "Eyeball Collection": "Coleção de Globos Oculares",
    "Eyeball Collector": "Globos Oculares",
    "Relentless Hunter": "Caça Incansável",
    "Zombie Ward": "Sentinela Zumbi",
    "Scorch": "Chamuscar",
    "Shield Bash": "Golpe de Escudo",
    "Mark of the Weak": "Marca do Fraco",
    "Ingenious Hunter": "Caça Ardilosa",
    "Psychic Wave": "Onda Psíquica",

    // Determinação
    "Demolish": "Demolir",
    "Font of Life": "Fonte da Vida",
    "Courage of the Colossus": "Coragem do Colosso",
    "Unshakeable": "Inabalável",
    "Unflinching": "Inabalável",
    "Second Wind": "Ventos Revigorantes",
    "Nullifying Orb": "Orbe Anulador",
    "Bone Plating": "Osso Revestido",
    "Overgrowth": "Crescimento Excessivo",
    "Revitalize": "Revitalizar",
    "Perseverance": "Perseverança",
    "Loyalty": "Lealdade",

    // Feitiçaria
    "Axiom Arcanist": "Arcanista do Axioma",
    "Manaflow Band": "Faixa de Fluxo de Mana",
    "Botanist": "Botânico",
    "Hexflash": "Hexflash",
    "Hextech Flashtraption": "Flashtrapção Hextec",
    "Transcendence": "Transcendência",
    "Celerity": "Celeridade",
    "Absolute Focus": "Foco Absoluto",
    "Scorch": "Chamuscar",
    "Nimbus Cloak": "Manto de Nimbus",
    "Gathering Storm": "Tempestade Crescente",
    "Ixtali Seedjar": "Jarro de Sementes Ixtalense",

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

    // Precisão
    "Brutal": "Seus ataques básicos causam dano físico ou mágico adaptativo adicional ao contato contra Campeões.",
    "Triumph": "Abates ou assistências restauram parte da sua Vida perdida e concedem ouro adicional.",
    "Battle Zeal": "Concede Velocidade de Ataque adicional e acelera sua rotação de ataques em combates prolongados.",
    "Last Stand": "Causa dano adicional a Campeões enquanto você estiver com pouca Vida.",
    "Cut Down": "Causa mais dano contra Campeões que possuem mais Vida Máxima do que você.",
    "Coup de Grace": "Causa dano adicional a Campeões inimigos que estejam abaixo de 40% de Vida.",
    "Legend: Alacrity": "Concede Velocidade de Ataque permanente conforme você participa de abates.",
    "Legend: Haste": "Concede Aceleração de Habilidade permanente conforme você participa de abates.",
    "Legend: Bloodline": "Concede Vampirismo Físico e Mágico permanente conforme você participa de abates.",

    // Dominação
    "Cheap Shot": "Causar dano a Campeões inimigos com movimento ou ações debilitadas causa dano verdadeiro adicional.",
    "Sudden Impact": "Após sair de furtividade ou usar um avanço, salto ou teleporte, ganha Penetração de Armadura e Penetração Mágica.",
    "Empowered Attack": "A cada poucos segundos, seu próximo ataque básico contra um Campeão é fortalecido e causa dano adaptativo adicional.",
    "Chain Assault": "Habilidades que atingem Campeões fortalecem suas próximas habilidades em sequência com dano extra.",
    "Tyrant": "Causa dano adicional contra alvos que estejam com Vida baixa ou sob efeito de Controle de Grupo.",
    "Hubris": "Abater Campeões inimigos concede estátuas/acúmulos que aumentam seu Dano de Ataque temporariamente.",
    "Eyeball Collection": "Coleta globos oculares ao participar de abates de Campeões, aumentando permanentemente seu Dano de Ataque ou Poder de Habilidade.",
    "Relentless Hunter": "Concede Velocidade de Movimento fora de combate permanente a cada abate único de Campeão.",
    "Zombie Ward": "Abater sentinelas inimigas faz surgir uma Sentinela Zumbi aliada e concede Força Adaptativa.",

    // Determinação
    "Demolish": "Carrega um ataque poderoso contra torres enquanto estiver perto delas, causando alto dano físico baseado na sua Vida Máxima.",
    "Font of Life": "Debilitar o movimento de um Campeão inimigo marca o alvo, curando você e aliados que o atacarem.",
    "Courage of the Colossus": "Imobilizar um Campeão inimigo concede um Escudo que absorve dano por alguns segundos.",
    "Unshakeable": "Concede Armadura e Resistência Mágica adicionais quando há múltiplos inimigos próximos ou sob Controle de Grupo.",
    "Second Wind": "Após sofrer dano de um Campeão inimigo, regenera parte da Vida perdida ao longo de alguns segundos.",
    "Nullifying Orb": "Ao ficar com pouca Vida, cria automaticamente um Escudo que absorve dano físico ou mágico.",
    "Bone Plating": "Após sofrer dano de um Campeão, reduz o dano dos próximos 3 ataques ou habilidades recebidos dele.",
    "Overgrowth": "Absorve essência de tropas e monstros abatidos próximos para aumentar permanentemente sua Vida Máxima.",
    "Revitalize": "Aumenta o poder das curas e escudos que você conjura ou recebe, com bônus extra em alvos com pouca Vida.",
    "Perseverance": "Concede Tenacidade e aumenta Armadura e Resistência Mágica enquanto você estiver sob efeito de Controle de Grupo.",

    // Feitiçaria
    "Axiom Arcanist": "Aumenta o dano, cura ou escudo da sua Ultimate e reduz parte do tempo de recarga restante ao participar de abates.",
    "Manaflow Band": "Atingir um Campeão inimigo com uma habilidade aumenta permanentemente sua Mana Máxima.",
    "Botanist": "Aumenta a cura e o ouro recebidos ao consumir Frutomel, além de conceder Velocidade de Movimento perto de plantas.",
    "Hexflash": "Enquanto o Flash estiver em tempo de recarga, ele é substituído pelo Hexflash, permitindo canalizar um salto curto.",
    "Transcendence": "Concede Aceleração de Habilidade nos níveis 1, 6 e 11, e reduz o tempo de recarga das habilidades básicas ao participar de abates.",
    "Celerity": "Todos os bônus de Velocidade de Movimento em você são amplificados e concedem velocidade adicional.",
    "Absolute Focus": "Enquanto estiver acima de 70% de Vida, recebe Dano de Ataque ou Poder de Habilidade adaptativo adicional.",
    "Scorch": "Sua próxima habilidade que atingir um Campeão inimigo coloca fogo nele, causando dano mágico adicional após 1s.",
    "Nimbus Cloak": "Após usar um Feitiço de Invocador, recebe grande Velocidade de Movimento e ignora colisão com unidades.",
    "Gathering Storm": "A cada 3 minutos de partida, ganha Dano de Ataque ou Poder de Habilidade adaptativo crescente.",
    "Ixtali Seedjar": "Permite coletar sementes de plantas do mapa para replantá-las em qualquer posição tática.",

    // Feitiços de Invocador
    "Flash": "Teletransporta seu Campeão por uma curta distância na direção do cursor.",
    "Ignite": "Incendeia o Campeão inimigo alvo, causando dano verdadeiro ao longo de 5s e aplicando Feridas Dolorosas (Corta-Cura).",
"Barrier": "Protege seu Campeão com um Escudo temporário que absorve grande quantidade de dano.",
"Exhaust": "Exaure o Campeão inimigo alvo, reduzindo drasticamente sua Velocidade de Movimento e o dano causado por ele.",
"Heal": "Restaura Vida e concede Velocidade de Movimento para você e o aliado mais ferido próximo.",
"Ghost": "Concede grande aumento de Velocidade de Movimento e permite atravessar unidades por vários segundos.",
"Cleanse": "Remove imediatamente todos os efeitos de Controle de Grupo e penalidades de feitiços, concedendo Tenacidade logo em seguida.",
"Smite": "Causa dano verdadeiro a monstros da selva ou tropas, restaurando Vida.",
"Teleport": "Após canalizar por alguns segundos, teletransporta seu Campeão para uma torre, tropa ou sentinela aliada."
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
var ini = (nomePt(nome) || "?").slice(0, 2).toUpperCase();
var svg = "" + ini + "";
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
"Legend: Bloodline": "Legend Bloodline",
"Eyeball Collection": "Eyeball Collector",
"Unshakeable": "Unflinching"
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
return "Efeito passivo ativo durante a partida.";
}
function renderizar(containerId, tagsInimigas, campeaoAtual, onChange) {
var el = document.getElementById(containerId);
if (!el) return;
var temBurst = (tagsInimigas || []).indexOf("mobilidade_burst") !== -1;
var temCC = (tagsInimigas || []).filter(function(x) { return x === "controle_grupo"; }).length >= 2;
var slots = [
{ id: "essencial", label: "Essencial (Keystone)", val: sel.essencial },
{ id: "slot1", label: nomePt(sel.arvoreP) + " • Slot 1", val: sel.slot1 },
{ id: "slot2", label: nomePt(sel.arvoreP) + " • Slot 2", val: sel.slot2 },
{ id: "slot3", label: nomePt(sel.arvoreP) + " • Slot 3", val: sel.slot3 },
{ id: "secundaria", label: "Secundária (" + nomePt(sel.arvoreS) + ")", val: sel.secundaria }
];
var opcoes = [], titulo = "", sub = "";
if (slotAtivo === "essencial") { titulo = "ESSENCIAL (RUNAS PRINCIPAIS)"; sub = "Os efeitos mais fortes da sua build"; opcoes = ESSENCIAIS; }
else if (slotAtivo === "secundaria") { titulo = "SECUNDÁRIA — " + nomePt(sel.arvoreS).toUpperCase(); sub = ARVORES[sel.arvoreS].sub; var oS = ARVORES[sel.arvoreS]; opcoes = oS.slot1.concat(oS.slot2, oS.slot3); }
else { titulo = nomePt(sel.arvoreP).toUpperCase() + " — " + slotAtivo.toUpperCase(); sub = ARVORES[sel.arvoreP].sub; opcoes = ARVORES[sel.arvoreP][slotAtivo]; }
var leftHtml = "" +
slots.map(function(s) {
var on = slotAtivo === s.id;
return "" +
"" +
"" + s.label.toUpperCase() + "" +
"" + nomePt(s.val) + "";
}).join("") + "";
var arvBtns = Object.keys(ARVORES).map(function(a) {
var ehSec = slotAtivo === "secundaria";
var atualArv = ehSec ? sel.arvoreS : sel.arvoreP;
var on = atualArv === a;
return "" + nomePt(a) + "";
}).join("");
var atualNome = sel[slotAtivo];
var optsHtml = "" +
opcoes.map(function(op) {
var on = atualNome === op;
var rec = (op === "Bone Plating" && temBurst) || (op === "Perseverance" && temCC);
return "" +
"" +
"" + nomePt(op) + "";
}).join("") + "";
var rightHtml = "" +
"CAMINHO:" + arvBtns + "" +
"" + titulo + "" +
"" + sub + "" +
optsHtml +
"" + nomePt(atualNome) + ": " + descRuna(atualNome) + "" +
"";
var spHtml = "" +
"FEITIÇOS (2):" +
[1, 2].map(function(n) {
var nm = n === 1 ? sel.spell1 : sel.spell2;
var on = spellAtivo === n;
return "" +
"" + nomePt(nm) + "";
}).join("") +
SPELLS_LISTA.map(function(sp) {
return "" + nomePt(sp) + "";
}).join("") + "";
el.innerHTML = "" +
"" + leftHtml + rightHtml + "" + spHtml + "";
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
