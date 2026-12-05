window.CAMADA_TAGS = (function() {
  var PERFIS_ESPECIFICOS = {
    // ================= ATIRADORES =================
    // Crítico / DPS
    "jinx": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "caitlyn": ["atirador_dps", "dano_fisico", "critico"],
    "tristana": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "ashe": ["atirador_dps", "dano_fisico", "critico", "cc_pesado", "fragil_sem_escape"],
    "xayah": ["atirador_dps", "dano_fisico", "critico"],
    "sivir": ["atirador_dps", "dano_fisico", "critico"],
    "draven": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "nilah": ["atirador_dps", "dano_fisico", "critico", "cura_sustentada", "mobilidade"],
    "zeri": ["atirador_dps", "dano_fisico", "dano_magico", "critico", "mobilidade"],
    "senna": ["atirador_dps", "dano_fisico", "critico", "cura_sustentada", "fragil_sem_escape"],
    "kindred": ["atirador_dps", "dano_fisico", "dano_por_vida", "critico", "mobilidade"],
    "graves": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "akshan": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],

    // Atiradores Especiais (4 Tiros & All-In)
    "jhin": ["atirador_burst", "dano_execucao", "dano_fisico", "critico", "fragil_sem_escape"],
    "samira": ["atirador_allin", "cura_sustentada", "dano_fisico", "critico"],

    // Atiradores On-Hit (Efeito ao Contato)
    "vayne": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "kaisa": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_magico", "mobilidade"],
    "varus": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_magico", "cc_pesado", "fragil_sem_escape"],
    "kalista": ["atirador_onhit", "dano_fisico", "mobilidade"],
    "twitch": ["atirador_onhit", "dano_fisico", "dano_verdadeiro", "fragil_sem_escape"],
    "kogmaw": ["atirador_onhit", "dano_por_vida", "dano_magico", "fragil_sem_escape"],
    "teemo": ["atirador_onhit", "dano_magico", "mobilidade"],

    // Atiradores Caster (Habilidades / Lâmina Arcana)
    "ezreal": ["atirador_caster", "dano_fisico", "dano_magico", "mobilidade"],
    "lucian": ["atirador_caster", "dano_fisico", "critico", "mobilidade"],
    "missfortune": ["atirador_caster", "dano_fisico", "critico", "fragil_sem_escape"],
    "corki": ["atirador_caster", "dano_magico", "dano_fisico", "critico", "mobilidade"],
    "smolder": ["atirador_caster", "dano_fisico", "dano_verdadeiro", "dano_execucao", "mobilidade"],

    // ================= ASSASSINOS =================
    "zed": ["burst_assassino", "dano_execucao", "dano_fisico", "mobilidade"],
    "talon": ["burst_assassino", "dano_fisico", "mobilidade"],
    "khazix": ["burst_assassino", "dano_fisico", "mobilidade"],
    "rengar": ["burst_assassino", "dano_fisico", "cura_sustentada", "mobilidade"],
    "pyke": ["burst_assassino", "dano_execucao", "dano_fisico", "dano_verdadeiro", "cc_pesado", "mobilidade"],
    "kayn": ["burst_assassino", "dano_fisico", "dano_por_vida", "cura_sustentada", "mobilidade"],
    "nocturne": ["burst_assassino", "dano_fisico", "mobilidade"],
    "naafiri": ["burst_assassino", "dano_fisico", "mobilidade"],
    "akali": ["burst_assassino", "dano_execucao", "dano_magico", "mobilidade"],
    "ekko": ["burst_assassino", "dano_execucao", "dano_magico", "mobilidade"],
    "fizz": ["burst_assassino", "dano_magico", "mobilidade"],
    "katarina": ["burst_assassino", "dano_magico", "mobilidade"],
    "evelynn": ["burst_assassino", "dano_execucao", "dano_por_vida", "dano_magico"],
    "diana": ["burst_assassino", "dano_magico", "escudo_massivo", "mobilidade"],
    "kassadin": ["burst_assassino", "dano_magico", "mobilidade"],
    "yone": ["burst_assassino", "dano_fisico", "critico", "mobilidade"],

    // ================= MAGOS =================
    // Burst / Controle
    "syndra": ["burst_assassino", "dano_execucao", "dano_magico", "cc_pesado", "fragil_sem_escape"],
    "veigar": ["burst_assassino", "dano_execucao", "dano_magico", "cc_pesado", "fragil_sem_escape"],
    "lux": ["burst_assassino", "escudo_massivo", "cc_pesado", "dano_magico", "fragil_sem_escape"],
    "annie": ["burst_assassino", "cc_pesado", "dano_magico", "escudo_massivo", "fragil_sem_escape"],
    "ahri": ["burst_assassino", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "zoe": ["burst_assassino", "dano_magico", "dano_verdadeiro", "fragil_sem_escape"],
    "orianna": ["burst_assassino", "dano_magico", "escudo_massivo", "cc_pesado", "fragil_sem_escape"],
    "viktor": ["burst_assassino", "dano_magico", "escudo_massivo", "fragil_sem_escape"],
    "lissandra": ["burst_assassino", "dano_magico", "cc_pesado"],
    "twistedfate": ["burst_assassino", "dano_magico", "cc_pesado", "fragil_sem_escape"],
    "vex": ["burst_assassino", "dano_magico", "cc_pesado", "escudo_massivo"],
    "aurora": ["burst_assassino", "dano_magico", "dano_por_vida", "mobilidade"],
    "velkoz": ["dano_magico", "dano_verdadeiro", "fragil_sem_escape"],
    "xerath": ["dano_magico", "cc_pesado", "fragil_sem_escape"],
    "ziggs": ["dano_magico", "fragil_sem_escape"],
    "heimerdinger": ["dano_magico", "cc_pesado", "fragil_sem_escape"],

    // Magos de Batalha / Dano Contínuo
    "brand": ["dano_magico", "dano_por_vida", "fragil_sem_escape"],
    "lillia": ["lutador_dps", "dano_por_vida", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "aurelionsol": ["dano_magico", "dano_por_vida", "dano_execucao", "fragil_sem_escape"],
    "swain": ["cura_sustentada", "dano_magico", "tanque_pesado", "cc_pesado"],
    "vladimir": ["cura_sustentada", "burst_assassino", "dano_magico"],
    "mordekaiser": ["lutador_dps", "dano_por_vida", "dano_magico", "escudo_massivo", "tanque_pesado"],
    "rumble": ["lutador_dps", "dano_por_vida", "dano_magico", "escudo_massivo"],
    "zyra": ["dano_magico", "cc_pesado", "fragil_sem_escape"],
    "morgana": ["escudo_massivo", "cc_pesado", "dano_magico", "fragil_sem_escape"],
    "gwen": ["lutador_dps", "dano_por_vida", "cura_sustentada", "dano_magico", "dano_verdadeiro"],
    "kayle": ["atirador_onhit", "dano_magico", "dano_fisico", "cura_sustentada"],
    "singed": ["tanque_pesado", "dano_por_vida", "dano_magico", "cc_pesado"],
    "kennen": ["burst_assassino", "dano_magico", "cc_pesado", "mobilidade"],

    // ================= LUTADORES / BRUISERS =================
    "ambessa": ["lutador_dps", "dano_fisico", "dano_por_vida", "mobilidade", "burst_assassino"],
    "yasuo": ["lutador_dps", "dano_fisico", "critico", "mobilidade", "escudo_massivo"],
    "tryndamere": ["lutador_dps", "dano_fisico", "critico", "cura_sustentada", "mobilidade"],
    "fiora": ["cura_sustentada", "lutador_dps", "dano_fisico", "dano_por_vida", "dano_verdadeiro", "mobilidade"],
    "camille": ["lutador_dps", "dano_fisico", "dano_por_vida", "dano_verdadeiro", "mobilidade", "escudo_massivo"],
    "darius": ["lutador_dps", "dano_execucao", "cura_sustentada", "dano_fisico", "dano_verdadeiro"],
    "garen": ["lutador_dps", "dano_execucao", "dano_verdadeiro", "tanque_pesado", "dano_fisico"],
    "masteryi": ["lutador_dps", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "olaf": ["cura_sustentada", "lutador_dps", "dano_fisico", "dano_verdadeiro"],
    "aatrox": ["cura_sustentada", "lutador_dps", "dano_fisico", "cc_pesado"],
    "warwick": ["cura_sustentada", "lutador_dps", "dano_por_vida", "dano_fisico", "cc_pesado"],
    "irelia": ["cura_sustentada", "lutador_dps", "dano_fisico", "mobilidade"],
    "riven": ["escudo_massivo", "lutador_dps", "dano_execucao", "dano_fisico", "mobilidade"],
    "sett": ["escudo_massivo", "dano_por_vida", "tanque_pesado", "dano_fisico", "dano_verdadeiro", "cc_pesado"],
    "leesin": ["lutador_dps", "burst_assassino", "dano_execucao", "dano_fisico", "mobilidade"],
    "vi": ["lutador_dps", "dano_por_vida", "dano_fisico", "escudo_massivo", "cc_pesado"],
    "jax": ["lutador_dps", "dano_fisico", "dano_magico", "mobilidade"],
    "renekton": ["lutador_dps", "cura_sustentada", "dano_fisico", "cc_pesado", "mobilidade"],
    "wukong": ["lutador_dps", "cura_sustentada", "dano_fisico", "cc_pesado", "mobilidade"],
    "xinzhao": ["lutador_dps", "cura_sustentada", "dano_fisico", "cc_pesado"],
    "jarvaniv": ["lutador_dps", "dano_por_vida", "dano_fisico", "escudo_massivo", "cc_pesado"],
    "pantheon": ["lutador_dps", "burst_assassino", "dano_execucao", "dano_fisico", "cc_pesado"],
    "volibear": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "dano_magico", "escudo_massivo", "tanque_pesado"],
    "nasus": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "tanque_pesado"],
    "shyvana": ["lutador_dps", "dano_por_vida", "dano_fisico", "dano_magico", "dano_verdadeiro"],
    "hecarim": ["lutador_dps", "cura_sustentada", "dano_fisico", "cc_pesado", "mobilidade"],
    "jayce": ["lutador_dps", "burst_assassino", "dano_por_vida", "dano_fisico"],
    "gnar": ["lutador_dps", "dano_por_vida", "dano_fisico", "tanque_pesado", "cc_pesado"],
    "kled": ["lutador_dps", "dano_por_vida", "dano_fisico", "mobilidade"],
    "illaoi": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],
    "yorick": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],
    "trundle": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],
    "udyr": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "dano_magico", "tanque_pesado"],
    "viego": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "critico", "mobilidade"],
    "briar": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "cc_pesado"],

    // ================= TANQUES =================
    "malphite": ["tanque_pesado", "cc_pesado", "dano_magico", "escudo_massivo"],
    "ornn": ["tanque_pesado", "dano_por_vida", "cc_pesado", "dano_magico"],
    "leona": ["tanque_pesado", "cc_pesado"],
    "nautilus": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
