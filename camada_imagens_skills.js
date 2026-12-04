window.CAMADA_IMAGENS_SKILLS = (function() {
  var ddragonHost = ["https://ddragon", "leagueoflegends", "com"].join(".");
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var versaoRiot = localStorage.getItem("rift_versao_riot") || "16.23.1";
  var CACHE_SKILLS_KEY = "rift_wr_skills_cache_v1";

  var CACHE_WR = {};
  try { CACHE_WR = JSON.parse(localStorage.getItem(CACHE_SKILLS_KEY) || "{}"); } catch (e) {}

  var MAPA_ID_RIOT = {
    "bardo": "Bard",
    "wukong": "MonkeyKing",
    "nunu & willump": "Nunu",
    "dr. mundo": "DrMundo",
    "aurelion sol": "AurelionSol",
    "lee sin": "LeeSin",
    "master yi": "MasterYi",
    "miss fortune": "MissFortune",
    "twisted fate": "TwistedFate",
    "xin zhao": "XinZhao",
    "jarvan iv": "JarvanIV",
    "kai'sa": "Kaisa",
    "kha'zix": "Khazix",
    "vel'koz": "Velkoz",
    "cho'gath": "Chogath",
    "kog'maw": "KogMaw",
    "rek'sai": "RekSai",
    "bel'veth": "Belveth",
    "k'sante": "KSante",
    "renata glasc": "Renata"
  };

  var DADOS_RIOT_CHAMP = {};
  var filaWiki = [];
  var rodandoWiki = false;

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "");
  }

  function idRiot(nome) {
    var low = String(nome || "").toLowerCase().trim();
    if (MAPA_ID_RIOT[low]) return MAPA_ID_RIOT[low];
    return String(nome || "").replace(/[^a-zA-Z0-9]/g, "");
  }

  function fallbackSkill(tecla) {
    var txt = (tecla || "SK").toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='64' height='64'><rect width='64' height='64' rx='8' fill='#132238' stroke='#38bdf8' stroke-width='2'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#38bdf8' font-family='sans-serif' font-size='22' font-weight='bold'>" + txt + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function salvarCache() {
    try { localStorage.setItem(CACHE_SKILLS_KEY, JSON.stringify(CACHE_WR)); } catch (e) {}
  }

  // Fila gentil para atualizar icones exclusivos do Wild Rift na Wiki sem tomar 429
  function processarFilaWiki() {
    if (rodandoWiki || filaWiki.length === 0) return;
    var item = filaWiki.shift();
    var chave = norm(item.campeao + "_" + item.nomeSkill);

    if (CACHE_WR[chave]) {
      if (item.imgEl && item.imgEl.isConnected) {
        item.imgEl.referrerPolicy = "no-referrer";
        item.imgEl.src = CACHE_WR[chave];
      }
      return setTimeout(processarFilaWiki, 50);
    }

    if (!item.nomeSkill) return setTimeout(processarFilaWiki, 50);

    rodandoWiki = true;
    var arqWiki = item.nomeSkill.trim().replace(/\s+/g, "_") + ".png";
    var urlWiki = wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(arqWiki);

    var teste = new Image();
    teste.referrerPolicy = "no-referrer";
    teste.onload = function() {
      if (teste.naturalWidth > 24) {
        CACHE_WR[chave] = urlWiki;
        salvarCache();
        if (item.imgEl && item.imgEl.isConnected) {
          item.imgEl.referrerPolicy = "no-referrer";
          item.imgEl.src = urlWiki;
        }
      }
      rodandoWiki = false;
      setTimeout(processarFilaWiki, 700);
    };
    teste.onerror = function() {
      rodandoWiki = false;
      setTimeout(processarFilaWiki, 1200);
    };
    teste.src = urlWiki;
  }

  // Busca as urls oficiais das 5 habilidades (P, Q/1, W/2, E/3, R/Ult) no Data Dragon da Riot
  function buscarSkillsRiot(campeao, callback) {
    var id = idRiot(campeao);
    if (!id) return callback(null);
    if (DADOS_RIOT_CHAMP[id]) return callback(DADOS_RIOT_CHAMP[id]);

    var urlJson = ddragonHost + "/cdn/" + versaoRiot + "/data/pt_BR/champion/" + id + ".json";
    fetch(urlJson)
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(json) {
        var data = json && json.data && json.data[id];
        if (!data) return callback(null);

        var mapa = {
          P: {
            nome: data.passive ? data.passive.name : "Passiva",
            img: data.passive && data.passive.image ? (ddragonHost + "/cdn/" + versaoRiot + "/img/passive/" + data.passive.image.full) : ""
          },
          Q: data.spells && data.spells[0] ? { nome: data.spells[0].name, img: ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + data.spells[0].image.full } : null,
          W: data.spells && data.spells[1] ? { nome: data.spells[1].name, img: ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + data.spells[1].image.full } : null,
          E: data.spells && data.spells[2] ? { nome: data.spells[2].name, img: ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + data.spells[2].image.full } : null,
          R: data.spells && data.spells[3] ? { nome: data.spells[3].name, img: ddragonHost + "/cdn/" + versaoRiot + "/img/spell/" + data.spells[3].image.full } : null
        };
        DADOS_RIOT_CHAMP[id] = mapa;
        callback(mapa);
      })
      .catch(function() { callback(null); });
  }

  // Aplica a imagem hibrida em um elemento <img> de habilidade (tecla: 'P', 'Q', 'W', 'E', 'R')
  function aplicarSkill(imgEl, campeao, tecla, nomeSkillOpcional) {
    if (!imgEl) return;
    var t = (tecla || "P").toUpperCase();
    if (t === "1") t = "Q";
    if (t === "2") t = "W";
    if (t === "3") t = "E";
    if (t === "4" || t === "ULT") t = "R";

    imgEl.referrerPolicy = "no-referrer";
    imgEl.src = fallbackSkill(t);

    buscarSkillsRiot(campeao, function(mapa) {
      if (!mapa || !mapa[t]) return;
      var info = mapa[t];
      var nomeSkill = nomeSkillOpcional || info.nome || "";
      var chave = norm(campeao + "_" + nomeSkill);

      if (CACHE_WR[chave]) {
        imgEl.src = CACHE_WR[chave];
      } else if (info.img) {
        imgEl.onerror = function() { this.onerror = null; this.src = fallbackSkill(t); };
        imgEl.src = info.img;
        if (nomeSkill && filaWiki.every(function(x) { return norm(x.campeao + "_" + x.nomeSkill) !== chave; })) {
          filaWiki.push({ imgEl: imgEl, campeao: campeao, nomeSkill: nomeSkill });
          setTimeout(processarFilaWiki, 400);
        }
      }
    });
  }

  // Busca a descricao das habilidades dentro dos arquivos de texto carregados (campeoes.txt ou itens.txt)
  function buscarDescricoesTexto(campeao) {
    var textos = [];
    try {
      var cTxt = localStorage.getItem("rift_campeoes_txt") || "";
      var iTxt = localStorage.getItem("rift_itens_txt_v7") || localStorage.getItem("rift_itens_txt_v6") || "";
      if (cTxt) textos.push(cTxt);
      if (iTxt) textos.push(iTxt);
    } catch (e) {}

    var alvo = norm(campeao);
    for (var i = 0; i < textos.length; i++) {
      var blocos = textos[i].split("### ");
      for (var b = 1; b < blocos.length; b++) {
        var primeiraLinha = (blocos[b].split("\n")[0] || "").trim();
        if (norm(primeiraLinha) === alvo) {
          return blocos[b];
        }
      }
    }
    return "";
  }

  return {
    aplicar: aplicarSkill,
    buscarRiot: buscarSkillsRiot,
    descricoesTexto: buscarDescricoesTexto,
    fallback: fallbackSkill
  };
})();
