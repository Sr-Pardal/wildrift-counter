window.CAMADA_ITENS = (function() {
  var CACHE_KEY = "rift_itens_txt_v8";
  var LISTA_ITENS = [];

  var NOMES_PT = {
    "Infinity Edge": "Gume do Infinito", "Blade of the Ruined King": "Espada do Rei Destruído",
    "Bloodthirster": "Sedenta por Sangue", "The Collector": "A Coletora",
    "Essence Reaver": "Colhedor de Essência", "Navori Quickblades": "Adagas Rápidas Navori",
    "Rapid Firecannon": "Canhão Fumegante", "Phantom Dancer": "Dançarina Fantasma",
    "Runaan's Hurricane": "Furacão de Runaan", "Immortal Shieldbow": "Arco-Escudo Imortal",
    "Hexoptics C44": "Hexótica C44", "Fiendhunter Bolts": "Dardos de Caça-Demônios",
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
    "Armorcrusher Boots": "Botas Esmaga-Armaduras", "Immortal Treads": "Passos Imortais",
    "Long Sword": "Espada Longa", "Dagger": "Adaga", "Ruby Crystal": "Cristal de Rubi",
    "Cloth Armor": "Couraça de Pano", "Null-Magic Mantle": "Manto Anula-Magia",
    "Amplifying Tome": "Tomo Amplificador", "Brawler's Gloves": "Luvas do Batedor",
    "Sapphire Crystal": "Cristal de Safira", "Faerie Charm": "Amuleto da Fada",
    "Ring of Revelation": "Anel da Revelação", "B. F. Sword": "Espada G.p.C.",
    "Pickaxe": "Picareta", "Recurve Bow": "Arco Recurvo", "Vampiric Scepter": "Cetro Vampírico",
    "Cloak of Agility": "Capa da Agilidade", "Noonquiver": "Aljava Vespertina",
    "Zeal": "Zelo", "Kircheis Shard": "Estilhaço de Kircheis",
    "Serrated Dirk": "Punhal Serrilhado", "Caulfield's Warhammer": "Martelo de Guerra de Caulfield",
    "Last Whisper": "Último Sussurro", "Executioner's Calling": "Chamado do Carrasco",
    "Hexdrinker": "Hexdrinker", "Phage": "Fago", "Sheen": "Fulgor", "Stinger": "Ferrão",
    "Jaurim's Fist": "Punho de Jaurim", "Kindlegem": "Gema Ardente", "Giant's Belt": "Cinto do Gigante",
    "Chain Vest": "Cota de Malha", "Negatron Cloak": "Capa Negatron", "Bramble Vest": "Colete Espinhoso",
    "Bami's Cinder": "Brasas de Bami", "Glacial Shroud": "Proteção Glacial",
    "Warden's Mail": "Couraça do Vigia", "Spectre's Cowl": "Capuz do Espectro",
    "Winged Moonplate": "Couraça Lunar Alada", "Catalyst of Aeons": "Catalisador das Eras",
    "Needlessly Large Rod": "Bastão Desnecessariamente Grande", "Blasting Wand": "Varinha Explosiva",
    "Fiendish Codex": "Códex Demoníaco", "Aether Wisp": "Brisa de Éter",
    "Haunting Guise": "Máscara Assustadora", "Hextech Alternator": "Alternador Hextec",
    "Lost Chapter": "Capítulo Perdido", "Oblivion Orb": "Orbe do Oblívio",
    "Tear of the Goddess": "Lágrima da Deusa", "Forbidden Idol": "Ídolo Proibido",
    "Quicksilver Sash": "Bandana de Mercúrio", "Locket of the Iron Solari": "Medalhão dos Solari de Ferro",
    "Gargoyle Stoneplate": "Placa Gargolítica", "Zhonya's Hourglass": "Estase"
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function construirLista(txt, jsonItens) {
    if (!txt) return;
    var ativosWiki = null;
    if (Array.isArray(jsonItens) && jsonItens.length > 0) {
      ativosWiki = {};
      jsonItens.forEach(function(it) {
        if (it && it.nome) {
          ativosWiki[norm(it.nome)] = it;
          if (NOMES_PT[it.nome]) ativosWiki[norm(NOMES_PT[it.nome])] = it;
        }
      });
    }

    var p2 = txt.split("PARTE 2 - FICHA COMPLETA DOS ITENS")[1] || "";
    var secItens = (p2.split("PARTE 3 - RUNAS")[0]) || "";
    var lista = [];

    secItens.split("### ").slice(1).forEach(function(bloco) {
      var linhas = bloco.split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
      var nome = linhas[0];
      if (!nome) return;

      // Se o dados/itens.json ja carregou, filtra para manter apenas os itens ativos no jogo
      if (ativosWiki && !ativosWiki[norm(nome)]) return;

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

      var tier = listaRec.length >= 2 ? "COMPLETO" : (listaRec.length === 1 ? "MEDIO" : "BASICO");
      if ((cats || "").toLowerCase().indexOf("botas") !== -1) tier = "COMPLETO";

      var low = (nome + " " + desc.join(" ")).toLowerCase();
      var tags = [];
      if (low.indexOf("salva-vidas") !== -1 || low.indexOf("lifeline") !== -1) tags.push("salva_vidas");
      if (low.indexOf("escudo") !== -1) tags.push("escudo");
      if (low.indexOf("feridas dolorosas") !== -1 || low.indexOf("corta cura") !== -1) tags.push("corta_cura");
      if (low.indexOf("resistência mágica") !== -1) tags.push("mr");
      if (low.indexOf("armadura") !== -1 && low.indexOf("penetração") === -1) tags.push("armadura");
      if (low.indexOf("tenacidade") !== -1) tags.push("tenacidade");
      if (low.indexOf("penetração de armadura") !== -1) tags.push("penetracao_armadura");
      if (low.indexOf("penetração mágica") !== -1) tags.push("penetracao_magica");
      if (low.indexOf("reduz escudos") !== -1 || nome.indexOf("Tridente") !== -1 || nome.indexOf("Serpente") !== -1) tags.push("quebra_escudo");
      if (low.indexOf("crítico") !== -1) tags.push("critico");
      if (low.indexOf("poder de habilidade") !== -1) tags.push("ap");
      if (low.indexOf("dano de ataque") !== -1) tags.push("ad");
      if (nome === "Gume do Infinito") tags.push("gume");
      if (nome === "Capuz da Morte de Rabadon") tags.push("rabadon");
      if (nome === "Dança da Morte") tags.push("danca_morte");

      lista.push({
        nome: nome,
        preco: preco || "0",
        cats: cats || "Lutador",
        tier: tier,
        receita: listaRec,
        tags: tags,
        desc: desc.join(" | ")
      });
    });

    if (lista.length > 0) LISTA_ITENS = lista;
  }

  var salvoTxt = "";
  try { salvoTxt = localStorage.getItem(CACHE_KEY) || ""; } catch (e) {}
  construirLista(salvoTxt, null);

  Promise.all([
    fetch("itens.txt").then(function(r) { return r.ok ? r.text() : ""; }).catch(function() { return ""; }),
    fetch("dados/itens.json").then(function(r) { return r.ok ? r.json() : []; }).catch(function() { return []; })
  ]).then(function(res) {
    var txt = res[0] || salvoTxt;
    if (res[0]) { try { localStorage.setItem(CACHE_KEY, res[0]); } catch (e) {} }
construirLista(txt, res[1]);
if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
});
return {
itens: function() { if (!LISTA_ITENS.length) construirLista(salvoTxt, null); return LISTA_ITENS; },
arvoresRunas: function() { return {}; },
feiticos: function() { return []; },
carregarManual: function(txt) { construirLista(txt || salvoTxt, null); },
mapaEn: function() {
var inv = {};
Object.keys(NOMES_PT).forEach(function(en) { inv[NOMES_PT[en].toLowerCase()] = en; });
return inv;
}
};
})();
