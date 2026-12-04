window.CAMADA_TAGS = (function() {
  var PERFIS_ESPECIFICOS = {
    // Execução & Burst
    "zed": ["burst_assassino", "dano_execucao", "dano_fisico", "mobilidade"],
    "akali": ["burst_assassino", "dano_execucao", "dano_magico", "mobilidade"],
    "ekko": ["burst_assassino", "dano_magico", "mobilidade"],
    "fizz": ["burst_assassino", "dano_magico", "mobilidade"],
    "talon": ["burst_assassino", "dano_fisico", "mobilidade"],
    "katarina": ["burst_assassino", "dano_magico", "mobilidade"],
    "khazix": ["burst_assassino", "dano_fisico", "mobilidade"],
    "rengar": ["burst_assassino", "dano_fisico", "dano_critico", "mobilidade"],
    "evelynn": ["burst_assassino", "dano_execucao", "dano_por_vida", "dano_magico"],
    "pyke": ["burst_assassino", "dano_execucao", "dano_fisico", "dano_verdadeiro", "cc_pesado"],
    "kayn": ["burst_assassino", "dano_fisico", "mobilidade"],
    "syndra": ["burst_assassino", "dano_execucao", "dano_magico", "cc_pesado"],
    "veigar": ["burst_assassino", "dano_execucao", "dano_magico", "cc_pesado"],
    "yone": ["burst_assassino", "dano_fisico", "dano_critico", "critico", "mobilidade"],
    "yasuo": ["lutador_dps", "dano_fisico", "dano_critico", "critico", "mobilidade", "escudo_massivo"],
    "tryndamere": ["lutador_dps", "dano_fisico", "dano_critico", "critico", "mobilidade"],

    // Dano Baseado em Vida (% HP) & Dano Real
    "vayne": ["atirador_dps", "dano_por_vida", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "brand": ["dano_magico", "dano_por_vida"],
    "lillia": ["lutador_dps", "dano_por_vida", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "gwen": ["lutador_dps", "dano_por_vida", "cura_sustentada", "dano_magico", "dano_verdadeiro"],
    "varus": ["atirador_dps", "dano_por_vida", "dano_fisico", "dano_magico", "cc_pesado", "fragil_sem_escape"],
    "amumu": ["tanque_pesado", "dano_por_vida", "cc_pesado", "dano_magico"],
    "urgot": ["lutador_dps", "dano_execucao", "dano_por_vida", "dano_fisico", "tanque_pesado"],
    "fiora": ["cura_sustentada", "lutador_dps", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "camille": ["lutador_dps", "dano_fisico", "dano_verdadeiro", "mobilidade", "escudo_massivo"],
    "darius": ["lutador_dps", "dano_execucao", "cura_sustentada", "dano_fisico", "dano_verdadeiro"],
    "garen": ["lutador_dps", "dano_execucao", "dano_verdadeiro", "tanque_pesado", "dano_fisico"],
    "masteryi": ["lutador_dps", "dano_fisico", "dano_verdadeiro", "dano_critico", "mobilidade"],
    "olaf": ["cura_sustentada", "lutador_dps", "dano_fisico", "dano_verdadeiro"],
    "ahri": ["burst_assassino", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "velkoz": ["dano_magico", "dano_verdadeiro"],

    // Cura Real / Vampiro
    "aatrox": ["cura_sustentada", "lutador_dps", "dano_fisico"],
    "soraka": ["cura_sustentada", "suporte_encantador", "dano_magico"],
    "drmundo": ["cura_sustentada", "tanque_pesado", "dano_fisico"],
    "vladimir": ["cura_sustentada", "burst_assassino", "dano_magico"],
    "warwick": ["cura_sustentada", "lutador_dps", "dano_fisico", "cc_pesado"],
    "yuumi": ["cura_sustentada", "suporte_encantador", "escudo_massivo"],
    "swain": ["cura_sustentada", "dano_magico", "tanque_pesado"],
    "sylas": ["cura_sustentada", "burst_assassino", "dano_magico"],
    "irelia": ["cura_sustentada", "lutador_dps", "dano_fisico", "mobilidade"],
    "samira": ["cura_sustentada", "atirador_dps", "dano_fisico", "dano_critico", "critico"],

    // Escudos Massivos
    "lulu": ["escudo_massivo", "suporte_encantador", "cc_pesado"],
    "janna": ["escudo_massivo", "suporte_encantador", "cc_pesado"],
    "karma": ["escudo_massivo", "suporte_encantador", "dano_magico"],
    "sett": ["escudo_massivo", "dano_por_vida", "tanque_pesado", "dano_fisico", "dano_verdadeiro", "cc_pesado"],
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
    "thresh": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
    "galio": ["tanque_pesado", "cc_pesado", "dano_magico"],

    // Atiradores Críticos
    "draven": ["atirador_dps", "dano_fisico", "dano_critico", "critico", "fragil_sem_escape"],
    "jinx": ["atirador_dps", "dano_fisico", "dano_critico", "critico", "fragil_sem_escape"],
    "caitlyn": ["atirador_dps", "dano_fisico", "dano_critico", "critico"],
    "kaisa": ["atirador_dps", "dano_fisico", "dano_magico", "mobilidade"],
    "ezreal": ["atirador_dps", "dano_fisico", "mobilidade"],
    "jhin": ["atirador_dps", "dano_execucao", "dano_fisico", "dano_critico", "critico", "fragil_sem_escape"],
    "tristana": ["atirador_dps", "dano_fisico", "dano_critico", "critico", "mobilidade"],
    "lucian": ["atirador_dps", "dano_fisico", "dano_critico", "critico", "mobilidade"],
    "senna": ["atirador_dps", "dano_fisico", "dano_critico", "cura_sustentada"],
    "ashe": ["atirador_dps", "dano_fisico", "dano_critico", "cc_pesado", "fragil_sem_escape"]
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function analisar(campeaoObj) {
    var nome = typeof campeaoObj === "string" ? campeaoObj : (campeaoObj && campeaoObj.nome) || "";
    var chave = norm(nome);
    var tags = (PERFIS_ESPECIFICOS[chave] || []).slice();

    var classe = ((campeaoObj && campeaoObj.classe) || "").toLowerCase();
    var texto = ((campeaoObj && (campeaoObj.textoCompleto || campeaoObj.desc)) || "").toLowerCase();

    if (classe.indexOf("assassino") !== -1 && tags.indexOf("burst_assassino") === -1) tags.push("burst_assassino");
    if (classe.indexOf("tanque") !== -1 && tags.indexOf("tanque_pesado") === -1) tags.push("tanque_pesado");
    if (classe.indexOf("atirador") !== -1 && tags.indexOf("atirador_dps") === -1) tags.push("atirador_dps", "dano_critico");
    if (classe.indexOf("mago") !== -1 && tags.indexOf("dano_magico") === -1) tags.push("dano_magico");
    if (classe.indexOf("lutador") !== -1 && tags.indexOf("lutador_dps") === -1) tags.push("lutador_dps");

    if (texto.indexOf("dano verdadeiro") !== -1 || texto.indexOf("dano real") !== -1 || texto.indexOf("true damage") !== -1) {
      if (tags.indexOf("dano_verdadeiro") === -1) tags.push("dano_verdadeiro");
    }
    if (texto.indexOf("vida máxima") !== -1 || texto.indexOf("vida atual") !== -1 || texto.indexOf("max health") !== -1) {
      if (tags.indexOf("dano_por_vida") === -1) tags.push("dano_por_vida");
    }
    if (texto.indexOf("vida perdida") !== -1 || texto.indexOf("executa") !== -1 || texto.indexOf("missing health") !== -1) {
      if (tags.indexOf("dano_execucao") === -1) tags.push("dano_execucao");
    }
    if (texto.indexOf("atordo") !== -1 || texto.indexOf("enraiz") !== -1 || texto.indexOf("arremessa") !== -1 || texto.indexOf("suprim") !== -1) {
      if (tags.indexOf("cc_pesado") === -1) tags.push("cc_pesado");
    }
    if (tags.indexOf("dano_fisico") === -1 && tags.indexOf("dano_magico") === -1) {
      tags.push(classe.indexOf("mago") !== -1 || classe.indexOf("suporte") !== -1 ? "dano_magico" : "dano_fisico");
    }

    return tags;
  }

  return { analisar: analisar, perfis: PERFIS_ESPECIFICOS };
})();
