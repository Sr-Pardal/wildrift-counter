window.CAMADA_ITENS = (function() {
  var CACHE_KEY = "rift_itens_txt_v9";
  var LISTA_ITENS = [];

  var NOMES_PT = {
    // --- ITENS DE ATIRADOR / CRÍTICO / VELOCIDADE DE ATAQUE ---
    "Statikk Shiv": "Faca de Statikk",
    "Bloodletter's Curse": "Maldição da Sanguessuga",
    "Diadem of Songs": "Diadema das Canções",
    "Whispering Circlet": "Diadema Sussurrante",
    "Dusk and Dawn": "Crepúsculo e Aurora",
    "Radiant Virtue": "Virtude Radiante",
    "Mejai's Soulstealer": "Ladrão de Almas de Mejai",
    "Awakened Soulstealer": "Ladrão de Almas Desperto",
    "Psychic Projector": "Projetor Psíquico",
    "Dawncore": "Núcleo da Alvorada",
    "Goredrinker": "Hemodrenário",
    "Stridebreaker": "Quebrapassos",
    "Mercurial Scimitar": "Cimitarra Mercurial",
    "Axiom Arc": "Arco do Axioma",
    "Hellfire Hatchet": "Machado Infernal",
    "Spectral Cutlass": "Alfanje Espectral",
    "Atma's Reckoning": "Acerto de Contas de Atma",
    "Mogul's Mail": "Cota de Magnata",
    "Galeforce": "Força do Vendaval",
    "Yun Tal Wildarrows": "Flechas Selvagens de Yun Tal",
    "Infinity Edge": "Gume do Infinito",
    "Blade of the Ruined King": "Espada do Rei Destruído",
    "Bloodthirster": "Sedenta por Sangue",
    "The Collector": "A Coletora",
    "Essence Reaver": "Colhedor de Essência",
    "Navori Quickblades": "Adagas Rápidas Navori",
    "Rapid Firecannon": "Canhão Fumegante",
    "Phantom Dancer": "Dançarina Fantasma",
    "Runaan's Hurricane": "Furacão de Runaan",
    "Immortal Shieldbow": "Arco-Escudo Imortal",
    "Hexoptics C44": "Hexótica C44",
    "Fiendhunter Bolts": "Dardos de Caça-Demônios",
    "Terminus": "Terminus",
    "Wit's End": "Limite da Razão",
    "Mortal Reminder": "Lembrete Mortal",
    "Serylda's Grudge": "Rancor de Serylda",
    "Lord Dominik's Regards": "Lembranças do Lorde Dominik",
    "Stormrazor": "Navalha da Tempestade",
    "Kraken Slayer": "Mata-Cráquens",
    "Guinsoo's Rageblade": "Lâmina da Fúria de Guinsoo",
    "Manamune": "Manamune",
    "Muramana": "Muramana",

    // --- LUTADOR / ASSASSINO ---
    "Trinity Force": "Força da Trindade",
    "Black Cleaver": "Cutelo Negro",
    "Divine Sunderer": "Ruptor Divino",
    "Death's Dance": "Dança da Morte",
    "Sterak's Gage": "Sinal de Sterak",
    "Guardian Angel": "Anjo Guardião",
    "Maw of Malmortius": "Mandíbula de Malmortius",
    "Spear of Shojin": "Lança de Shojin",
    "Sundered Sky": "Céu Dividido",
    "Eclipse": "Eclipse",
    "Titanic Hydra": "Hidra Titânica",
    "Ravenous Hydra": "Hidra Raivosa",
    "Experimental Hexplate": "Hexoplaca Experimental",
    "Overlord's Bloodmail": "Malha Sangrenta do Suserano",
    "Hullbreaker": "Quebracascos",
    "Chempunk Chainsword": "Serrespada Quimiopunk",
    "Duskblade of Draktharr": "Crepúsculo de Draktharr",
    "Youmuu's Ghostblade": "Lâmina Fantasma de Youmuu",
    "Edge of Night": "Limiar da Noite",
    "Serpent's Fang": "Presa da Serpente",
    "Opportunity": "Oportunidade",
    "Hubris": "Húbris",
    "Profane Hydra": "Hidra Profana",

    // --- MÁGICO / AP ---
    "Malignance": "Malevolência",
    "Blackfire Torch": "Tocha de Fogo Negro",
    "Cryptbloom": "Florescer Mortífero",
    "Stormsurge": "Ímpeto da Tormenta",
    "Shadowflame": "Chama Sombria",
    "Rabadon's Deathcap": "Capuz da Morte de Rabadon",
    "Infinity Orb": "Orbe do Infinito",
    "Oceanid's Trident": "Tridente da Oceânide",
    "Liandry's Torment": "Tormento de Liandry",
    "Riftmaker": "Criafendas",
    "Nashor's Tooth": "Dente de Na'Shor",
    "Lich Bane": "Perdição de Lich",
    "Luden's Echo": "Eco de Luden",
    "Hextech Rocketbelt": "Explocinturão Hextec",
    "Horizon Focus": "Foco do Horizonte",
    "Rylai's Crystal Scepter": "Cetro de Cristal de Rylai",
    "Morellonomicon": "Morellonomicon",
    "Void Staff": "Cajado do Vazio",
    "Cosmic Drive": "Ímpeto Cósmico",
    "Crown of the Shattered Queen": "Coroa da Rainha Despedaçada",
    "Rod of Ages": "Bastão das Eras",
    "Archangel's Staff": "Cajado do Arcanjo",
    "Seraph's Embrace": "Abraço de Seraph",
    "Banshee's Veil": "Véu da Banshee",
    "Zhonya's Hourglass": "Ampulheta de Zhonya",

    // --- TANQUE / DEFESA ---
    "Kaenic Rookern": "Rookern Caênico",
    "Unending Despair": "Desespero Eterno",
    "Hollow Radiance": "Resplendor Vazio",
    "Jak'Sho, The Protean": "Jak'Sho, o Inconstante",
    "Sunfire Aegis": "Égide de Fogo Solar",
    "Thornmail": "Armadura de Espinhos",
    "Amaranth's Twinguard": "Duplaguarda de Amaranto",
    "Searing Crown": "Coroa Calcinante",
    "Dawnshroud": "Manto da Aurora",
    "Mantle of the Twelfth Hour": "Manto da Meia-noite",
    "Frozen Heart": "Coração Congelado",
    "Randuin's Omen": "Presságio de Randuin",
    "Heartsteel": "Coração de Aço",
    "Spirit Visage": "Semblante Espiritual",
    "Force of Nature": "Força da Natureza",
    "Warmog's Armor": "Armadura de Warmog",
    "Dead Man's Plate": "Couraça do Defunto",
    "Iceborn Gauntlet": "Manopla dos Glacinatas",
    "Abyssal Mask": "Máscara Abissal",
    "Winter's Approach": "Aproximação Invernal",
    "Fimbulwinter": "Fimbulwinter",

    // --- SUPORTE ---
    "Echoes of Helia": "Ecos de Helia",
    "Dream Maker": "Criador de Sonhos",
    "Celestial Opposition": "Oposição Celestial",
    "Solstice Sleigh": "Trenó do Solstício",
    "Bloodsong": "Canção de Sangue",
    "Zaz'Zak's Realmspike": "Espinho do Reino de Zaz'Zak",
    "Harmonic Echo": "Eco Harmônico",
    "Ardent Censer": "Turíbulo Ardente",
    "Staff of Flowing Water": "Cajado Aquafluxo",
    "Imperial Mandate": "Mandato Imperial",
    "Zeke's Convergence": "Convergência de Zeke",
    "Protector's Vow": "Juramento do Protetor",
    "Redemption": "Redenção",
    "Mikael's Blessing": "Bênção de Mikael",
    "Shurelya's Battlesong": "Hino Bélico de Shurelya",
    "Yordle Trap": "Armadilha de Yordle",
    "Spectral Sickle": "Foice Espectral",
    "Relic Shield": "Escudo Relicário",
    "Ancient Coin": "Moeda Antiga",
    "Black Mist Scythe": "Foice da Névoa Negra",
    "Bulwark of the Mountain": "Bastião da Montanha",
    "Talisman of Ascension": "Talismã da Ascensão",

    // --- BOTAS & ENCANTAMENTOS ---
    "Plated Steelcaps": "Botas Galvanizadas de Aço",
    "Mercury's Treads": "Passos de Mercúrio",
    "Ionian Boots of Lucidity": "Botas Ionianas da Lucidez",
    "Berserker's Greaves": "Grevas do Berserker",
    "Gluttonous Greaves": "Grevas Vorazes",
    "Boots of Mana": "Botas de Mana",
    "Boots of Dynamism": "Botas do Dinamismo",
    "Boots of Speed": "Botas da Velocidade",
    "Armorcrusher Boots": "Botas Esmaga-Armaduras",
    "Immortal Treads": "Passos Imortais",
    "Locket of the Iron Solari": "Medalhão dos Solari de Ferro",
    "Gargoyle Stoneplate": "Placa Gargolítica",

    // --- COMPONENTES BÁSICOS E MÉDIOS ---
    "Long Sword": "Espada Longa",
    "Dagger": "Adaga",
    "Ruby Crystal": "Cristal de Rubi",
    "Cloth Armor": "Couraça de Pano",
    "Null-Magic Mantle": "Manto Anula-Magia",
    "Amplifying Tome": "Tomo Amplificador",
    "Brawler's Gloves": "Luvas do Batedor",
    "Sapphire Crystal": "Cristal de Safira",
    "Faerie Charm": "Amuleto da Fada",
    "Ring of Revelation": "Anel da Revelação",
    "Glowing Mote": "Partícula Brilhante",
    "B. F. Sword": "Espada G.p.C.",
    "Pickaxe": "Picareta",
    "Recurve Bow": "Arco Recurvo",
    "Vampiric Scepter": "Cetro Vampírico",
    "Cloak of Agility": "Capa da Agilidade",
    "Noonquiver": "Aljava Vespertina",
    "Zeal": "Zelo",
    "Kircheis Shard": "Estilhaço de Kircheis",
    "Serrated Dirk": "Punhal Serrilhado",
    "Caulfield's Warhammer": "Martelo de Guerra de Caulfield",
    "Last Whisper": "Último Sussurro",
    "Executioner's Calling": "Chamado do Carrasco",
    "Hexdrinker": "Hexdrinker",
    "Phage": "Fago",
    "Sheen": "Fulgor",
    "Stinger": "Ferrão",
    "Jaurim's Fist": "Punho de Jaurim",
    "Kindlegem": "Gema Ardente",
    "Giant's Belt": "Cinto do Gigante",
    "Chain Vest": "Cota de Malha",
    "Negatron Cloak": "Capa Negatron",
    "Bramble Vest": "Colete Espinhoso",
    "Bami's Cinder": "Brasas de Bami",
    "Glacial Shroud": "Proteção Glacial",
    "Warden's Mail": "Couraça do Vigia",
    "Spectre's Cowl": "Capuz do Espectro",
    "Winged Moonplate": "Couraça Lunar Alada",
    "Catalyst of Aeons": "Catalisador das Eras",
    "Needlessly Large Rod": "Bastão Desnecessariamente Grande",
    "Blasting Wand": "Varinha Explosiva",
    "Fiendish Codex": "Códex Demoníaco",
    "Aether Wisp": "Brisa de Éter",
    "Haunting Guise": "Máscara Assustadora",
    "Hextech Alternator": "Alternador Hextec",
    "Lost Chapter": "Capítulo Perdido",
    "Oblivion Orb": "Orbe do Oblívio",
    "Blighting Jewel": "Joia da Ruína",
    "Fated Ashes": "Cinzas Fatídicas",
    "Void Amethyst": "Ametista do Vazio",
    "Seeker's Armguard": "Armaguarda da Caçadora",
    "Verdant Barrier": "Barreira Verdejante",
    "Tear of the Goddess": "Lágrima da Deusa",
    "Forbidden Idol": "Ídolo Proibido",
    "Bandleglass Mirror": "Espelho de Bandópolis",
    "Chalice of Harmony": "Cálice da Harmonia",
    "Quicksilver Sash": "Bandana de Mercúrio"
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function mapearTxt(txt) {
    var mapa = {};
    if (!txt) return mapa;
    var p2 = txt.split("PARTE 2 - FICHA COMPLETA DOS ITENS")[1] || "";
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

    function inferirCategoriaNovo(nomeEn, tierSec) {
    if (tierSec === "Boots") return "Botas";
    var n = nomeEn.toLowerCase();

    if (/(diadem|circlet|dawncore|echo|censer|flowing|mandate|zeke|vow|redemption|helia|virtue|shurelya|mikael|locket|sickle|shield|scythe|bulwark|idol|mirror|chalice)/.test(n)) {
      return "Suporte";
    }
    if (/(bloodletter|dusk and dawn|mejai|soulstealer|projector|actualizer|perplexity|torch|malignance|cryptbloom|stormsurge|shadowflame|rabadon|orb|trident|liandry|riftmaker|nashor|lich|luden|rocketbelt|horizon|rylai|morello|void|cosmic|queen|ages|archangel|seraph|rod|wand|codex|wisp|guise|alternator|chapter|ashes|amethyst|barrier|armguard|tome|banshee|zhonya)/.test(n)) {
      return "Mágico";
    }
    if (/(rookern|despair|radiance|aegis|mail|heartsteel|visage|nature|warmog|plate|gauntlet|mask|winter|fimbulwinter|twinguard|crown|dawnshroud|mantle|vest|cowl|cloak|belt|armor|shroud|bracer)/.test(n)) {
      return "Defesa";
    }
    if (/(statikk|wildarrows|collector|infinity|ruined|bloodthirster|reaver|navori|firecannon|phantom|runaan|shieldbow|hexoptics|fiendhunter|terminus|wit|kraken|dominik|stormrazor|guinsoo|galeforce|mercurial|bow|quiver|zeal|shard|gloves|dagger)/.test(n)) {
      return "Atirador";
    }
    if (/(duskblade|youmuu|edge of night|serpent|dirk|eclipse|axiom|opportunity|hubris|profane|hellfire|cutlass)/.test(n)) {
      return "Assassino";
    }
    return "Lutador";
  }


  function construirLista(txt, jsonItens) {
    var mapaTxt = mapearTxt(txt);
    var lista = [];

    if (Array.isArray(jsonItens) && jsonItens.length > 0) {
      jsonItens.forEach(function(it) {
        if (!it || !it.nome) return;
        var nomeEn = it.nome;
        var nomePt = NOMES_PT[nomeEn] || nomeEn;
        var infoTxt = mapaTxt[norm(nomePt)] || mapaTxt[norm(nomeEn)] || null;

        var tier = "COMPLETO";
        if (it.tier === "Basic items") tier = "BASICO";
        else if (it.tier === "Mid tier items") tier = "MEDIO";

        var cats = (infoTxt && infoTxt.cats && infoTxt.cats !== "-") ? infoTxt.cats : inferirCategoriaNovo(nomeEn, it.tier);
        var desc = it.desc ? it.desc : ((infoTxt && infoTxt.desc) ? infoTxt.desc : ("Item oficial (" + (it.tier || "Wild Rift") + ")."));
        var preco = it.preco ? it.preco : ((infoTxt && infoTxt.preco) ? infoTxt.preco : (tier === "BASICO" ? "500" : (tier === "MEDIO" ? "1100" : "3000")));
        var recBruta = (infoTxt && infoTxt.receita && infoTxt.receita.length) ? infoTxt.receita : (it.receita || []);
        var receita = recBruta.map(function(r) { return NOMES_PT[r] || r; });

        var low = (nomePt + " " + nomeEn + " " + desc).toLowerCase();
        var tags = [];
        if (low.indexOf("salva-vidas") !== -1 || low.indexOf("lifeline") !== -1 || low.indexOf("shieldbow") !== -1 || low.indexOf("sterak") !== -1 || low.indexOf("malmortius") !== -1) tags.push("salva_vidas");
        if (low.indexOf("escudo") !== -1 || low.indexOf("shield") !== -1) tags.push("escudo");
if (low.indexOf("feridas dolorosas") !== -1 || low.indexOf("corta cura") !== -1 || low.indexOf("mortal") !== -1 || low.indexOf("morello") !== -1 || low.indexOf("chempunk") !== -1 || low.indexOf("thornmail") !== -1) tags.push("corta_cura");
if (low.indexOf("resistência mágica") !== -1 || cats === "Defesa" && /(rookern|visage|nature|mask|maw)/.test(nomeEn.toLowerCase())) tags.push("mr");
if (low.indexOf("armadura") !== -1 && low.indexOf("penetração") === -1) tags.push("armadura");
if (low.indexOf("tenacidade") !== -1 || low.indexOf("mercury") !== -1 || low.indexOf("immortal treads") !== -1) tags.push("tenacidade");
if (low.indexOf("penetração de armadura") !== -1 || /(dominik|mortal|serylda|cleaver|terminus)/.test(nomeEn.toLowerCase())) tags.push("penetracao_armadura");
if (low.indexOf("penetração mágica") !== -1 || /(void|cryptbloom|orb|malignance)/.test(nomeEn.toLowerCase())) tags.push("penetracao_magica");
if (low.indexOf("reduz escudos") !== -1 || nomeEn.indexOf("Oceanid") !== -1 || nomeEn.indexOf("Serpent") !== -1) tags.push("quebra_escudo");
if (low.indexOf("crítico") !== -1 || low.indexOf("critical") !== -1) tags.push("critico");
if (cats.indexOf("Mágico") !== -1) tags.push("ap");
if (cats.indexOf("Lutador") !== -1 || cats.indexOf("Atirador") !== -1 || cats.indexOf("Assassino") !== -1) tags.push("ad");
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
desc: desc
});
});
}
if (lista.length > 0) LISTA_ITENS = lista;
}
var salvoTxt = "";
try { salvoTxt = localStorage.getItem(CACHE_KEY) || ""; } catch (e) {}
Promise.all([
fetch("itens.txt").then(function(r) { return r.ok ? r.text() : ""; }).catch(function() { return ""; }),
fetch("dados/itens.json").then(function(r) { return r.ok ? r.json() : []; }).catch(function() { return []; })
]).then(function(res) {
var txt = res[0] || salvoTxt;
if (res[0]) { try { localStorage.setItem(CACHE_KEY, res[0]); } catch (e) {} }
construirLista(txt, res[1]);
if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
});
  var CACHE_DESC_KEY = "rift_desc_itens_wiki_v1";
  var CACHE_DESC = {};
  try { CACHE_DESC = JSON.parse(localStorage.getItem(CACHE_DESC_KEY) || "{}"); } catch (e) {}

  function buscarDescWiki(itemObj) {
    if (!itemObj || !itemObj.nomeEn) return;
    var nomeEn = itemObj.nomeEn;

    if (CACHE_DESC[nomeEn]) {
      itemObj.desc = CACHE_DESC[nomeEn].desc;
      if (CACHE_DESC[nomeEn].preco) itemObj.preco = CACHE_DESC[nomeEn].preco;
      return;
    }

    if (itemObj._buscando) return;
    itemObj._buscando = true;

    var pagina = "WR:" + nomeEn.trim().replace(/\s+/g, "_");
    var url = "https://leagueoflegends.com" + encodeURIComponent(pagina) + "&prop=text&format=json&origin=*";

    fetch(url)
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(json) {
        var html = json && json.parse && json.parse.text && json.parse.text["*"];
        if (!html) return;

        var doc = new DOMParser().parseFromString(html, "text/html");
        var infobox = doc.querySelector(".infobox, aside, table");
        if (!infobox) return;

        var linhas = (infobox.innerText || "").split("\n").map(function(l) { return l.trim(); }).filter(Boolean);
        var precoAchado = "";
        var statusEPassivas = [];

        linhas.forEach(function(l) {
          if (!precoAchado && /^\d{3,4}$/.test(l)) precoAchado = l;
          else if (/^(\+\d+|UNIQUE|PASSIVE|ACTIVE|Stats|Effects)/i.test(l) || l.length > 25) {
            if (!/^(Recipe|Builds|Item|Tier|Cost|Sell|Limitations)/i.test(l)) {
              statusEPassivas.push(l);
            }
          }
        });

        if (statusEPassivas.length > 0) {
          var descFinal = statusEPassivas.slice(0, 6).join(" | ");
          itemObj.desc = descFinal;
          if (precoAchado) itemObj.preco = precoAchado;
          CACHE_DESC[nomeEn] = { desc: descFinal, preco: precoAchado };
          try { localStorage.setItem(CACHE_DESC_KEY, JSON.stringify(CACHE_DESC)); } catch (e) {}
          if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
        }
      })
      .catch(function() {});
  }

  return {
    itens: function() {
      LISTA_ITENS.forEach(function(it) {
        if (CACHE_DESC[it.nomeEn]) {
          it.desc = CACHE_DESC[it.nomeEn].desc;
          if (CACHE_DESC[it.nomeEn].preco) it.preco = CACHE_DESC[it.nomeEn].preco;
        } else if (it.desc.indexOf("Item oficial do patch atual") === 0) {
          buscarDescWiki(it);
        }
      });
      return LISTA_ITENS;
    },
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

