window.CAMADA_IMAGENS = (function() {
  var MAPA_IDS = {
    "Aatrox": 266, "Ahri": 103, "Akali": 84, "Akshan": 166, "Alistar": 12,
    "Ambessa": 799, "Amumu": 32, "Annie": 1, "Ashe": 22, "Aurelion Sol": 136,
    "Aurora": 893, "Bardo": 432, "Blitzcrank": 53, "Brand": 63, "Braum": 201,
    "Caitlyn": 51, "Camille": 164, "Cho'Gath": 31, "Corki": 42, "Darius": 122,
    "Diana": 131, "Dr. Mundo": 36, "Draven": 119, "Ekko": 245, "Evelynn": 28,
    "Ezreal": 81, "Fiddlesticks": 9, "Fiora": 114, "Fizz": 105, "Galio": 3,
    "Garen": 86, "Gnar": 150, "Gragas": 79, "Graves": 104, "Gwen": 887,
    "Hecarim": 120, "Heimerdinger": 74, "Hwei": 910, "Irelia": 39, "Janna": 40,
    "Jarvan IV": 59, "Jax": 24, "Jayce": 126, "Jhin": 202, "Jinx": 222,
    "K'Sante": 897, "Kai'Sa": 145, "Kalista": 429, "Karma": 43, "Kassadin": 38,
    "Katarina": 55, "Kayle": 10, "Kayn": 141, "Kennen": 85, "Kha'Zix": 121,
    "Kindred": 203, "Kog'Maw": 96, "Lee Sin": 64, "Leona": 89, "Lillia": 876,
    "Lissandra": 127, "Lucian": 236, "Lulu": 117, "Lux": 99, "Malphite": 54,
    "Maokai": 57, "Master Yi": 11, "Mel": 800, "Milio": 902, "Miss Fortune": 21,
    "Mordekaiser": 82, "Morgana": 25, "Nami": 267, "Nasus": 75, "Nautilus": 111,
    "Nidalee": 76, "Nilah": 895, "Nocturne": 56, "Nunu e Willump": 20, "Olaf": 2,
    "Orianna": 61, "Ornn": 516, "Pantheon": 80, "Poppy": 78, "Pyke": 555,
    "Rakan": 497, "Rammus": 33, "Rell": 526, "Renekton": 58, "Rengar": 107,
    "Riven": 92, "Rumble": 68, "Ryze": 13, "Samira": 360, "Senna": 235,
    "Seraphine": 147, "Sett": 875, "Shen": 98, "Shyvana": 102, "Singed": 27,
    "Sion": 14, "Sivir": 15, "Skarner": 72, "Smolder": 901, "Sona": 37,
    "Soraka": 16, "Swain": 50, "Sylas": 517, "Syndra": 134, "Talon": 91,
    "Taliyah": 163, "Teemo": 17, "Thresh": 412, "Tristana": 18, "Trundle": 48,
    "Tryndamere": 23, "Twisted Fate": 4, "Twitch": 29, "Urgot": 6, "Varus": 110,
    "Vayne": 67, "Veigar": 45, "Vel'Koz": 161, "Vex": 711, "Vi": 254,
    "Viego": 234, "Viktor": 112, "Vladimir": 8, "Volibear": 106, "Warwick": 19,
    "Wukong": 62, "Xayah": 498, "Xin Zhao": 5, "Yasuo": 157, "Yone": 777,
    "Yuumi": 350, "Zed": 238, "Zeri": 221, "Ziggs": 115, "Zilean": 26,
    "Zoe": 142, "Zyra": 143
  };

  // Monta o endereco do CommunityDragon por partes para nunca ser alterado na copia
  var host = ["https://raw", "communitydragon", "org"].join(".");
  var caminho = "/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/";

  function pegarUrl(nome) {
    var id = MAPA_IDS[nome];
    if (!id) return gerarAvatarFallback(nome);
    return host + caminho + id + ".png";
  }

  function gerarAvatarFallback(nome) {
    var iniciais = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'>" +
              "<rect width='128' height='128' fill='#1e293b'/>" +
              "<text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + iniciais + "</text>" +
              "</svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  return {
    url: pegarUrl,
    fallback: gerarAvatarFallback
  };
})();
