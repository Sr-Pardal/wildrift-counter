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
    "rengar": ["burst_assassino", "dano_fisico", "mobilidade"],
    "evelynn": ["burst_assassino", "dano_execucao", "dano_por_vida", "dano_magico"],
    "pyke": ["burst_assassino", "dano_execucao", "dano_fisico", "dano_verdadeiro", "cc_pesado"],
    "kayn": ["burst_assassino", "dano_fisico", "mobilidade"],
    "syndra": ["burst_assassino", "dano_execucao", "dano_magico", "cc_pesado"],
    "veigar": ["burst_assassino", "dano_execucao", "dano_magico", "cc_pesado"],
    "yone": ["burst_assassino", "dano_fisico", "critico", "mobilidade"],
    "yasuo": ["lutador_dps", "dano_fisico", "critico", "mobilidade", "escudo_massivo"],
    "tryndamere": ["lutador_dps", "dano_fisico", "critico", "mobilidade"],

    // Dano Baseado em Vida (% HP) & Dano Real
    "vayne": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "brand": ["dano_magico", "dano_por_vida"],
    "lillia": ["lutador_dps", "dano_por_vida", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "gwen": ["lutador_dps", "dano_por_vida", "cura_sustentada", "dano_magico", "dano_verdadeiro"],
    "varus": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_magico", "cc_pesado", "fragil_sem_escape"],
    "amumu": ["tanque_pesado", "dano_por_vida", "cc_pesado", "dano_magico"],
    "urgot": ["lutador_dps", "dano_execucao", "dano_por_vida", "dano_fisico", "tanque_pesado"],
    "fiora": ["cura_sustentada", "lutador_dps", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "camille": ["lutador_dps", "dano_fisico", "dano_verdadeiro", "mobilidade", "escudo_massivo"],
    "darius": ["lutador_dps", "dano_execucao", "cura_sustentada", "dano_fisico", "dano_verdadeiro"],
    "garen": ["lutador_dps", "dano_execucao", "dano_verdadeiro", "tanque_pesado", "dano_fisico"],
    "masteryi": ["lutador_dps", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "olaf": ["cura_sustentada", "lutador_dps", "dano_fisico", "dano_verdadeiro"],
    "ahri": ["burst_assassino", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "velkoz": ["dano_magico", "dano_verdadeiro"],
    "ambessa": ["lutador_dps", "dano_fisico", "mobilidade", "burst_assassino"],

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
    "samira": ["atirador_allin", "cura_sustentada", "dano_fisico", "critico"],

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

    // Atiradores (Crítico, Burst, Caster e On-Hit)
    "draven": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "jinx": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "caitlyn": ["atirador_dps", "dano_fisico", "critico"],
    "kaisa": ["atirador_onhit", "dano_fisico", "dano_magico", "mobilidade"],
    "kalista": ["atirador_onhit", "dano_fisico", "mobilidade"],
    "twitch": ["atirador_onhit", "dano_fisico", "fragil_sem_escape"],
    "kogmaw": ["atirador_onhit", "dano_por_vida", "dano_magico", "fragil_sem_escape"],
    "ezreal": ["atirador_caster", "dano_fisico", "mobilidade"],
    "smolder": ["atirador_caster", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "lucian": ["atirador_caster", "dano_fisico", "critico", "mobilidade"],
    "missfortune": ["atirador_caster", "dano_fisico", "critico", "fragil_sem_escape"],
    "corki": ["atirador_caster", "dano_magico", "critico", "mobilidade"],
    "jhin": ["atirador_burst", "dano_execucao", "dano_fisico", "critico", "fragil_sem_escape"],
    "tristana": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "senna": ["atirador_dps", "dano_fisico", "cura_sustentada"],
    "ashe": ["atirador_dps", "dano_fisico", "cc_pesado", "fragil_sem_escape"]
  };

  var SUBGENEROS = {
    // Atiradores Crítico
    "jinx": "sub_critico", "draven": "sub_critico", "caitlyn": "sub_critico",
    "tristana": "sub_critico", "ashe": "sub_critico", "xayah": "sub_critico",
    "sivir": "sub_critico", "yasuo": "sub_critico", "yone": "sub_critico", "senna": "sub_critico",

    // Atiradores Especiais (Jhin 4 Tiros & Samira All-In)
    "jhin": "sub_jhin_burst",
    "samira": "sub_samira_allin",

    // Atiradores On-Hit
    "vayne": "sub_onhit", "kaisa": "sub_onhit", "varus": "sub_onhit",
    "kalista": "sub_onhit", "twitch": "sub_onhit", "kogmaw": "sub_onhit",

    // Atiradores Caster
    "ezreal": "sub_adc_caster", "lucian": "sub_adc_caster", "missfortune": "sub_adc_caster",
    "corki": "sub_adc_caster", "smolder": "sub_adc_caster",

    // Magos Burst / Assassinos AP
    "syndra": "sub_mago_burst", "lux": "sub_mago_burst", "annie": "sub_mago_burst",
    "veigar": "sub_mago_burst", "ahri": "sub_mago_burst", "zoe": "sub_mago_burst",
    "ekko": "sub_mago_burst", "fizz": "sub_mago_burst", "akali": "sub_mago_burst",
    "evelynn": "sub_mago_burst", "katarina": "sub_mago_burst", "orianna": "sub_mago_burst",

    // Magos DPS / Batalha
    "brand": "sub_mago_dps", "lillia": "sub_mago_dps", "aurelionsol": "sub_mago_dps",
    "swain": "sub_mago_dps", "vladimir": "sub_mago_dps", "mordekaiser": "sub_mago_dps",
    "rumble": "sub_mago_dps", "zyra": "sub_mago_dps", "morgana": "sub_mago_dps",
    "gwen": "sub_mago_dps", "kayle": "sub_mago_dps", "diana": "sub_mago_dps",

    // Assassinos AD
    "zed": "sub_assassino_ad", "talon": "sub_assassino_ad", "khazix": "sub_assassino_ad",
    "rengar": "sub_assassino_ad", "pyke": "sub_assassino_ad", "kayn": "sub_assassino_ad",

    // Bruisers / Lutadores Híbridos
    "ambessa": "sub_bruiser", "darius": "sub_bruiser", "sett": "sub_bruiser",
    "camille": "sub_bruiser", "vi": "sub_bruiser", "jax": "sub_bruiser",
    "irelia": "sub_bruiser", "riven": "sub_bruiser", "renekton": "sub_bruiser",
    "leesin": "sub_bruiser", "wukong": "sub_bruiser", "xinzhao": "sub_bruiser",
    "aatrox": "sub_bruiser", "fiora": "sub_bruiser", "urgot": "sub_bruiser",
    "olaf": "sub_bruiser", "warwick": "sub_bruiser", "garen": "sub_bruiser",
    "jarvaniv": "sub_bruiser", "pantheon": "sub_bruiser", "volibear": "sub_bruiser",

    // Suportes Peel / Encantadores
    "lulu": "sub_peel", "janna": "sub_peel", "soraka": "sub_peel",
    "nami": "sub_peel", "yuumi": "sub_peel", "karma": "sub_peel",
    "sona": "sub_peel", "milio": "sub_peel", "seraphine": "sub_peel",

    // Tanques Vanguarda
    "leona": "sub_tanque", "nautilus": "sub_tanque", "ornn": "sub_tanque",
    "malphite": "sub_tanque", "alistar": "sub_tanque", "braum": "sub_tanque",
    "thresh": "sub_tanque", "sion": "sub_tanque", "amumu": "sub_tanque",
    "rammus": "sub_tanque", "shen": "sub_tanque", "galio": "sub_tanque",
    "drmundo": "sub_tanque", "maokai": "sub_tanque", "nunu": "sub_tanque", "nunuewillump": "sub_tanque"
  };

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }

  function subgenero(campeaoObj) {
    var nome = typeof campeaoObj === "string" ? campeaoObj : (campeaoObj && campeaoObj.nome) || "";
    var chave = norm(nome);
    if (SUBGENEROS[chave]) return SUBGENEROS[chave];

    var classe = ((campeaoObj && campeaoObj.classe) || "").toLowerCase();
    if (classe.indexOf("atirador") !== -1) return "sub_critico";
    if (classe.indexOf("assassino") !== -1) return "sub_assassino_ad";
    if (classe.indexOf("mago") !== -1) return "sub_mago_burst";
    if (classe.indexOf("suporte") !== -1) return "sub_peel";
    if (classe.indexOf("tanque") !== -1) return "sub_tanque";
    return "sub_bruiser";
  }

  function analisar(campeaoObj) {
    var nome = typeof campeaoObj === "string" ? campeaoObj : (campeaoObj && campeaoObj.nome) || "";
    var chave = norm(nome);
var tags = (PERFIS_ESPECIFICOS[chave] || []).slice();
var classe = ((campeaoObj && campeaoObj.classe) || "").toLowerCase();
var texto = ((campeaoObj && (campeaoObj.textoCompleto || campeaoObj.desc)) || "").toLowerCase();
var jaTemSubAdc = tags.indexOf("atirador_dps") !== -1 || tags.indexOf("atirador_burst") !== -1 || tags.indexOf("atirador_allin") !== -1 || tags.indexOf("atirador_caster") !== -1 || tags.indexOf("atirador_onhit") !== -1;
if (classe.indexOf("assassino") !== -1 && tags.indexOf("burst_assassino") === -1) tags.push("burst_assassino");
if (classe.indexOf("tanque") !== -1 && tags.indexOf("tanque_pesado") === -1) tags.push("tanque_pesado");
if (classe.indexOf("atirador") !== -1 && !jaTemSubAdc) tags.push("atirador_dps", "critico");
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
return { analisar: analisar, subgenero: subgenero, perfis: PERFIS_ESPECIFICOS };
})();
