window.CAMADA_IMAGENS_ITENS = (function() {
  var CACHE_WIKI = "rift_cdn_itens_wr_v2";
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem("rift_mapa_itens_v6") || "{}"); } catch (e) {}

  var URLS_WR = {};
  try { URLS_WR = JSON.parse(localStorage.getItem(CACHE_WIKI) || "{}"); } catch (e) {}

  var WIKI_WR = {
    "anel da revelação": "Glowing_Mote",
    "botas do dinamismo": "Boots_of_Dynamism",
    "botas de mana": "Boots_of_Mana",
    "passos imortais": "Immortal_Treads",
    "botas esmaga-armaduras": "Armor_Boots",
    "tridente da oceânide": "Oceanid's_Trident",
    "manto da aurora": "Dawnshroud",
    "eco harmônico": "Harmonic_Echo",
    "armadilha de yordle": "Yordle_Trap",
    "faísca cintilante": "Glowing_Ember",
    "punho de jaurim": "Jaurim's_Fist",
    "manto da meia-noite": "Mantle_of_the_Twelfth_Hour",
    "duplaguarda de amaranto": "Amaranth's_Twinguard",
    "coroa calcinante": "Searing_Crown",
    "garra de na'shor": "Nashor's_Talon",
    "ametista do vazio": "Void_Amethyst",
    "orbe do infinito": "Infinity_Orb",
    "adagas rápidas navori": "Navori_Quickblades",
    "hexótica c44": "Magnetic_Blaster",
    "dardos de caça-demônios": "Demonhunter_Darts",
    "égide de fogo solar": "Sunfire_Aegis",
    "virtude radiante": "Radiant_Virtue",
    "resplendor vazio": "Hollow_Radiance",
    "rookern lamúrico": "Kaenic_Rookern",
    "desespero eterno": "Unending_Despair",
    "armadura sangrenta do suserano": "Overlord's_Bloodmail",
    "proteção glacial": "Glacial_Shroud",
    "mandato imperial": "Imperial_Mandate",
    "cajado aquafluxo": "Staff_of_Flowing_Water",
    "juramento do cavaleiro": "Knight's_Vow",
    "convergência de zeke": "Zeke's_Convergence",
    "turíbulo ardente": "Ardent_Censer",
    "hino bélico de shurelya": "Shurelya's_Battlesong",
    "foice espectral": "Spectral_Sickle",
    "escudo relicário": "Relic_Shield",
    "foice da névoa negra": "Black_Mist_Scythe",
    "bastião da montanha": "Bulwark_of_the_Mountain",
    "tiara sussurrante": "Whispering_Circlet",
    "diadema de canções": "Diadem_of_Songs",
    "ecos de helia": "Echoes_of_Helia",
    "bênção de mikael": "Mikael's_Blessing",
    "medalhão dos solari de ferro": "Locket_Enchant",
    "criptoflora": "Cryptbloom",
    "aurora e crepúsculo": "Dawn_and_Dusk",
    "maldição sanguinária": "Bloodletter's_Curse",
    "tocha de chamas negras": "Blackfire_Torch",
    "ápice da tempestade": "Stormsurge",
    "malevolência": "Malignance",
    "explocinturão hextec": "Hextech_Rocketbelt",
    "foco do horizonte": "Horizon_Focus",
    "cetro de cristal de rylai": "Rylai's_Crystal_Scepter",
    "eco de luden": "Luden's_Echo",
    "véu da banshee": "Banshee's_Veil",
    "ímpeto cósmico": "Cosmic_Drive",
    "muramana": "Muramana",
    "manamune": "Manamune",
    "abraço de seraph": "Seraph's_Embrace",
    "cajado do arcanjo": "Archangel's_Staff",
    "aproximação invernal": "Winter's_Approach",
    "fimbulwinter": "Fimbulwinter",
    "armadura de espinhos": "Thornmail",
    "armadura de warmog": "Warmog's_Armor",
    "couraça do defunto": "Dead_Man's_Plate",
    "manopla dos glacinatas": "Iceborn_Gauntlet",
    "máscara abissal": "Abyssal_Mask",
    "bastão das eras": "Rod_of_Ages",
    "cajado do vazio": "Void_Staff",
    "canhão fumegante": "Rapid_Firecannon",
    "coração congelado": "Frozen_Heart",
    "coração de aço": "Heartsteel",
    "crepúsculo de draktharr": "Duskblade_of_Draktharr",
    "limiar da noite": "Edge_of_Night",
    "lâmina fantasma de youmuu": "Youmuu's_Ghostblade",
    "rancor de serylda": "Serylda's_Grudge",
    "gume do infinito": "Infinity_Edge",
    "limite da razão": "Wit's_End",
    "arco-escudo imortal": "Immortal_Shieldbow",
    "sinal de sterak": "Sterak's_Gage",
    "dança da morte": "Death's_Dance",
    "lembrete mortal": "Mortal_Reminder",
    "lembranças do lorde dominik": "Lord_Dominik's_Regards",
    "morellonomicon": "Morellonomicon",
    "flechatroz de yun tal": "Yun_Tal_Wildarrows",
    "sedenta por sangue": "Bloodthirster",
    "espada do rei destruído": "Blade_of_the_Ruined_King",
    "força do vendaval": "Galeforce",
    "força da trindade": "Trinity_Force",
    "cutelo negro": "Black_Cleaver",
    "ruptor divino": "Divine_Sunderer",
    "presságio de randuin": "Randuin's_Omen",
    "semblante espiritual": "Spirit_Visage",
    "força da natureza": "Force_of_Nature",
    "capuz da morte de rabadon": "Rabadon's_Deathcap",
    "tormento de liandry": "Liandry's_Torment",
    "dente de na'shor": "Nashor's_Tooth",
    "perdição de lich": "Lich_Bane",
    "criafendas": "Riftmaker",
    "presa da serpente": "Serpent's_Fang",
    "anjo guardião": "Guardian_Angel",
    "mandíbula de malmortius": "Maw_of_Malmortius",
    "a coletora": "The_Collector",
    "colhedor de essência": "Essence_Reaver",
    "furacão de runaan": "Runaan's_Hurricane",
    "dançarina fantasma": "Phantom_Dancer",
    "faca de statikk": "Statikk_Shiv",
    "mata-cráquens": "Kraken_Slayer",
    "chuva de canivete": "Stormrazor",
    "terminus": "Terminus",
    "lâmina da fúria de guinsoo": "Guinsoo's_Rageblade",
    "cimitarra mercurial": "Mercurial_Scimitar",
    "bandana de mercúrio": "Quicksilver_Sash",
    "hemodrenário": "Goredrinker",
    "quebrapassos": "Stridebreaker",
    "quebracascos": "Hullbreaker",
    "lança de shojin": "Spear_of_Shojin",
    "hexoplaca experimental": "Experimental_Hexplate",
    "hidra titânica": "Titanic_Hydra",
    "céu dividido": "Sundered_Sky",
    "eclipse": "Eclipse",
    "serrespada quimiopunk": "Chempunk_Chainsword",
    "placa gargolítica": "Gargoyle_Enchant",
    "estase": "Stasis_Enchant",
    "ampulheta de zhonya": "Stasis_Enchant",
    "redenção": "Redemption_Enchant",
    "botas da velocidade": "Boots_of_Speed",
    "botas galvanizadas de aço": "Plated_Steelcaps",
    "passos de mercúrio": "Mercury's_Treads",
    "grevas vorazes": "Gluttonous_Greaves",
    "botas ionianas da lucidez": "Ionian_Boots_of_Lucidity",
    "grevas do berserker": "Berserker's_Greaves",
    "grevas bélicas": "War_Greaves",
    "mobilização blindada": "Armored_Advance",
    "sapatos enfeitiçados": "Spellslinger's_Shoes",
    "lucidez escarlate": "Crimson_Lucidity"
  };

  var pendentesApi = [];
  var timerApi = null;

  function buscarLoteWiki() {
    if (pendentesApi.length === 0) return;
    var lote = pendentesApi.splice(0, 20);
    var titulos = lote.map(function(x) { return "File:" + x.en + "_item_WR.png|File:" + x.en + "_item.png"; }).join("|");

    fetch(wikiHost + "/en-us/api.php?action=query&titles=" + encodeURIComponent(titulos) + "&prop=imageinfo&iiprop=url&format=json&origin=*")
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var pages = (data && data.query && data.query.pages) ? data.query.pages : {};
        Object.keys(pages).forEach(function(pid) {
          var pg = pages[pid];
          if (pg.imageinfo && pg.imageinfo[0] && pg.imageinfo[0].url) {
            var fileNorm = (pg.title || "").replace("File:", "").replace("_item_WR.png", "").replace("_item.png", "").replace(/ /g, "_").toLowerCase();
            lote.forEach(function(item) {
              if (item.en.toLowerCase() === fileNorm && !URLS_WR[item.chave]) {
                URLS_WR[item.chave] = pg.imageinfo[0].url;
                document.querySelectorAll("img[data-item-key='" + item.chave.replace(/'/g, "\\'") + "']").forEach(function(el) {
                  el.src = pg.imageinfo[0].url;
                });
              }
            });
          }
        });
        try { localStorage.setItem(CACHE_WIKI, JSON.stringify(URLS_WR)); } catch (e) {}
        if (pendentesApi.length > 0) setTimeout(buscarLoteWiki, 250);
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
    if (URLS_WR[chave]) return URLS_WR[chave];

    if (WIKI_WR[chave] && pendentesApi.every(function(x) { return x.chave !== chave; })) {
      pendentesApi.push({ chave: chave, en: WIKI_WR[chave] });
      clearTimeout(timerApi);
      timerApi = setTimeout(buscarLoteWiki, 100);
    }

    if (MAPA_RIOT[chave]) {
      return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[chave];
    }
    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
