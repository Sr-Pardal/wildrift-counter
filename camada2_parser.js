window.RIFT_ROLES = {
  "Aatrox":"BARON","Camille":"BARON","Cho'Gath":"BARON","Darius":"BARON","Dr. Mundo":"BARON",
  "Fiora":"BARON","Garen":"BARON","Gnar":"BARON","Gwen":"BARON","Irelia":"BARON",
  "Jax":"BARON","Jayce":"BARON","K'Sante":"BARON","Kayle":"BARON","Kennen":"BARON",
  "Malphite":"BARON","Maokai":"BARON","Mordekaiser":"BARON","Nasus":"BARON","Olaf":"BARON",
  "Ornn":"BARON","Pantheon":"BARON","Poppy":"BARON","Renekton":"BARON","Riven":"BARON",
  "Rumble":"BARON","Sett":"BARON","Shen":"BARON","Singed":"BARON","Sion":"BARON",
  "Teemo":"BARON","Tryndamere":"BARON","Urgot":"BARON","Vladimir":"BARON","Volibear":"BARON",
  "Wukong":"BARON","Yone":"BARON","Ambessa":"BARON",
  "Amumu":"JUNGLE","Diana":"JUNGLE","Ekko":"JUNGLE","Evelynn":"JUNGLE","Fiddlesticks":"JUNGLE",
  "Gragas":"JUNGLE","Graves":"JUNGLE","Hecarim":"JUNGLE","Jarvan IV":"JUNGLE","Kayn":"JUNGLE",
  "Kha'Zix":"JUNGLE","Kindred":"JUNGLE","Lee Sin":"JUNGLE","Lillia":"JUNGLE","Master Yi":"JUNGLE",
  "Nidalee":"JUNGLE","Nocturne":"JUNGLE","Nunu e Willump":"JUNGLE","Rammus":"JUNGLE","Rengar":"JUNGLE",
  "Shyvana":"JUNGLE","Skarner":"JUNGLE","Vi":"JUNGLE","Viego":"JUNGLE","Warwick":"JUNGLE","Xin Zhao":"JUNGLE",
  "Ahri":"MID","Akali":"MID","Akshan":"MID","Annie":"MID","Aurelion Sol":"MID","Aurora":"MID",
  "Brand":"MID","Corki":"MID","Fizz":"MID","Galio":"MID","Heimerdinger":"MID","Hwei":"MID",
  "Kassadin":"MID","Katarina":"MID","Lissandra":"MID","Lux":"MID","Mel":"MID","Norra":"MID",
  "Orianna":"MID","Ryze":"MID","Swain":"MID","Sylas":"MID","Syndra":"MID","Talon":"MID",
  "Taliyah":"MID","Twisted Fate":"MID","Veigar":"MID","Vel'Koz":"MID","Vex":"MID","Viktor":"MID",
  "Yasuo":"MID","Zed":"MID","Ziggs":"MID","Zoe":"MID","Zyra":"MID",
  "Ashe":"DUO","Caitlyn":"DUO","Draven":"DUO","Ezreal":"DUO","Jhin":"DUO","Jinx":"DUO",
  "Kai'Sa":"DUO","Kalista":"DUO","Kog'Maw":"DUO","Lucian":"DUO","Miss Fortune":"DUO","Nilah":"DUO",
  "Samira":"DUO","Sivir":"DUO","Smolder":"DUO","Tristana":"DUO","Twitch":"DUO","Varus":"DUO",
  "Vayne":"DUO","Xayah":"DUO","Yunara":"DUO","Zeri":"DUO",
  "Alistar":"SUPPORT","Bardo":"SUPPORT","Blitzcrank":"SUPPORT","Braum":"SUPPORT","Janna":"SUPPORT",
  "Karma":"SUPPORT","Leona":"SUPPORT","Lulu":"SUPPORT","Milio":"SUPPORT","Morgana":"SUPPORT",
  "Nami":"SUPPORT","Nautilus":"SUPPORT","Pyke":"SUPPORT","Rakan":"SUPPORT","Rell":"SUPPORT",
  "Senna":"SUPPORT","Seraphine":"SUPPORT","Sona":"SUPPORT","Soraka":"SUPPORT","Thresh":"SUPPORT",
  "Yuumi":"SUPPORT","Zilean":"SUPPORT"
};
window.EXCECOES_CLASSE = {
  "Galio": "Tanque",
  "Corki": "Atirador",
  "Akshan": "Atirador / Assassino",
  "Aurelion Sol": "Mago",
  "Aurora": "Mago",
  "Ahri": "Mago / Assassino",
  "Rammus": "Tanque",
  "Ornn": "Tanque",
  "Sion": "Tanque",
  "Malphite": "Tanque",
  "Shen": "Tanque",
  "Amumu": "Tanque",
  "Nunu e Willump": "Tanque",
  "Maokai": "Tanque",
  "Dr. Mundo": "Lutador / Tanque",
  "Cho'Gath": "Tanque / Mago",
  "Singed": "Tanque / Mago",
  "Vladimir": "Mago",
  "Kennen": "Mago",
  "Rumble": "Mago / Lutador",
  "Swain": "Mago",
  "Sylas": "Lutador / Mago",
  "Diana": "Lutador / Assassino",
  "Gragas": "Tanque / Mago",
  "Fiddlesticks": "Mago",
  "Lillia": "Lutador / Mago",
  "Morgana": "Mago / Suporte",
  "Lux": "Mago / Suporte",
  "Seraphine": "Mago / Suporte",
  "Zyra": "Mago / Suporte",
  "Senna": "Atirador / Suporte",
  "Pyke": "Assassino / Suporte",
  "Yasuo": "Lutador",
  "Yone": "Lutador",
  "Kayle": "Lutador / Mago",
  "Teemo": "Mago"
};

