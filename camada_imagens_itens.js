window.CAMADA_IMAGENS_ITENS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";

  var MAPA_RIOT = {};
  try { MAPA_RIOT = JSON.parse(localStorage.getItem("rift_mapa_itens_v6") || "{}"); } catch (e) {}

  var ALIAS_PT = {
    "anel da revelação": "partícula brilhante",
    "botas galvanizadas de aço": "botas galvanizadas de aço",
    "passos de mercúrio": "passos de mercúrio",
    "botas ionianas da lucidez": "botas ionianas da lucidez",
    "grevas do berserker": "grevas do berserker",
    "botas da velocidade": "botas",
    "faísca cintilante": "brasas de bami",
    "punho de jaurim": "punho de jaurim",
    "manto da meia-noite": "véu da banshee",
    "adagas rápidas navori": "celeridade de navori"
  };

  var WIKI_WR = {
    "botas esmaga-armaduras": "Plated_Steelcaps",
    "botas do dinamismo": "Boots_of_Dynamism",
    "botas de mana": "Boots_of_Mana",
    "passos imortais": "Mercury's_Treads",
    "esmagadores acorrentados": "Plated_Steelcaps",
    "lucidez escarlate": "Ionian_Boots_of_Lucidity",
    "grevas bélicas": "Berserker's_Greaves",
    "sapatos enfeitiçados": "Sorcerer's_Shoes",
    "mobilização blindada": "Plated_Steelcaps",
    "tridente da oceânide": "Oceanid's_Trident",
    "manto da aurora": "Dawnshroud",
    "eco harmônico": "Harmonic_Echo",
    "armadilha de yordle": "Yordle_Trap",
    "duplaguarda de amaranto": "Amaranth's_Twinguard",
    "coroa calcinante": "Searing_Crown",
    "orbe do infinito": "Infinity_Orb",
    "dardos de caça-demônios": "Demonhunter_Darts",
    "hexótica c44": "Magnetic_Blaster",
    "proteção glacial": "Glacial_Shroud",
    "anel da revelação": "Glowing_Mote",
    "faísca cintilante": "Bami's_Cinder",
    "punho de jaurim": "Jaurim's_Fist",
    "manto da meia-noite": "Mantle_of_the_Twelfth_Hour",
    "adagas rápidas navori": "Navori_Quickblades",
    "égide de fogo solar": "Sunfire_Aegis",
    "virtude radiante": "Radiant_Virtue",
    "resplendor vazio": "Hollow_Radiance",
    "rookern lamúrico": "Kaenic_Rookern",
    "desespero eterno": "Unending_Despair",
    "armadura sangrenta do suserano": "Overlord's_Bloodmail",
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
    "placa gargolítica": "Gargoyle_Enchant",
    "estase": "Stasis_Enchant",
    "redenção": "Redemption_Enchant",
    "protocentro": "Protobelt_Enchant",
    "mercúrio": "Quicksilver_Enchant",
    "teleporte": "Teleport_Enchant",
    "glória íntegra": "Glorious_Enchant",
    "véu": "Veil_Enchant",
    "repulsor": "Repulsor_Enchant",
    "magnetron": "Magnetron_Enchant"
  };

  var PRONTAS_WR = {};
  var fila = [];
  var rodando = 0;

  function gerarFallback(nome) {
    var ini = (nome || "?").slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#132238'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function aplicarNoDom(chave, url) {
    document.querySelectorAll("img[data-item-key='" + chave.replace(/'/g, "\\'") + "']").forEach(function(el) {
      el.referrerPolicy = "no-referrer";
      el.onerror = function() {
        this.onerror = null;
        this.src = gerarFallback(this.getAttribute("data-fb-item") || chave);
      };
      el.src = url;
    });
  }

  function processarFila() {
    if (rodando >= 1 || fila.length === 0) return;
    var item = fila.shift();
    if (PRONTAS_WR[item.chave]) { aplicarNoDom(item.chave, PRONTAS_WR[item.chave]); return processarFila(); }

    var en = WIKI_WR[item.chave];
    if (!en) return processarFila();

    rodando++;
    var dest = wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(en + "_item.png");
    var teste = new Image();
    teste.referrerPolicy = "no-referrer";
    teste.onload = function() {
      PRONTAS_WR[item.chave] = dest;
      aplicarNoDom(item.chave, dest);
      rodando--;
      setTimeout(processarFila, 350);
    };
    teste.onerror = function() {
      rodando--;
      setTimeout(processarFila, 450);
    };
    teste.src = dest;
  }

  function pegarUrl(nome) {
    var chave = (nome || "").toLowerCase().trim();
    if (PRONTAS_WR[chave]) return PRONTAS_WR[chave];

    if (WIKI_WR[chave] && fila.every(function(x) { return x.chave !== chave; })) {
      fila.push({ chave: chave });
      setTimeout(processarFila, 100);
    }

    var buscaRiot = ALIAS_PT[chave] || chave;
    if (MAPA_RIOT[buscaRiot]) {
      return ddragonHost + "/cdn/" + versaoRiot + "/img/item/" + MAPA_RIOT[buscaRiot];
    }

    return gerarFallback(nome);
  }

  return { url: pegarUrl, fallback: gerarFallback };
})();
