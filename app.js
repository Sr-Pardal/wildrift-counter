var RIOT_CDN = "https://leagueoflegends.com";

function getChampPhoto(name) {
  var map = {
    "K'Sante": "KSante", "Kai'Sa": "Kaisa", "Kha'Zix": "Khazix", "Kog'Maw": "KogMaw",
    "Vel'Koz": "Velkoz", "Cho'Gath": "Chogath", "Dr. Mundo": "DrMundo", "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi", "Miss Fortune": "MissFortune", "Nunu e Willump": "Nunu",
    "Twisted Fate": "TwistedFate", "Xin Zhao": "XinZhao", "Aurelion Sol": "AurelionSol",
    "Jarvan IV": "JarvanIV", "Wukong": "MonkeyKing", "Bardo": "Bard"
  };
  return RIOT_CDN + (map[name] || name.replace(/[^a-zA-Z]/g, "")) + ".png";
}

var CHAMPS = [
  { name: "Soraka", title: "a Filha das Estrelas", role: "SUPPORT", tags: ["cura_alta", "dano_magico"], skills: [
    { key: "PASSIVE", name: "Salvação", text: "Ganha +100% Velocidade de Movimento em direção a aliados abaixo de 35% de Vida." },
    { key: "Q", name: "Chamado Estelar", text: "7/6/5/4s | Dano Mágico, lentidão e regenera vida de Soraka." },
    { key: "W", name: "Infusão Astral", text: "7/6/5/4s | Cura um aliado; cura excedente vira Escudo." },
    { key: "E", name: "Equinócio", text: "20/18/16/14s | Silencia e depois enraíza inimigos na área." },
    { key: "R", name: "Desejo", text: "85/80/75s | Cura todos os aliados globalmente." }
  ]},
  { name: "Jinx", title: "o Gatilho Desenfreado", role: "DUO", tags: ["dano_fisico", "critico"], skills: [
    { key: "PASSIVE", name: "Anime-se!", text: "Abates dão +140% Velocidade de Movimento e +25% Velocidade de Ataque." },
    { key: "Q", name: "Trocando!", text: "1s | Alterna entre Lança-Mísseis (+80 alcance) e Metralhadora (+35% AS)." },
    { key: "W", name: "Zap!", text: "8/7/6/5s | Disparo elétrico com 30% de lentidão." },
    { key: "E", name: "Mordidinha Flamejante!", text: "15/13/11/9s | Armadilhas que enraízam por 1,45s." },
    { key: "R", name: "Super Mega Míssil da Morte!", text: "60/50/40s | Míssil global com dano baseado na vida perdida." }
  ]},
  { name: "Vayne", title: "a Caçadora Noturna", role: "DUO", tags: ["dano_real", "dano_real_vida_max"], skills: [
    { key: "W", name: "Dardos de Prata", text: "Todo 3º ataque causa 5,5% da Vida máxima como Dano Verdadeiro." }
  ]},
  { name: "Rammus", title: "o Tatu Blindado", role: "JUNGLE", tags: ["dano_magico_por_armadura", "armadura_extrema"], skills: [
    { key: "W", name: "Bola Curva Defensiva", text: "Aumenta armadura/MR e reflete Dano Mágico baseado na armadura." }
  ]},
  { name: "Ekko", title: "o Rapaz que Estilhaçou o Tempo", role: "JUNGLE", tags: ["dano_magico", "mobilidade_burst"], skills: [
    { key: "R", name: "Cronoquebra", text: "Volta no tempo, cura vida e explode causando dano mágico alto." }
  ]},
  { name: "Ashe", title: "a Arqueira do Gelo", role: "DUO", tags: ["controle_grupo", "ult_dano_magico"], skills: [
    { key: "R", name: "Flecha de Cristal Encantada", text: "Atordoa por até 3,5s e causa Dano Mágico em área." }
  ]},
  { name: "Jayce", title: "o Defensor do Amanhã", role: "BARON", tags: ["dano_fisico", "mobilidade_burst"], skills: [
    { key: "Q", name: "Disparo Chocante / Aos Céus!", text: "Poke de longo alcance e salto explosivo com martelo." }
  ]},
  { name: "Olaf", title: "o Berserker", role: "JUNGLE", tags: ["cura_alta", "dano_real"], skills: [
    { key: "R", name: "Ragnarok", text: "Imune a Controle de Grupo e ganha Dano de Ataque." }
  ]},
  { name: "Darius", title: "a Mão de Noxus", role: "BARON", tags: ["dano_real", "cura_alta"], skills: [
    { key: "R", name: "Guilhotina de Noxus", text: "Executa causando Dano Verdadeiro massivo." }
  ]},
  { name: "Sett", title: "o Chefe", role: "BARON", tags: ["dano_real", "escudo"], skills: [
    { key: "W", name: "Casca-Grossa", text: "Escudo gigante e Dano Verdadeiro no centro." }
  ]}
];