function definirClasseReal(nome, rota, tags) {
  if (window.EXCECOES_CLASSE[nome]) return window.EXCECOES_CLASSE[nome];
  if (rota === "DUO") return "Atirador";
  if (rota === "SUPPORT") return tags.indexOf("cura_alta") !== -1 ? "Suporte Cura" : "Tanque / Suporte";
  if (rota === "MID") return tags.indexOf("dano_magico") !== -1 ? "Mago" : "Assassino AD";
  if (rota === "JUNGLE") return tags.indexOf("dano_magico") !== -1 ? "Assassino AP" : "Lutador";
  return "Lutador";
}
window.parseCampeoes = function(textoBruto) {
  if (!textoBruto) return [];
  var partes = textoBruto.split("===");
  var lista = [];

  for (var i = 1; i < partes.length; i += 2) {
    var cabecalho = partes[i].trim();
    var corpo = (partes[i + 1] || "").trim();
    var match = cabecalho.match(/^(.+?)\s*\((.+?)\)$/);
    var nome = match ? match[1].trim() : cabecalho;
    var titulo = match ? match[2].trim() : "";
    var linhas = corpo.split("\n");
    var skills = [];
    var tags = [];

    for (var j = 0; j < linhas.length; j++) {
      var linha = linhas[j].trim();
      var sm = linha.match(/^\[(PASSIVE|Q|W|E|R)\]\s*(.+?):\s*(.+)$/);
      if (sm) {
        skills.push({ tecla: sm[1], nome: sm[2], descricao: sm[3] });
        var low = sm[3].toLowerCase();
        if (low.indexOf("dano verdadeiro") !== -1 && tags.indexOf("dano_real") === -1) tags.push("dano_real");
        if (low.indexOf("vida máxima") !== -1 && tags.indexOf("dano_vida_max") === -1) tags.push("dano_vida_max");
        if ((low.indexOf("[cura]") !== -1 || low.indexOf("restaura") !== -1) && tags.indexOf("cura_alta") === -1) tags.push("cura_alta");
        if (low.indexOf("escudo") !== -1 && tags.indexOf("escudo") === -1) tags.push("escudo");
        if ((low.indexOf("atordoa") !== -1 || low.indexOf("enraíza") !== -1 || low.indexOf("arremessa ao ar") !== -1 || low.indexOf("suprim") !== -1) && tags.indexOf("controle_grupo") === -1) tags.push("controle_grupo");
        if ((low.indexOf("[mobilidade]") !== -1 || low.indexOf("[avanço]") !== -1 || low.indexOf("invisível") !== -1) && tags.indexOf("mobilidade_burst") === -1) tags.push("mobilidade_burst");
        if (low.indexOf("dano mágico") !== -1 && tags.indexOf("dano_magico") === -1) tags.push("dano_magico");
      }
    }

    if (nome === "Rammus") tags.push("dano_magico_por_armadura");
    if (nome === "Ashe") tags.push("ult_dano_magico");
    if (nome === "Trundle") tags.push("rouba_status");

    var rota = window.RIFT_ROLES[nome] || "MID";
    if (skills.length > 0) {
      lista.push({
        nome: nome,
        titulo: titulo,
        rota: rota,
        classe: definirClasseReal(nome, rota, tags),
        tags: tags,
        skills: skills
      });
    }
  }
  return lista.sort(function(a, b) { return a.nome.localeCompare(b.nome); });
};