"alistar": ["tanque_pesado", "cc_pesado", "cura_sustentada"],
"braum": ["tanque_pesado", "cc_pesado"],
"rammus": ["tanque_pesado", "cc_pesado", "dano_magico"],
"sion": ["tanque_pesado", "dano_por_vida", "cc_pesado", "escudo_massivo"],
"thresh": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
"galio": ["tanque_pesado", "dano_por_vida", "cc_pesado", "dano_magico", "escudo_massivo"],
"shen": ["escudo_massivo", "dano_por_vida", "tanque_pesado", "cc_pesado"],
"amumu": ["tanque_pesado", "dano_por_vida", "cc_pesado", "dano_magico"],
"drmundo": ["cura_sustentada", "dano_por_vida", "tanque_pesado", "dano_fisico"],
"maokai": ["tanque_pesado", "cura_sustentada", "dano_por_vida", "cc_pesado", "dano_magico"],
"nunu": ["tanque_pesado", "cura_sustentada", "dano_magico", "cc_pesado"],
"nunuewillump": ["tanque_pesado", "cura_sustentada", "dano_magico", "cc_pesado"],
"blitzcrank": ["tanque_pesado", "cc_pesado", "escudo_massivo", "dano_magico"],
"poppy": ["tanque_pesado", "dano_por_vida", "cc_pesado", "escudo_massivo"],
"zac": ["tanque_pesado", "cura_sustentada", "dano_por_vida", "cc_pesado", "dano_magico"],
"chogath": ["tanque_pesado", "dano_por_vida", "dano_verdadeiro", "cc_pesado", "dano_magico"],
"tahmkench": ["tanque_pesado", "cura_sustentada", "dano_por_vida", "escudo_massivo", "cc_pesado"],
"rell": ["tanque_pesado", "cc_pesado", "escudo_massivo"],
// ================= SUPORTES PEEL / ENCANTADORES =================
"lulu": ["escudo_massivo", "suporte_encantador", "cc_pesado"],
"janna": ["escudo_massivo", "cura_sustentada", "suporte_encantador", "cc_pesado"],
"soraka": ["cura_sustentada", "suporte_encantador", "dano_magico"],
"nami": ["cura_sustentada", "suporte_encantador", "cc_pesado", "dano_magico"],
"yuumi": ["cura_sustentada", "suporte_encantador", "escudo_massivo"],
"karma": ["escudo_massivo", "suporte_encantador", "dano_magico", "cc_pesado"],
"sona": ["cura_sustentada", "escudo_massivo", "suporte_encantador", "cc_pesado"],
"milio": ["cura_sustentada", "escudo_massivo", "suporte_encantador"],
"seraphine": ["escudo_massivo", "cura_sustentada", "suporte_encantador", "cc_pesado", "dano_magico"],
"rakan": ["escudo_massivo", "cura_sustentada", "suporte_encantador", "cc_pesado", "mobilidade"],
"bard": ["cura_sustentada", "suporte_encantador", "cc_pesado", "dano_magico"],
"renataglasc": ["escudo_massivo", "suporte_encantador", "cc_pesado"]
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
var jaTemSubAdc = tags.indexOf("atirador_dps") !== -1 || tags.indexOf("atirador_burst") !== -1 || tags.indexOf("atirador_allin") !== -1 || tags.indexOf("atirador_caster") !== -1 || tags.indexOf("atirador_onhit") !== -1;
if (classe.indexOf("assassino") !== -1 && tags.indexOf("burst_assassino") === -1) tags.push("burst_assassino");
if (classe.indexOf("tanque") !== -1 && tags.indexOf("tanque_pesado") === -1) tags.push("tanque_pesado");
if (classe.indexOf("atirador") !== -1 && !jaTemSubAdc) tags.push("atirador_dps", "critico");
if (classe.indexOf("mago") !== -1 && tags.indexOf("dano_magico") === -1) tags.push("dano_magico");
if (classe.indexOf("lutador") !== -1 && tags.indexOf("lutador_dps") === -1) tags.push("lutador_dps");
if (classe.indexOf("suporte") !== -1 && tags.indexOf("suporte_encantador") === -1 && tags.indexOf("tanque_pesado") === -1) tags.push("suporte_encantador");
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
function subgenero(campeaoObj) {
var tags = analisar(campeaoObj);
var nome = typeof campeaoObj === "string" ? campeaoObj : (campeaoObj && campeaoObj.nome) || "";
var chave = norm(nome);
var classe = ((campeaoObj && campeaoObj.classe) || "").toLowerCase();
if (tags.indexOf("atirador_burst") !== -1) return "sub_jhin_burst";
if (tags.indexOf("atirador_allin") !== -1) return "sub_samira_allin";
if (tags.indexOf("atirador_onhit") !== -1) return "sub_onhit";
if (tags.indexOf("atirador_caster") !== -1) return "sub_adc_caster";
if (tags.indexOf("atirador_dps") !== -1 || classe.indexOf("atirador") !== -1) return "sub_critico";
if (tags.indexOf("suporte_encantador") !== -1) return "sub_peel";
if (tags.indexOf("tanque_pesado") !== -1 && tags.indexOf("lutador_dps") === -1) return "sub_tanque";
if (["brand", "lillia", "aurelionsol", "swain", "vladimir", "mordekaiser", "rumble", "zyra", "morgana", "gwen", "kayle", "diana", "singed", "heimerdinger"].indexOf(chave) !== -1) {
return "sub_mago_dps";
}
if (classe.indexOf("mago") !== -1) return "sub_mago_burst";
if (classe.indexOf("assassino") !== -1 && tags.indexOf("dano_magico") !== -1 && tags.indexOf("dano_fisico") === -1) {
return "sub_mago_burst";
}
if (classe.indexOf("assassino") !== -1) return "sub_assassino_ad";
return "sub_bruiser";
}
return { analisar: analisar, subgenero: subgenero, perfis: PERFIS_ESPECIFICOS };
})();
