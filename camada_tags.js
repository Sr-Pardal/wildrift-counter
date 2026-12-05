window.CAMADA_TAGS = (function() {
  var PERFIS_ESPECIFICOS = {
    // ================= ATIRADORES =================
    "jinx": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "caitlyn": ["atirador_dps", "dano_fisico", "critico"],
    "tristana": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "ashe": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "xayah": ["atirador_dps", "dano_fisico", "critico"],
    "sivir": ["atirador_dps", "dano_fisico", "critico"],
    "draven": ["atirador_dps", "dano_fisico", "critico", "fragil_sem_escape"],
    "nilah": ["atirador_dps", "dano_fisico", "critico", "cura_sustentada", "mobilidade"],
    "zeri": ["atirador_dps", "dano_fisico", "dano_magico", "critico", "mobilidade"],
    "senna": ["atirador_dps", "dano_fisico", "critico", "cura_sustentada", "fragil_sem_escape"],
    "kindred": ["atirador_dps", "dano_fisico", "dano_por_vida", "critico", "mobilidade"],
    "graves": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "akshan": ["atirador_dps", "dano_fisico", "critico", "mobilidade"],
    "jhin": ["atirador_burst", "dano_execucao", "dano_fisico", "critico", "fragil_sem_escape"],
    "samira": ["atirador_allin", "cura_sustentada", "dano_fisico", "critico"],
    "vayne": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_verdadeiro", "mobilidade"],
    "kaisa": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_magico", "mobilidade"],
    "varus": ["atirador_onhit", "dano_por_vida", "dano_fisico", "dano_magico", "fragil_sem_escape"],
    "kalista": ["atirador_onhit", "dano_fisico", "mobilidade"],
    "twitch": ["atirador_onhit", "dano_fisico", "dano_verdadeiro", "fragil_sem_escape"],
    "kogmaw": ["atirador_onhit", "dano_por_vida", "dano_magico", "fragil_sem_escape"],
    "teemo": ["atirador_onhit", "dano_magico", "mobilidade"],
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
    "pyke": ["burst_assassino", "dano_execucao", "dano_fisico", "dano_verdadeiro", "mobilidade"],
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
    "syndra": ["burst_assassino", "dano_execucao", "dano_magico", "fragil_sem_escape"],
    "veigar": ["burst_assassino", "dano_execucao", "dano_magico", "fragil_sem_escape"],
    "lux": ["burst_assassino", "escudo_massivo", "dano_magico", "fragil_sem_escape"],
    "annie": ["burst_assassino", "dano_magico", "escudo_massivo", "fragil_sem_escape"],
    "ahri": ["burst_assassino", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "zoe": ["burst_assassino", "dano_magico", "dano_verdadeiro", "fragil_sem_escape"],
    "orianna": ["burst_assassino", "dano_magico", "escudo_massivo", "fragil_sem_escape"],
    "viktor": ["burst_assassino", "dano_magico", "escudo_massivo", "fragil_sem_escape"],
    "lissandra": ["burst_assassino", "dano_magico"],
    "twistedfate": ["burst_assassino", "dano_magico", "fragil_sem_escape"],
    "vex": ["burst_assassino", "dano_magico", "escudo_massivo"],
    "aurora": ["burst_assassino", "dano_magico", "dano_por_vida", "mobilidade"],
    "velkoz": ["dano_magico", "dano_verdadeiro", "fragil_sem_escape"],
    "xerath": ["dano_magico", "fragil_sem_escape"],
    "ziggs": ["dano_magico", "fragil_sem_escape"],
    "heimerdinger": ["dano_magico", "fragil_sem_escape"],
    "brand": ["dano_magico", "dano_por_vida", "fragil_sem_escape"],
    "lillia": ["lutador_dps", "dano_por_vida", "dano_magico", "dano_verdadeiro", "mobilidade"],
    "aurelionsol": ["dano_magico", "dano_por_vida", "dano_execucao", "fragil_sem_escape"],
    "swain": ["cura_sustentada", "dano_magico", "tanque_pesado"],
    "vladimir": ["cura_sustentada", "burst_assassino", "dano_magico"],
    "mordekaiser": ["lutador_dps", "dano_por_vida", "dano_magico", "escudo_massivo", "tanque_pesado"],
    "rumble": ["lutador_dps", "dano_por_vida", "dano_magico", "escudo_massivo"],
    "zyra": ["dano_magico", "fragil_sem_escape"],
    "morgana": ["escudo_massivo", "dano_magico", "fragil_sem_escape"],
    "gwen": ["lutador_dps", "dano_por_vida", "cura_sustentada", "dano_magico", "dano_verdadeiro"],
    "kayle": ["atirador_onhit", "dano_magico", "dano_fisico", "cura_sustentada"],
    "singed": ["tanque_pesado", "dano_por_vida", "dano_magico"],
    "kennen": ["burst_assassino", "dano_magico", "mobilidade"],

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
    "aatrox": ["cura_sustentada", "lutador_dps", "dano_fisico"],
    "warwick": ["cura_sustentada", "lutador_dps", "dano_por_vida", "dano_fisico"],
    "irelia": ["cura_sustentada", "lutador_dps", "dano_fisico", "mobilidade"],
    "riven": ["escudo_massivo", "lutador_dps", "dano_execucao", "dano_fisico", "mobilidade"],
    "sett": ["escudo_massivo", "dano_por_vida", "tanque_pesado", "dano_fisico", "dano_verdadeiro"],
    "leesin": ["lutador_dps", "burst_assassino", "dano_execucao", "dano_fisico", "mobilidade"],
    "vi": ["lutador_dps", "dano_por_vida", "dano_fisico", "escudo_massivo"],
    "jax": ["lutador_dps", "dano_fisico", "dano_magico", "mobilidade"],
    "renekton": ["lutador_dps", "cura_sustentada", "dano_fisico", "mobilidade"],
    "wukong": ["lutador_dps", "cura_sustentada", "dano_fisico", "mobilidade"],
    "xinzhao": ["lutador_dps", "cura_sustentada", "dano_fisico"],
    "jarvaniv": ["lutador_dps", "dano_por_vida", "dano_fisico", "escudo_massivo"],
    "pantheon": ["lutador_dps", "burst_assassino", "dano_execucao", "dano_fisico"],
    "volibear": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "dano_magico", "escudo_massivo", "tanque_pesado"],
    "nasus": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "tanque_pesado"],
    "shyvana": ["lutador_dps", "dano_por_vida", "dano_fisico", "dano_magico", "dano_verdadeiro"],
    "hecarim": ["lutador_dps", "cura_sustentada", "dano_fisico", "mobilidade"],
    "jayce": ["lutador_dps", "burst_assassino", "dano_por_vida", "dano_fisico"],
    "gnar": ["lutador_dps", "dano_por_vida", "dano_fisico", "tanque_pesado"],
    "kled": ["lutador_dps", "dano_por_vida", "dano_fisico", "mobilidade"],
    "illaoi": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],
    "yorick": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],
    "trundle": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],
    "udyr": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "dano_magico", "tanque_pesado"],
    "viego": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico", "critico", "mobilidade"],
    "briar": ["lutador_dps", "cura_sustentada", "dano_por_vida", "dano_fisico"],

    // ================= TANQUES =================
    "malphite": ["tanque_pesado", "dano_magico", "escudo_massivo"],
    "ornn": ["tanque_pesado", "dano_por_vida", "dano_magico"],
    "leona": ["tanque_pesado"],
    "nautilus": ["tanque_pesado", "escudo_massivo"],
    "alistar": ["tanque_pesado", "cura_sustentada"],
    "braum": ["tanque_pesado"],
    "rammus": ["tanque_pesado", "dano_magico"],
    "sion": ["tanque_pesado", "dano_por_vida", "escudo_massivo"],
    "thresh": ["tanque_pesado", "escudo_massivo"],
    "galio": ["tanque_pesado", "dano_por_vida", "dano_magico", "escudo_massivo"],
    "shen": ["escudo_massivo", "dano_por_vida", "tanque_pesado"],
    "amumu": ["tanque_pesado", "dano_por_vida", "dano_magico"],
    "drmundo": ["cura_sustentada", "dano_por_vida", "tanque_pesado", "dano_fisico"],
    "maokai": ["tanque_pesado", "cura_sustentada", "dano_por_vida", "dano_magico"],
    "nunu": ["tanque_pesado", "cura_sustentada", "dano_magico"],
