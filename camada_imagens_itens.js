window.CAMADA_IMAGENS_ITENS = (function() {
  var CACHE_WIKI_KEY = "rift_wiki_itens_oficiais_v1";
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var CATALOGO_WIKI = {};
  try { CATALOGO_WIKI = JSON.parse(localStorage.getItem(CACHE_WIKI_KEY) || "{}"); } catch (e) {}

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem("rift_mapa_itens_v6") || "{}"); } catch (e) {}

  // Dicionario PT-BR -> Nome oficial em Ingles no Wild Rift
  var TRADUCAO_EN = {
    "proteção glacial": "Glacial Shroud", "broquel glacial": "Glacial Shroud",
    "eco harmônico": "Harmonic Echo", "mandato imperial": "Imperial Mandate",
    "cajado fluido": "Staff of Flowing Water", "promessa do protetor": "Protector's Vow",
    "convergência de zeke": "Zeke's Convergence", "turíbulo ardente": "Ardent Censer",
    "sementário de ixtal": "Ixtali Seedjar", "hino bélico de shurelya": "Shurelya's Battlesong",
    "foice espectral": "Spectral Sickle", "escudo relicário": "Relic Shield",
    "moeda antiga": "Ancient Coin", "adagas rápidas navori": "Navori Quickblades",
    "muramana": "Muramana", "manamune": "Manamune",
    "abraço de seraph": "Seraph's Embrace", "cajado do arcanjo": "Archangel's Staff",
    "armadura de espinhos": "Thornmail", "bastão das eras": "Rod of Ages",
    "cajado do vazio": "Void Staff", "canhão fumegante": "Rapid Firecannon",
    "coração congelado": "Frozen Heart", "coração de aço": "Heartsteel",
    "crepúsculo de draktharr": "Duskblade of Draktharr", "gume do infinito": "Infinity Edge",
    "limite da razão": "Wit's End", "arco-escudo imortal": "Immortal Shieldbow",
    "sinal de sterak": "Sterak's Gage", "dança da morte": "Death's Dance",
    "lembrete mortal": "Mortal Reminder", "morellonomicon": "Morellonomicon",
    "flechatroz de yun tal": "Yun Tal Wildarrows", "sedenta por sangue": "Bloodthirster",
    "rei destruído": "Blade of the Ruined King", "força da trindade": "Trinity Force",
    "cutelo negro": "Black Cleaver", "ruptor divino": "Divine Sunderer",
    "presságio de randuin": "Randuin's Omen", "semblante espiritual": "Spirit Visage",
    "força da natureza": "Force of Nature", "capuz da morte de rabadon": "Rabadon's Deathcap",
    "tormento de liandry": "Liandry's Torment", "dente de na'shor": "Nashor's Tooth",
    "perdição de lich": "Lich Bane", "criafendas": "Riftmaker",
    "presa da serpente": "Serpent's Fang", "anjo guardião": "Guardian Angel",
    "mandíbula de malmortius": "Maw of Malmortius", "a coletora": "The Collector",
    "colhedor de essência": "Essence Reaver", "furacão de runaan": "Runaan's Hurricane",
    "dançarina fantasma": "Phantom Dancer", "faca de statikk": "Statikk Shiv",
    "mata-cráquens": "Kraken Slayer", "chuva de canivete": "Stormrazor",
    "hemossedento": "Goredrinker", "quebrapassos": "Stridebreaker",
    "lança de shojin": "Spear of Shojin", "hidra raivosa": "Ravenous Hydra",
    "hidra titânica": "Titanic Hydra", "céu dividido": "Sundered Sky",
    "eclipse": "Eclipse", "oportunidade": "Opportunity",
    "serrespada quimiopunk": "Chempunk Chainsword", "amuleto da fada": "Faerie Charm",
    "placa gargolítica": "Gargoyle Enchant", "estase": "Stasis Enchant",
    "mercúrio": "Quicksilver Enchant", "protocentro": "Protobelt Enchant",
    "redenção": "Redemption Enchant", "medalhão": "Locket Enchant",
    "sombras gêmeas": "Shadows Enchant", "teleporte": "Teleport Enchant",
    "glória íntegra": "Glorious Enchant", "véu": "Veil Enchant",
    "repulsor": "Repulsor Enchant", "magnetron": "Magnetron Enchant",
    "botas da velocidade": "Boots of Speed",
    "botas galvanizadas de aço": "Plated Steelcaps", "passos de mercúrio": "Mercury's Treads",
    "grevas vorazes": "Gluttonous Greaves", "botas da rapidez": "Boots of Swiftness",
    "botas ionianas da lucidez": "Ionian Boots of Lucidity", "botas de mana": "Boots of Mana",
    "grevas do berserker": "Berserker's Greaves",
    "espada longa": "Long Sword", "adaga": "Dagger", "tomo amplificador": "Amplifying Tome",
    "cristal de rubi": "Ruby Crystal", "cristal de safira": "Sapphire Crystal",
    "couraça de pano": "Cloth Armor", "manto anula-magia": "Null-Magic Mantle",
    "luvas da briga": "Brawler's Gloves", "espada g. p. c.": "B. F. Sword",
    "picareta": "Pickaxe", "arco recurvo": "Recurve Bow", "capa da agilidade": "Cloak of Agility",
    "zelo": "Zeal", "fago": "Phage", "fulgor": "Sheen", "cetro vampírico": "Vampiric Scepter",
    "último sussurro": "Last Whisper", "chamado do carrasco": "Executioner's Calling",
    "orbe do oblívio": "Oblivion Orb", "colete espinhoso": "Bramble Vest",
    "capuz do espectro": "Spectre's Cowl", "brasas de bami": "Bami's Cinder",
    "cota de malha": "Chain Vest", "capa negatron": "Negatron Cloak",
    "gema ardente": "Kindlegem", "códex demoníaco": "Fiendish Codex",
    "capítulo perdido": "Lost Chapter", "lágrima da deusa": "Tear of the Goddess",
    "punhal serrilhado": "Serrated Dirk", "martelo de guerra de caulfield": "Caulfield's Warhammer",
    "hexdrinker": "Hexdrinker", "fagulha de kircheis": "Kircheis Shard",
    "aljava vespertina": "Noonquiver", "ferrão": "Stinger", "cintilação etérea": "Aether Wisp",
    "varinha explosiva": "Blasting Wand", "bastão desnecessariamente grande": "Needlessly Large Rod"
  };

  function normalizar(txt) {
    return (txt || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  // Consulta a API oficial da Wiki do Wild Rift para mapear todos os arquivos *_item_WR.png atualizados
  if (Object.keys(CATALOGO_WIKI).length === 0) {
    fetch(wikiHost + "/en-us/api.php?action=query&list=allimages&aiprefix=&ailimit=500&format=json&origin=*")
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var lista = (data && data.query && data.query.allimages) ? data.query.allimages : [];
        var novo = {};
        lista.forEach(function(arq) {
          if (arq.name && arq.name.indexOf("_item_WR.png") !== -1) {
            var base = arq.name.replace("_item_WR.png", "").replace(/_/g, " ");
            novo[normalizar(base)] = arq.url;
          }
        });
        if (Object.keys(novo).length > 0) {
          CATALOGO_WIKI = novo;
          try { localStorage.setItem(CACHE_WIKI_KEY, JSON.stringify(CATALOGO_WIKI)); } catch (e) {}
          if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
        }
      })
      .catch(function() {});
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function pegarUrl(nome) {
    var chave = (nome || "").toLowerCase().trim();
    var nomeEn = TRADUCAO_EN[chave] || nome;
    var normEn = normalizar(nomeEn);

    // 1. Prioridade maxima: URL direta oficial indexada da Wiki do Wild Rift
    if (CATALOGO_WIKI[normEn]) return CATALOGO_WIKI[normEn];

    // 2. Link direto padrao da Wiki do Wild Rift para o item
    if (TRADUCAO_EN[chave]) {
      var slug = TRADUCAO_EN[chave].replace(/ /g, "_");
      return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(slug + "_item_WR.png");
    }

    // 3. Fallback secundario Riot PC ou emblema dourado
    if (MAPA_RIOT[chave]) return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[chave];
    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