var ITEMS = [
  { name: "Limite da Razão", price: "2800", tags: ["mr", "tenacidade", "as"], text: "+45 MR, +20% Tenacidade, +50% Velocidade de Ataque." },
  { name: "Flechatroz de Yun Tal", price: "3000", tags: ["critico", "as"], text: "+50 AD, +35% AS, até 25% Crítico." },
  { name: "Arco-escudo Imortal", price: "3000", tags: ["escudo", "salva_vidas", "critico"], text: "Salva-vidas: escudo anti-burst abaixo de 35% de vida." },
  { name: "Gume do Infinito", price: "3400", tags: ["critico", "gume"], text: "+75 AD, +25% Crítico. Críticos causam 230% de dano." },
  { name: "Sinal de Sterak", price: "3200", tags: ["escudo", "salva_vidas", "tenacidade"], text: "Salva-vidas: escudo absorve dano real + 20% Tenacidade." },
  { name: "Placa Gargolítica", price: "2900", tags: ["escudo", "armadura", "mr"], text: "Ativa gera escudo massivo." },
  { name: "Dança da Morte", price: "3300", tags: ["danca_morte", "armadura"], text: "Converte burst em sangramento (não reduz dano real)." },
  { name: "Lembrete Mortal", price: "3000", tags: ["corta_cura", "penetracao"], text: "+30% Penetração + 50% Corta-Cura." },
  { name: "Morellonomicon", price: "2650", tags: ["corta_cura", "ap"], text: "+75 AP + 50% Corta-Cura." },
  { name: "Coração Congelado", price: "2550", tags: ["armadura", "reduz_as"], text: "+80 Armadura e reduz AS inimiga em 25%." }
];

var currentRole = "ALL";
var activeHero = null;
var enemies = [];
var build = [];

function renderHome() {
  var q = document.getElementById("homeSearch").value.toLowerCase();
  var grid = document.getElementById("cardsGrid");
  grid.innerHTML = "";

  CHAMPS.filter(function(c) {
    return c.name.toLowerCase().indexOf(q) !== -1 && (currentRole === "ALL" || c.role === currentRole);
  }).forEach(function(c) {
    var card = document.createElement("div");
    card.className = "champ-card";
    var tag = c.tags[0] ? c.tags[0].replace("_", " ").toUpperCase() : "VERSATIL";
    card.innerHTML = '<img src="' + getChampPhoto(c.name) + '"><div class="card-body"><div class="card-name">' + c.name + '</div><div class="card-role">' + c.role + '</div><div class="card-tags">' + tag + '</div></div>';
    card.onclick = function() {
      activeHero = c;
      document.getElementById("homeView").style.display = "none";
      document.getElementById("detailView").style.display = "block";
      renderDetail();
    };
    grid.appendChild(card);
  });
}

