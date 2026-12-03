window.CAMADA_IMAGENS_ITENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem("rift_mapa_itens_v6") || "{}"); } catch (e) {}

  var WIKI_WR = {
    "duplaguarda de amaranto": "Amaranth's_Twinguard",
    "coroa calcinante": "Searing_Crown",
    "manto da aurora": "Dawnshroud",
    "manto da meia-noite": "Mantle_of_the_Twelfth_Hour",
    "égide de fogo solar": "Sunfire_Aegis",
    "virtude radiante": "Radiant_Virtue",
    "resplendor vazio": "Hollow_Radiance",
    "rookern lamúrico": "Kaenic_Rookern",
    "desespero eterno": "Unending_Despair",
    "armadura sangrenta do suserano": "Overlord's_Bloodmail",
    "proteção glacial": "Glacial_Shroud", "broquel glacial": "Glacial_Shroud",
    "eco harmônico": "Harmonic_Echo", "mandato imperial": "Imperial_Mandate",
    "cajado aquafluxo": "Staff_of_Flowing_Water", "cajado fluido": "Staff_of_Flowing_Water",
    "promessa do protetor": "Protector's_Vow", "juramento do cavaleiro": "Knight's_Vow",
    "convergência de zeke": "Zeke's_Convergence", "turíbulo ardente": "Ardent_Censer",
    "sementário de ixtal": "Ixtali_Seedjar", "hino bélico de shurelya": "Shurelya's_Battlesong",
    "foice espectral": "Spectral_Sickle", "escudo relicário": "Relic_Shield",
    "moeda antiga": "Ancient_Coin", "adagas rápidas navori": "Navori_Quickblades",
    "muramana": "Muramana", "manamune": "Manamune",
    "abraço de seraph": "Seraph's_Embrace", "cajado do arcanjo": "Archangel's_Staff",
    "armadura de espinhos": "Thornmail", "bastão das eras": "Rod_of_Ages",
    "cajado do vazio": "Void_Staff", "canhão fumegante": "Rapid_Firecannon",
    "coração congelado": "Frozen_Heart", "coração de aço": "Heartsteel",
    "crepúsculo de draktharr": "Duskblade_of_Draktharr", "gume do infinito": "Infinity_Edge",
    "limite da razão": "Wit's_End", "arco-escudo imortal": "Immortal_Shieldbow",
    "sinal de sterak": "Sterak's_Gage", "dança da morte": "Death's_Dance",
    "lembrete mortal": "Mortal_Reminder", "morellonomicon": "Morellonomicon",
    "flechatroz de yun tal": "Yun_Tal_Wildarrows", "sedenta por sangue": "Bloodthirster",
    "espada do rei destruído": "Blade_of_the_Ruined_King", "força da trindade": "Trinity_Force",
    "cutelo negro": "Black_Cleaver", "ruptor divino": "Divine_Sunderer",
    "presságio de randuin": "Randuin's_Omen", "semblante espiritual": "Spirit_Visage",
    "força da natureza": "Force_of_Nature", "capuz da morte de rabadon": "Rabadon's_Deathcap",
    "tormento de liandry": "Liandry's_Torment", "dente de na'shor": "Nashor's_Tooth",
    "perdição de lich": "Lich_Bane", "criafendas": "Riftmaker",
    "presa da serpente": "Serpent's_Fang", "anjo guardião": "Guardian_Angel",
    "mandíbula de malmortius": "Maw_of_Malmortius", "a coletora": "The_Collector",
    "colhedor de essência": "Essence_Reaver", "furacão de runaan": "Runaan's_Hurricane",
    "dançarina fantasma": "Phantom_Dancer", "faca de statikk": "Statikk_Shiv",
    "mata-cráquens": "Kraken_Slayer", "chuva de canivete": "Stormrazor",
    "hemodrenário": "Goredrinker", "quebrapassos": "Stridebreaker",
    "lança de shojin": "Spear_of_Shojin", "hidra raivosa": "Ravenous_Hydra",
    "hidra titânica": "Titanic_Hydra", "céu dividido": "Sundered_Sky",
    "eclipse": "Eclipse", "serrespada quimiopunk": "Chempunk_Chainsword",
    "placa gargolítica": "Gargoyle_Enchant", "estase": "Stasis_Enchant",
    "ampulheta de zhonya": "Stasis_Enchant", "mercúrio": "Quicksilver_Enchant",
    "redenção": "Redemption_Enchant", "medalhão dos solari de ferro": "Locket_Enchant",
    "botas da velocidade": "Boots_of_Speed",
    "botas galvanizadas de aço": "Plated_Steelcaps", "passos de mercúrio": "Mercury's_Treads",
    "grevas vorazes": "Gluttonous_Greaves", "botas da rapidez": "Boots_of_Swiftness",
    "botas ionianas da lucidez": "Ionian_Boots_of_Lucidity", "botas de mana": "Boots_of_Mana",
    "grevas do berserker": "Berserker's_Greaves"
  };

  var PRONTAS_WR = {};
  var fila = [];
  var rodando = 0;

  if (Object.keys(MAPA_RIOT).length === 0) {
    fetch(ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/item.json")
      .then(function(r) { return r.json(); })
      .then(function(json) {
        if (!json || !json.data) return;
        var novo = {};
        Object.keys(json.data).forEach(function(id) {
          var n = (json.data[id].name || "").toLowerCase().trim();
          if (n && !novo[n]) novo[n] = id + ".png";
        });
        MAPA_RIOT = novo;
        try { localStorage.setItem("rift_mapa_itens_v6", JSON.stringify(MAPA_RIOT)); } catch (e) {}
        if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
      }).catch(function() {});
  }

  function urlWiki(chave) {
    var en = WIKI_WR[chave];
    return en ? (wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(en + "_item_WR.png")) : null;
  }

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function processarFila() {
    if (rodando >= 2 || fila.length === 0) return;
    var item = fila.shift();
    if (PRONTAS_WR[item.chave]) {
      document.querySelectorAll("img[data-item-key='" + item.chave.replace(/'/g, "\\'") + "']").forEach(function(el) { el.src = PRONTAS_WR[item.chave]; });
      return processarFila();
    }
    var dest = urlWiki(item.chave);
    if (!dest) return processarFila();

    rodando++;
    var img = new Image();
    img.onload = function() {
      PRONTAS_WR[item.chave] = dest;
      document.querySelectorAll("img[data-item-key='" + item.chave.replace(/'/g, "\\'") + "']").forEach(function(el) { el.src = dest; });
      rodando--;
      setTimeout(processarFila, 300);
    };
    img.onerror = function() { rodando--; setTimeout(processarFila, 400); };
    img.src = dest;
  }

  function pegarUrl(nome) {
    var chave = (nome || "").toLowerCase().trim();
    if (PRONTAS_WR[chave]) return PRONTAS_WR[chave];

    if (WIKI_WR[chave] && fila.every(function(x) { return x.chave !== chave; })) {
      fila.push({ chave: chave });
      setTimeout(processarFila, 100);
    }

    if (MAPA_RIOT[chave]) {
      return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[chave];
    }
    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
