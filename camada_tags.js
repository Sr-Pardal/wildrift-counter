window.CAMADA_TAGS = (function() {
  var PERFIS_ESPECIFICOS = {
    // Assassinos / Burst
    "zed": ["burst_assassino", "dano_fisico", "mobilidade", "letalidade"],
    "akali": ["burst_assassino", "dano_magico", "mobilidade"],
    "ekko": ["burst_assassino", "dano_magico", "mobilidade"],
    "fizz": ["burst_assassino", "dano_magico", "mobilidade"],
    "talon": ["burst_assassino", "dano_fisico", "mobilidade", "letalidade"],
    "katarina": ["burst_assassino", "dano_magico", "mobilidade"],
    "khazix": ["burst_assassino", "dano_fisico", "mobilidade", "letalidade"],
    "rengar": ["burst_assassino", "dano_fisico", "mobilidade", "letalidade"],
    "evelynn": ["burst_assassino", "dano_magico"],
    "pyke": ["burst_assassino", "dano_fisico", "cc_pesado", "letalidade"],
    "kayn": ["burst_assassino", "dano_fisico", "mobilidade"],
    "yone": ["burst_assassino", "dano_fisico", "critico", "mobilidade"],
    "yasuo": ["lutador_dps", "dano_fisico", "critico", "mobilidade", "escudo_massivo"],

    // Cura Real / Vampiro
    "aatrox": ["cura_sustentada", "lutador_dps", "dano_fisico"],
    "soraka": ["cura_sustentada", "suporte_encantador", "dano_magico"],
    "drmundo": ["cura_sustentada", "tanque_pesado", "dano_fisico"],
    "vladimir": ["cura_sustentada", "burst_assassino", "dano_magico"],
    "warwick": ["cura_sustentada", "lutador_dps", "dano_fisico", "cc_pesado"],
    "yuumi": ["cura_sustentada", "suporte_encantador", "escudo_massivo"],
    "swain": ["cura_sustentada", "dano_magico", "tanque_pesado"],
    "olaf": ["cura_sustentada", "lutador_dps", "dano_fisico"],
    "sylas": ["cura_sustentada", "burst_assassino", "dano_magico"],
    "fiora": ["cura_sustentada", "lutador_dps", "dano_fisico", "mobilidade"],
    "irelia": ["cura_sustentada", "lutador_dps", "dano_fisico", "mobilidade"],
    "samira": ["cura_sustentada", "atirador_dps", "dano_fisico", "critico"],

    // Escudos Massivos
    "lulu": ["escudo_massivo", "suporte_encantador", "cc_pesado"],
    "janna": ["escudo_massivo", "suporte_encantador", "cc_pesado"],
    "karma": ["escudo_massivo", "suporte_encantador", "dano_magico"],
    "sett": ["escudo_massivo", "tanque_pesado", "dano_fisico", "cc_pesado"],
    "shen": ["escudo_massivo", "tanque_pesado", "cc_pesado"],
    "riven": ["escudo_massivo", "lutador_dps", "dano_fisico", "mobilidade"],
    "seraphine": ["escudo_massivo", "cura_sustentada", "cc_pesado", "dano_magico"],
    "lux": ["escudo_massivo", "burst_assassino", "cc_pesado", "dano_magico"],
    "morgana": ["escudo_massivo", "cc_pesado", "dano_magico"],

    // Tanques Pesados & CC
    "malphite": ["tanque_pesado", "cc_pesado", "dano_magico"],
    "ornn": ["tanque_pesado", "cc_pesado", "dano_magico"],
    "leona": ["tanque_pesado", "cc_pesado"],
    "nautilus": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
    "alistar": ["tanque_pesado", "cc_pesado"],
    "braum": ["tanque_pesado", "cc_pesado"],
    "rammus": ["tanque_pesado", "cc_pesado"],
    "sion": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
    "amumu": ["tanque_pesado", "cc_pesado", "dano_magico"],
    "thresh": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
    "galio": ["tanque_pesado", "cc_pesado", "dano_magico"],

    // Atiradores
    "draven": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "jinx": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "caitlyn": ["atirador_dps", "dano_fisico", "critico"],
    "vayne": ["atirador_dps", "dano_fisico", "mobilidade"],
    "kaisa": ["atirador_dps", "dano_fisico", "dano_magico", "mobilidade"],
    "ezreal": ["atirador_dps", "dano_fisico", "mobilidade"],
    "jhin": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "tristana": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "lucian": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "ashe": ["atirador_dps", "dano_fisico", "cc_pesado", "fragil_sem_escape"],
    "varus": ["atirador_dps", "dano_fisico", "dano_magico", "cc_pesado", "fragil_sem_escape"]
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function analisar(campeaoObj) {
    var nome = typeof campeaoObj === "string" ? campeaoObj : (campeaoObj && campeaoObj.nome) || "";
    var chave = norm(nome);
    var tags = (PERFIS_ESPECIFICOS[chave] || []).slice();

    // Leitura complementar do texto e classe do campeao (para campeoes fora do mapa fixo)
    var classe = ((campeaoObj && campeaoObj.classe) || "").toLowerCase();
    var texto = ((campeaoObj && (campeaoObj.textoCompleto || campeaoObj.desc)) || "").toLowerCase();

    if (classe.indexOf("assassino") !== -1 && tags.indexOf("burst_assassino") === -1) tags.push("burst_assassino");
    if (classe.indexOf("tanque") !== -1 && tags.indexOf("tanque_pesado") === -1) tags.push("tanque_pesado");
    if (classe.indexOf("atirador") !== -1 && tags.indexOf("atirador_dps") === -1) tags.push("atirador_dps");
    if (classe.indexOf("mago") !== -1 && tags.indexOf("dano_magico") === -1) tags.push("dano_magico");
    if (classe.indexOf("lutador") !== -1 && tags.indexOf("lutador_dps") === -1) tags.push("lutador_dps");

    if (texto.indexOf("atordo") !== -1 || texto.indexOf("enraiz") !== -1 || texto.indexOf("arremessa") !== -1 || texto.indexOf("suprim") !== -1) {
      if (tags.indexOf("cc_pesado") === -1) tags.push("cc_pesado");
    }
    if ((texto.indexOf("cura") !== -1 || texto.indexOf("vampirismo") !== -1) && tags.indexOf("cura_sustentada") === -1 && classe.indexOf("suporte") !== -1) {
      tags.push("cura_sustentada");
    }
    if (texto.indexOf("escudo") !== -1 && texto.indexOf("aliado") !== -1 && tags.indexOf("escudo_massivo") === -1) {
      tags.push("escudo_massivo");
    }
    if (tags.indexOf("dano_fisico") === -1 && tags.indexOf("dano_magico") === -1) {
      tags.push(classe.indexOf("mago") !== -1 || classe.indexOf("suporte") !== -1 ? "dano_magico" : "dano_fisico");
    }

    return tags;
  }

  return {
    analisar: analisar,
    perfis: PERFIS_ESPECIFICOS
  };
})();