"nunuewillump": ["tanque_pesado", "cura_sustentada", "dano_magico"],
"blitzcrank": ["tanque_pesado", "escudo_massivo", "dano_magico"],
"poppy": ["tanque_pesado", "dano_por_vida", "escudo_massivo"],
"zac": ["tanque_pesado", "cura_sustentada", "dano_por_vida", "dano_magico"],
"chogath": ["tanque_pesado", "dano_por_vida", "dano_verdadeiro", "dano_magico"],
"tahmkench": ["tanque_pesado", "cura_sustentada", "dano_por_vida", "escudo_massivo"],
"rell": ["tanque_pesado", "escudo_massivo"],
// ================= SUPORTES PEEL / ENCANTADORES =================
"lulu": ["escudo_massivo", "suporte_encantador"],
"janna": ["escudo_massivo", "cura_sustentada", "suporte_encantador"],
"soraka": ["cura_sustentada", "suporte_encantador", "dano_magico"],
"nami": ["cura_sustentada", "suporte_encantador", "dano_magico"],
"yuumi": ["cura_sustentada", "suporte_encantador", "escudo_massivo"],
"karma": ["escudo_massivo", "suporte_encantador", "dano_magico"],
"sona": ["cura_sustentada", "escudo_massivo", "suporte_encantador"],
"milio": ["cura_sustentada", "escudo_massivo", "suporte_encantador"],
"seraphine": ["escudo_massivo", "cura_sustentada", "suporte_encantador", "dano_magico"],
"rakan": ["escudo_massivo", "cura_sustentada", "suporte_encantador", "mobilidade"],
"bard": ["cura_sustentada", "suporte_encantador", "dano_magico"],
"renataglasc": ["escudo_massivo", "suporte_encantador"]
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
var add = function(t) { if (tags.indexOf(t) === -1) tags.push(t); };
var jaTemSubAdc = tags.indexOf("atirador_dps") !== -1 || tags.indexOf("atirador_burst") !== -1 || tags.indexOf("atirador_allin") !== -1 || tags.indexOf("atirador_caster") !== -1 || tags.indexOf("atirador_onhit") !== -1;
if (classe.indexOf("assassino") !== -1) add("burst_assassino");
if (classe.indexOf("tanque") !== -1) add("tanque_pesado");
if (classe.indexOf("atirador") !== -1 && !jaTemSubAdc) { add("atirador_dps"); add("critico"); }
if (classe.indexOf("mago") !== -1) add("dano_magico");
if (classe.indexOf("lutador") !== -1) add("lutador_dps");
if (classe.indexOf("suporte") !== -1 && tags.indexOf("tanque_pesado") === -1) add("suporte_encantador");
if (texto.indexOf("dano verdadeiro") !== -1 || texto.indexOf("dano real") !== -1 || texto.indexOf("true damage") !== -1) add("dano_verdadeiro");
if (texto.indexOf("vida máxima") !== -1 || texto.indexOf("vida atual") !== -1 || texto.indexOf("max health") !== -1) add("dano_por_vida");
if (texto.indexOf("vida perdida") !== -1 || texto.indexOf("executa") !== -1 || texto.indexOf("missing health") !== -1) add("dano_execucao");
// Efeitos de Controle de Grupo pelo nome exato do jogo em português
if (/(arremess|ao ar|empurr|puxa|knockup|knockback)/.test(texto) ||
["malphite", "alistar", "blitzcrank", "nautilus", "vi", "leesin", "yasuo", "yone", "wukong", "ornn", "janna", "nami", "rakan", "zac", "velkoz", "zyra", "braum", "gragas", "xinzhao", "jarvaniv", "tristana", "vayne", "poppy", "syndra"].indexOf(chave) !== -1) {
add("arremesso_ao_ar");
}
if (/(suprim|supress)/.test(texto) || ["warwick", "sett", "malzahar", "urgot"].indexOf(chave) !== -1) {
add("supressao");
}
if (/(atordo|stun)/.test(texto) ||
["leona", "annie", "veigar", "vex", "irelia", "jax", "renekton", "pantheon", "brand", "kennen", "sona", "seraphine", "twistedfate", "amumu", "ekko", "sejuani"].indexOf(chave) !== -1) {
add("atordoar");
}
if (/(dormir|sono|sleep)/.test(texto) || ["zoe", "lillia"].indexOf(chave) !== -1) {
add("dormir");
}
if (/(medo|aterroriz|fear)/.test(texto) || ["fiddlesticks", "hecarim", "vex", "urgot", "warwick"].indexOf(chave) !== -1) {
add("medo");
}
if (/(provoc|taunt)/.test(texto) || ["rammus", "shen", "galio"].indexOf(chave) !== -1) {
add("provocar");
}
if (/(encant|charm)/.test(texto) || ["ahri", "evelynn", "rakan", "seraphine"].indexOf(chave) !== -1) {
add("encantar");
}
if (/(polimorf|polymorph)/.test(texto) || chave === "lulu") {
add("polimorfia");
}
if (/(enraiz|imobiliz|prend|root|snare)/.test(texto) ||
["lux", "morgana", "caitlyn", "jhin", "swain", "varus", "maokai", "senna", "ryze", "karma", "zyra"].indexOf(chave) !== -1) {
add("enraizar");
}
if (/(silenci|silence)/.test(texto) || ["soraka", "garen", "blitzcrank", "kassadin", "malzahar"].indexOf(chave) !== -1) {
add("silencio");
}
if (/(cegueir|cega|blind)/.test(texto) || chave === "teemo") {
add("cegueira");
}
if (tags.indexOf("dano_fisico") === -1 && tags.indexOf("dano_magico") === -1) {
add(classe.indexOf("mago") !== -1 || classe.indexOf("suporte") !== -1 ? "dano_magico" : "dano_fisico");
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