function renderDetail() {
  if (!activeHero) return;
  document.getElementById("heroHeader").innerHTML = '<img src="' + getChampPhoto(activeHero.name) + '"><div><h1>' + activeHero.name + '</h1><p>' + activeHero.title + ' • Rota: <strong>' + activeHero.role + '</strong></p></div>';
  document.getElementById("skillsGrid").innerHTML = activeHero.skills.map(function(s) {
    return '<div class="skill-row"><span class="skill-key">' + s.key + '</span><strong>' + s.name + '</strong><div class="skill-text">' + s.text + '</div></div>';
  }).join("");

  var eSlots = document.getElementById("enemySlots");
  eSlots.innerHTML = "";
  for (var i = 0; i < 5; i++) {
    (function(idx) {
      var e = enemies[idx];
      var div = document.createElement("div");
      div.className = "e-slot" + (e ? " filled" : "");
      if (e) {
        div.innerHTML = '<img src="' + getChampPhoto(e.champ.name) + '"><strong style="cursor:pointer">' + e.champ.name + ' ✕</strong>';
        div.querySelector("strong").onclick = function() { enemies.splice(idx, 1); renderDetail(); };
      } else {
        div.textContent = "Inimigo " + (idx + 1);
      }
      eSlots.appendChild(div);
    })(i);
  }

  var qE = document.getElementById("enemySearch").value.toLowerCase();
  var mini = document.getElementById("miniChampList");
  mini.innerHTML = "";
  CHAMPS.filter(function(c) { return c.name.toLowerCase().indexOf(qE) !== -1; }).forEach(function(c) {
    var sel = enemies.some(function(x) { return x.champ.name === c.name; });
    var b = document.createElement("button");
    b.type = "button";
    b.className = "mini-btn" + (sel ? " selected" : "");
    b.innerHTML = '<img src="' + getChampPhoto(c.name) + '"> ' + c.name;
    b.onclick = function() {
      var idx = enemies.findIndex(function(x) { return x.champ.name === c.name; });
      if (idx > -1) enemies.splice(idx, 1);
      else if (enemies.length < 5) enemies.push({ champ: c, state: "normal" });
      renderDetail();
    };
    mini.appendChild(b);
  });

  var bSlots = document.getElementById("buildSlots");
  bSlots.innerHTML = "";
  for (var k = 0; k < 6; k++) {
    (function(idx) {
      var it = build[idx];
      var d = document.createElement("div");
      d.className = "b-slot" + (it ? " filled" : "");
      d.innerHTML = it ? '<small>SLOT ' + (idx + 1) + '</small><strong>' + it.name + '</strong>' : 'Slot ' + (idx + 1);
      if (it) d.onclick = function() { build.splice(idx, 1); renderDetail(); };
      bSlots.appendChild(d);
    })(k);
  }

  var eTags = [];
  enemies.forEach(function(x) { eTags = eTags.concat(x.champ.tags); });
  var qI = document.getElementById("itemSearch").value.toLowerCase();
  var shop = document.getElementById("shopList");
  shop.innerHTML = "";
  ITEMS.filter(function(it) { return it.name.toLowerCase().indexOf(qI) !== -1; }).forEach(function(it) {
    var obg = "";
    if (it.tags.indexOf("corta_cura") !== -1 && eTags.indexOf("cura_alta") !== -1) obg = "Obrigatório: Corta-Cura";
    if (it.name === "Limite da Razão" && (eTags.indexOf("dano_magico") !== -1 || eTags.indexOf("dano_magico_por_armadura") !== -1)) obg = "Alta Prioridade";
    if (it.tags.indexOf("salva_vidas") !== -1 && (eTags.indexOf("mobilidade_burst") !== -1 || eTags.indexOf("dano_real") !== -1)) obg = "Sobrevivência";
    var card = document.createElement("div");
    card.className = "item-tile" + (obg ? " obg" : "");
    card.innerHTML = (obg ? '<div class="badge-obg">' + obg + '</div><br>' : '') + '<strong>' + it.name + '</strong><div style="font-size:0.78rem;color:#64748b;margin-top:4px">' + it.text + '</div>';
    card.onclick = function() { if (build.length < 6) { build.push(it); renderDetail(); } };
    shop.appendChild(card);
  });

  var msgs = [];
if (eTags.indexOf("mobilidade_burst") !== -1) msgs.push('Runa Recomendada: Osso Revestido
Segura o burst inicial mesmo saindo atrás na rota.');
if (build.filter(function(x) { return x.tags.indexOf("salva_vidas") !== -1; }).length >= 2) msgs.push('Erro: Passiva Salva-Vidas Duplicada
Dois itens Salva-Vidas não acumulam escudo.');
if (build.filter(function(x) { return x.tags.indexOf("escudo") !== -1; }).length >= 2) msgs.push('Excesso de Escudo
Dois itens de escudo atrasam seu pico de dano.');
if (build[0] && build[0].tags.indexOf("gume") !== -1) msgs.push('Curva Ruim: Gume de 1º Item
Deixe para o 3º ou 4º slot.');
if (eTags.indexOf("dano_real") !== -1 && build.some(function(x) { return x.tags.indexOf("danca_morte") !== -1; })) msgs.push('Armadilha: Dança da Morte vs Dano Real
Não mitiga dano real. Use escudo.');
if (eTags.indexOf("dano_magico_por_armadura") !== -1 && !build.some(function(x) { return x.tags.indexOf("mr") !== -1; })) msgs.push('Armadilha Rammus
O reflexo dele é Dano Mágico. Faça Resistência Mágica.');
document.getElementById("diagnosisFeed").innerHTML = msgs.length ? msgs.join("") : 'Selecione inimigos e clique nos itens da loja acima.';
}
document.getElementById("homeSearch").oninput = renderHome;
document.getElementById("enemySearch").oninput = renderDetail;
document.getElementById("itemSearch").oninput = renderDetail;
document.getElementById("btnBack").onclick = function() {
document.getElementById("detailView").style.display = "none";
document.getElementById("homeView").style.display = "block";
};
var rBtns = document.querySelectorAll(".role-btn");
for (var r = 0; r < rBtns.length; r++) {
rBtns[r].onclick = function() {
for (var j = 0; j < rBtns.length; j++) rBtns[j].classList.remove("active");
this.classList.add("active");
currentRole = this.getAttribute("data-role");
renderHome();
};
}
renderHome();
