window.CAMADA_ITENS = (function() {
  var CACHE_KEY = "rift_itens_txt_v7";
  var LISTA_ITENS = [];

  var NOMES_PT = {
    "Infinity Edge": "Gume do Infinito", "Blade of the Ruined King": "Espada do Rei Destruído",
    "Bloodthirster": "Sedenta por Sangue", "The Collector": "A Coletora",
    "Essence Reaver": "Colhedor de Essência", "Navori Quickblades": "Adagas Rápidas Navori",
    "Rapid Firecannon": "Canhão Fumegante", "Phantom Dancer": "Dançarina Fantasma",
    "Runaan's Hurricane": "Furacão de Runaan", "Immortal Shieldbow": "Arco-Escudo Imortal",
    "Magnetic Blaster": "Hexótica C44", "Demonhunter Darts": "Dardos de Caça-Demônios",
    "Terminus": "Terminus", "Wit's End": "Limite da Razão",
    "Mortal Reminder": "Lembrete Mortal", "Serylda's Grudge": "Rancor de Serylda",
    "Manamune": "Manamune", "Muramana": "Muramana", "Trinity Force": "Força da Trindade",
    "Black Cleaver": "Cutelo Negro", "Divine Sunderer": "Ruptor Divino",
    "Death's Dance": "Dança da Morte", "Sterak's Gage": "Sinal de Sterak",
    "Guardian Angel": "Anjo Guardião", "Maw of Malmortius": "Mandíbula de Malmortius",
    "Spear of Shojin": "Lança de Shojin", "Sundered Sky": "Céu Dividido",
    "Eclipse": "Eclipse", "Titanic Hydra": "Hidra Titânica",
    "Hullbreaker": "Quebracascos", "Chempunk Chainsword": "Serrespada Quimiopunk",
    "Duskblade of Draktharr": "Crepúsculo de Draktharr", "Youmuu's Ghostblade": "Lâmina Fantasma de Youmuu",
    "Edge of Night": "Limiar da Noite", "Serpent's Fang": "Presa da Serpente",
    "Rabadon's Deathcap": "Capuz da Morte de Rabadon", "Infinity Orb": "Orbe do Infinito",
    "Oceanid's Trident": "Tridente da Oceânide", "Liandry's Torment": "Tormento de Liandry",
    "Riftmaker": "Criafendas", "Nashor's Tooth": "Dente de Na'Shor",
    "Lich Bane": "Perdição de Lich", "Luden's Echo": "Eco de Luden",
    "Hextech Rocketbelt": "Explocinturão Hextec", "Horizon Focus": "Foco do Horizonte",
    "Rylai's Crystal Scepter": "Cetro de Cristal de Rylai", "Morellonomicon": "Morellonomicon",
    "Void Staff": "Cajado do Vazio", "Cosmic Drive": "Ímpeto Cósmico",
    "Crown of the Shattered Queen": "Coroa da Rainha Despedaçada", "Rod of Ages": "Bastão das Eras",
    "Archangel's Staff": "Cajado do Arcanjo", "Seraph's Embrace": "Abraço de Seraph",
    "Sunfire Aegis": "Égide de Fogo Solar", "Thornmail": "Armadura de Espinhos",
    "Amaranth's Twinguard": "Duplaguarda de Amaranto", "Searing Crown": "Coroa Calcinante",
    "Dawnshroud": "Manto da Aurora", "Mantle of the Twelfth Hour": "Manto da Meia-noite",
    "Frozen Heart": "Coração Congelado", "Randuin's Omen": "Presságio de Randuin",
    "Heartsteel": "Coração de Aço", "Spirit Visage": "Semblante Espiritual",
    "Force of Nature": "Força da Natureza", "Warmog's Armor": "Armadura de Warmog",
    "Dead Man's Plate": "Couraça do Defunto", "Iceborn Gauntlet": "Manopla dos Glacinatas",
    "Abyssal Mask": "Máscara Abissal", "Winter's Approach": "Aproximação Invernal",
    "Fimbulwinter": "Fimbulwinter", "Harmonic Echo": "Eco Harmônico",
    "Ardent Censer": "Turíbulo Ardente", "Staff of Flowing Water": "Cajado Aquafluxo",
    "Imperial Mandate": "Mandato Imperial", "Zeke's Convergence": "Convergência de Zeke",
    "Protector's Vow": "Juramento do Protetor", "Redemption": "Redenção",
    "Yordle Trap": "Armadilha de Yordle", "Spectral Sickle": "Foice Espectral",
    "Relic Shield": "Escudo Relicário", "Black Mist Scythe": "Foice da Névoa Negra",
    "Bulwark of the Mountain": "Bastião da Montanha",
    "Plated Steelcaps": "Botas Galvanizadas de Aço", "Mercury's Treads": "Passos de Mercúrio",
    "Ionian Boots of Lucidity": "Botas Ionianas da Lucidez", "Berserker's Greaves": "Grevas do Berserker",
    "Gluttonous Greaves": "Grevas Vorazes", "Boots of Mana": "Botas de Mana",
    "Boots of Dynamism": "Botas do Dinamismo", "Boots of Speed": "Botas da Velocidade",
    "Long Sword": "Espada Longa", "Dagger": "Adaga", "Ruby Crystal": "Cristal de Rubi",
    "Cloth Armor": "Couraça de Pano", "Null-Magic Mantle": "Manto Anula-Magia",
    "Amplifying Tome": "Tomo Amplificador", "Brawler's Gloves": "Luvas do Batedor",
    "Sapphire Crystal": "Cristal de Safira", "Faerie Charm": "Amuleto da Fada",
    "Ring of Revelation": "Anel da Revelação", "Glowing Mote": "Partícula Brilhante",
    "B. F. Sword": "Espada G.p.C.", "Pickaxe": "Picareta", "Recurve Bow": "Arco Recurvo",
    "Vampiric Scepter": "Cetro Vampírico", "Cloak of Agility": "Capa da Agilidade",
    "Noonquiver": "Aljava Vespertina", "Zeal": "Zelo", "Kircheis Shard": "Estilhaço de Kircheis",
    "Serrated Dirk": "Punhal Serrilhado", "Caulfield's Warhammer": "Martelo de Guerra de Caulfield",
    "Last Whisper": "Último Sussurro", "Executioner's Calling": "Chamado do Carrasco",
    "Hexdrinker": "Hexdrinker", "Phage": "Fago", "Sheen": "Fulgor", "Stinger": "Ferrão",
    "Jaurim's Fist": "Punho de Jaurim", "Kindlegem": "Gema Ardente", "Giant's Belt": "Cinto do Gigante",
    "Chain Vest": "Cota de Malha", "Negatron Cloak": "Capa Negatron", "Bramble Vest": "Colete Espinhoso",
    "Bami's Cinder": "Brasas de Bami", "Glacial Shroud": "Proteção Glacial",
    "Warden's Mail": "Couraça do Vigia", "Spectre's Cowl": "Capuz do Espectro",
    "Winged Moonplate": "Couraça Lunar Alada", "Crystalline Bracer": "Braçadeira Cristalina",
    "Catalyst of Aeons": "Catalisador das Eras", "Needlessly Large Rod": "Bastão Desnecessariamente Grande",
    "Blasting Wand": "Varinha Explosiva", "Fiendish Codex": "Códex Demoníaco",
    "Aether Wisp": "Brisa de Éter", "Prophet's Pendant": "Pingente do Profeta",
    "Haunting Guise": "Máscara Assustadora", "Hextech Alternator": "Alternador Hextec",
    "Lost Chapter": "Capítulo Perdido", "Oblivion Orb": "Orbe do Oblívio",
    "Blighting Jewel": "Joia da Ruína", "Tear of the Goddess": "Lágrima da Deusa",
    "Forbidden Idol": "Ídolo Proibido", "Quicksilver Sash": "Bandana de Mercúrio",
    "Locket Enchant": "Medalhão dos Solari de Ferro", "Gargoyle Enchant": "Placa Gargolítica",
    "Stasis Enchant": "Estase", "Redemption Enchant": "Redenção (Encantamento)",
    "Protobelt Enchant": "Protocentro", "Quicksilver Enchant": "Mercúrio",
    "Teleport Enchant": "Teleporte", "Glorious Enchant": "Glória Íntegra",
    "Veil Enchant": "Véu", "Repulsor Enchant": "Repulsor", "Magnetron Enchant": "Magnetron"
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function lerMapaTxt(texto) {
    var mapa = {};
    if (!texto) return mapa;
    var p2 = texto.split("PARTE 2 - FICHA COMPLETA DOS ITENS")[1] || "";
    var secItens = (p2.split("PARTE 3 - RUNAS")[0]) || "";

    secItens.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      var nome = linhas[0];
      if (!nome) return;
      var preco = "", cats = "", receita = "", desc = [];

      linhas.slice(1).forEach(function(l) {
        if (l.indexOf("Preço:") === 0) preco = l.replace("Preço:", "").replace("ouro", "").trim();
        else if (l.indexOf("Categorias:") === 0) cats = l.replace("Categorias:", "").trim();
        else if (l.indexOf("Receita:") === 0) receita = l.replace("Receita:", "").trim();
        else if (l.indexOf("Aprimora") !== 0 && l.indexOf("Usado em:") !== 0 && l.indexOf("Descrição:") !== 0) desc.push(l);
      });

      var listaRec = (receita && receita !== "-" && receita.indexOf("sem receita") === -1)
        ? receita.split("+").map(function(x) { return x.trim(); }).filter(Boolean)
        : [];

      mapa[norm(nome)] = { nomePt: nome, preco: preco, cats: cats, receita: listaRec, desc: desc.join(" | ") };
    });
    return mapa;
  }

  function fundirDados(txtAntigo) {
    var db = window.DADOS_WR_ITENS || {};
    var mapaTxt = lerMapaTxt(txtAntigo);
    var lista = [];

    // 1. O dados_itens.js define EXCLUSIVAMENTE os itens ativos no jogo
    Object.keys(db).forEach(function(nomeEn) {
      var obj = db[nomeEn];
      if (!obj || !obj.texto) return;

      var grupo = (obj.grupo || "").toLowerCase();
      var txtEn = obj.texto;
      var low = txtEn.toLowerCase();

      if (grupo.indexOf("removed") !== -1 || grupo.indexOf("trinket") !== -1 || grupo.indexOf("special") !== -1) return;
      if (low.indexOf("trinket") !== -1 || low.indexOf("sweeper") !== -1 || nomeEn.toLowerCase().indexOf("ward") !== -1 || nomeEn.toLowerCase().indexOf("lens") !== -1) return;

      var nomePt = NOMES_PT[nomeEn] || nomeEn;
      var infoTxt = mapaTxt[norm(nomePt)] || mapaTxt[norm(nomeEn)] || null;

      var matchPreco = txtEn.match(/\b(\d{3,4})\b/);
      var preco = (infoTxt && infoTxt.preco) ? infoTxt.preco : (matchPreco ? matchPreco[1] : "0");

      var tier = "COMPLETO";
      if (grupo.indexOf("basic") !== -1) tier = "BASICO";
      else if (grupo.indexOf("mid") !== -1) tier = "MEDIO";

      // 2. Usa a separacao de categorias do itens.txt quando existir; senao usa Raio-X automatico
      var cats = (infoTxt && infoTxt.cats && infoTxt.cats !== "-") ? infoTxt.cats : "";
      if (!cats) {
        var autoCats = [];
        if (grupo.indexOf("boot") !== -1 || nomeEn.toLowerCase().indexOf("enchant") !== -1) autoCats.push("Botas");
        else if (low.indexOf("tribute") !== -1 || low.indexOf("spoils of war") !== -1) autoCats.push("Suporte");
        else {
          if (low.indexOf("attack damage") !== -1) autoCats.push("Lutador", "Atirador");
          if (low.indexOf("armor penetration") !== -1) autoCats.push("Assassino");
          if (low.indexOf("ability power") !== -1) autoCats.push("Mágico");
          if (low.indexOf("armor") !== -1 || low.indexOf("magic resistance") !== -1 || low.indexOf("max health") !== -1) autoCats.push("Defesa");
          if (low.indexOf("heal and shield") !== -1) autoCats.push("Suporte");
          if (autoCats.length === 0) autoCats.push("Lutador");
        }
        cats = autoCats.join(", ");
      }

// 3. Usa a receita do itens.txt (filtrando componentes que nao existem mais)
var receita = (infoTxt && infoTxt.receita && infoTxt.receita.length) ? infoTxt.receita : [];
// 4. Tags taticas para o Julgamento Final
var tags = [];
if (low.indexOf("lifeline") !== -1) tags.push("salva_vidas");
if (low.indexOf("shield") !== -1) tags.push("escudo");
if (low.indexOf("grievous wounds") !== -1) tags.push("corta_cura");
if (low.indexOf("magic resistance") !== -1) tags.push("mr");
if (low.indexOf("armor") !== -1 && low.indexOf("penetration") === -1) tags.push("armadura");
if (low.indexOf("tenacity") !== -1) tags.push("tenacidade");
if (low.indexOf("armor penetration") !== -1) tags.push("penetracao_armadura");
if (low.indexOf("magic penetration") !== -1) tags.push("penetracao_magica");
if (low.indexOf("reduce shields") !== -1 || low.indexOf("shield reaver") !== -1) tags.push("quebra_escudo");
if (low.indexOf("critical") !== -1) tags.push("critico");
if (low.indexOf("ability power") !== -1) tags.push("ap");
if (low.indexOf("attack damage") !== -1) tags.push("ad");
if (nomeEn === "Infinity Edge") tags.push("gume");
if (nomeEn === "Rabadon's Deathcap") tags.push("rabadon");
if (nomeEn === "Death's Dance") tags.push("danca_morte");
lista.push({
nome: nomePt,
nomeEn: nomeEn,
preco: preco,
cats: cats,
tier: tier,
receita: receita,
tags: tags,
imgLocal: obj.img || "",
desc: (infoTxt && infoTxt.desc) ? infoTxt.desc : txtEn.replace(/\n+/g, " | ")
});
});
LISTA_ITENS = lista;
}
var salvo = "";
try { salvo = localStorage.getItem(CACHE_KEY) || ""; } catch (e) {}
fundirDados(salvo);
fetch("itens.txt")
.then(function(r) { return r.ok ? r.text() : Promise.reject(); })
.then(function(txt) {
if (txt) {
try { localStorage.setItem(CACHE_KEY, txt); } catch (e) {}
fundirDados(txt);
if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
}
}).catch(function() {});
return {
itens: function() { if (!LISTA_ITENS.length) fundirDados(salvo); return LISTA_ITENS; },
arvoresRunas: function() { return {}; },
feiticos: function() { return []; },
carregarManual: function(txt) { fundirDados(txt || salvo); },
mapaEn: function() {
var inv = {};
Object.keys(NOMES_PT).forEach(function(en) { inv[NOMES_PT[en].toLowerCase()] = en; });
return inv;
}
};
})();
