window.CAMADA_JULGAMENTO = (function() {
  var NOMES_SUB = {
    "sub_critico": "Atirador Crítico",
    "sub_jhin_burst": "Atirador Burst / Crítico de Execução (4 Tiros)",
    "sub_samira_allin": "Atiradora All-In / Combo Crítico (Curto Alcance)",
    "sub_onhit": "Atirador On-Hit (Efeito ao Contato)",
    "sub_adc_caster": "Atirador Caster (Habilidades)",
    "sub_mago_burst": "Mago Explosivo / Assassino AP",
    "sub_mago_dps": "Mago de Batalha / Dano Contínuo",
    "sub_assassino_ad": "Assassino AD (Letalidade)",
    "sub_bruiser": "Lutador Bruiser (Híbrido Dano + Resistência)",
    "sub_peel": "Suporte Peel / Encantador (Cura e Escudo)",
    "sub_tanque": "Tanque Vanguarda / Iniciador"
  };

  function cardPreto(titulo, texto) {
    return { bg: "#090d16", c: "#000000", t: "#f8fafc", h: "💀 " + titulo, b: texto };
  }
  function cardVermelho(titulo, texto) {
    return { bg: "#fef2f2", c: "#dc2626", t: "#7f1d1d", h: "🚨 " + titulo, b: texto };
  }
  function cardAmarelo(titulo, texto) {
    return { bg: "#fffbeb", c: "#d97706", t: "#78350f", h: "⚠️ " + titulo, b: texto };
  }
  function cardVerde(titulo, texto) {
    return { bg: "#ecfdf5", c: "#16a34a", t: "#14532d", h: "✅ " + titulo, b: texto };
  }

  function avaliar(campeaoAtual, build, inimigos, tagsInim, estadoR, aliados) {
    var saida = [];
    if (!campeaoAtual) return saida;

    var qtdInimigos = Array.isArray(inimigos) ? inimigos.length : 0;
    var qtdItens = Array.isArray(build) ? build.length : 0;
    if (qtdInimigos === 0 && qtdItens === 0) return saida;

    var sub = (window.CAMADA_TAGS && window.CAMADA_TAGS.subgenero)
      ? window.CAMADA_TAGS.subgenero(campeaoAtual)
      : "sub_bruiser";
    var nomeSub = NOMES_SUB[sub] || sub;
    var nomeLow = String(campeaoAtual.nome || "").toLowerCase();
    var ehFragil = ["sub_critico", "sub_jhin_burst", "sub_samira_allin", "sub_onhit", "sub_adc_caster", "sub_mago_burst", "sub_assassino_ad", "sub_peel"].indexOf(sub) !== -1;

    var tagsItens = [];
    var itensSemBota = [];
    var ptsDefInteligente = 0;
    var qtdTanquePuro = 0;
    var qtdDanoAP = 0;
    var qtdCritico = 0;
    var qtdOnHit = 0;
    var qtdBruiser = 0;
    var qtdPeel = 0;
    var temItemAS = false;
    var botaEquip = "";
    var botaTipo = "";

    (build || []).forEach(function(it) {
      if (!it) return;
      var tIt = it.tags || [];
      tIt.forEach(function(t) { tagsItens.push(t); });
      var n = (it.nomeEn || it.nome || "").toLowerCase();
      var cats = (it.cats || "").toLowerCase();
      var desc = (it.desc || "").toLowerCase();

      var ehBota = cats.indexOf("botas") !== -1 || /(boots|greaves|treads|steelcaps|advance|crushers|lucidity|shoes|botas|grevas|passos|avanco|esmagadores|sapatos|lucidez)/.test(n);
      if (ehBota) {
        botaEquip = it.nome;
        if (/(steelcaps|armored advance|galvanizadas|avanco)/.test(n)) botaTipo = "armor";
        else if (/(mercury|chainlaced|mercurio|esmagadores)/.test(n)) botaTipo = "mr";
        else botaTipo = "ofensiva";
      } else {
        itensSemBota.push(it);
      }

      var ehDefPura = /(warmog|heartsteel|coracao de aco|thornmail|espinhos|sunfire|egide|randuin|frozen heart|coracao congelado|rookern|despair|radiance|twinguard)/.test(n);
      var ehDefHibrida = /(shieldbow|arco-escudo|guardian|anjo|zhonya|stasis|estase|maw|mandibula|sterak|wit's end|limite da razao|death's dance|danca da morte|edge of night|limiar|crown|coroa da rainha|banshee)/.test(n);

      if (desc.indexOf("velocidade de ataque") !== -1 || /(ruined|phantom|runaan|firecannon|nashor|wit|terminus|berserker|gunmetal|guinsoo|wildarrows)/.test(n)) temItemAS = true;
      if (ehDefPura) { qtdTanquePuro++; tagsItens.push("tanque_puro"); }
      if (ehDefHibrida) { ptsDefInteligente += 2; tagsItens.push("item_def_sinergia", "anti_burst", "anti_execucao"); }
      if (botaTipo === "armor" || botaTipo === "mr") { ptsDefInteligente += 1; }

      if (desc.indexOf("chance de acerto crítico") !== -1 || /(infinity edge|gume|wildarrows|yun tal|collector|coletora|phantom|runaan|firecannon|reaver|colhedor|navori|shieldbow|galeforce)/.test(n)) qtdCritico++;
      if (/(ruined|rei destru|guinsoo|terminus|wit's end|limite da razao|nashor|kraken)/.test(n)) qtdOnHit++;
      if (/(trinity|trindade|cleaver|cutelo|sunderer|ruptor|sundered sky|ceu dividido|sterak|death's dance|danca da morte|shojin|titanic|hullbreaker|hexplate)/.test(n)) qtdBruiser++;
      if (/(harmonic|eco harmonico|ardent|turibulo|flowing|aquafluxo|redemption|redencao|locket|medalhao|mikael|helia|diadem|circlet|dawncore|mandate)/.test(n)) qtdPeel++;

      if (tIt.indexOf("ap") !== -1 || cats.indexOf("mágico") !== -1) qtdDanoAP++;
      if (/(ruined|liandry|sunderer|eclipse|heartsteel|rei destru|tormento)/.test(n)) tagsItens.push("dano_vida_max");
      if (/(mercury|chainlaced|mercurio|immortal treads|imortais|quicksilver)/.test(n)) tagsItens.push("anti_cc");
      if (/(mortal|lembrete|morello|chempunk|serrespada|thornmail|espinhos)/.test(n)) tagsItens.push("corta_cura");
      if (/(serpent|serpente|oceanid|tridente)/.test(n)) tagsItens.push("quebra_escudo");
      if (/(gume|infinity edge)/.test(n)) tagsItens.push("gume");
      if (/(rabadon|capuz da morte)/.test(n)) tagsItens.push("rabadon");
      if (/(liandry|tormento)/.test(n)) tagsItens.push("liandry");
      if (/(randuin|steelcaps|armored advance|galvanizadas|frozen heart|coracao congelado|thornmail|espinhos)/.test(n)) tagsItens.push("anti_critico");
      if (/(warmog|heartsteel|coracao de aco)/.test(n)) tagsItens.push("vida_pura");
    });

    var erroOrdem = false;
    var criticosAntesDoGume = 0;

    itensSemBota.forEach(function(it, idx) {
      var n = (it.nomeEn || it.nome || "").toLowerCase();
      var desc = (it.desc || "").toLowerCase();
      var ehCrit = desc.indexOf("chance de acerto crítico") !== -1 || /(wildarrows|yun tal|collector|coletora|phantom|runaan|firecannon|reaver|colhedor|navori|shieldbow|galeforce|stormrazor|dominik|mortal)/.test(n);

      if (/(infinity edge|gume do infinito)/.test(n)) {
        if (criticosAntesDoGume < 1) {
          erroOrdem = true;
          saida.push(cardVermelho(
            "Ordem Errada: Gume do Infinito Muito Cedo (" + (idx + 1) + "º item)",
            "Não se faz Gume do Infinito sem ter 1 a 2 itens de crítico antes dele. Faça primeiro Flechas Selvagens de Yun Tal, Colhedor de Essência, A Coletora ou Espada do Rei Destruído."
          ));
        }
      } else if (ehCrit) {
        criticosAntesDoGume++;
      }

      if (/(yun tal|wildarrows|flechas selvagens)/.test(n) && idx > 0) {
        erroOrdem = true;
        saida.push(cardVermelho(
          "Ordem Errada: Flechas Selvagens de Yun Tal de " + (idx + 1) + "º Item",
          "Flechas Selvagens de Yun Tal precisa estacar crítico cedo: ou faz de 1º item fechado (logo após a bota), ou não compra para não atrasar seu pico de poder."
        ));
      }
      if (/(essence reaver|colhedor de essencia)/.test(n) && idx > 0) {
        erroOrdem = true;
        saida.push(cardVermelho(
          "Ordem Errada: Colhedor de Essência Tarde (" + (idx + 1) + "º item)",
          "Colhedor de Essência depende da efetividade inicial de rota/habilidades: ou faz de 1º item fechado, ou não compra."
        ));
      }
      if (/(manamune|archangel|arcanjo|winter's approach|aproximacao invernal|rod of ages|bastao das eras)/.test(n) && idx > 0) {
        erroOrdem = true;
        saida.push(cardVermelho(
          "Ordem Errada: Item de Acúmulo (" + it.nome + ") de " + (idx + 1) + "º Item",
          it.nome + " precisa estacar desde o início da partida. Faça ele obrigatoriamente de 1º item fechado ou substitua por impacto imediato."
        ));
      }
      if (/(heartsteel|coracao de aco)/.test(n) && idx > 0) {
        erroOrdem = true;
        saida.push(cardVermelho(
          "Ordem Errada: Coração de Aço de " + (idx + 1) + "º Item",
          "Coração de Aço precisa estacar vida desde o início: ou faz ele de 1º item fechado, ou não compra no final da partida (onde Armadura e Resistência Mágica valem muito mais)."
        ));
      }
      if (/(rabadon|capuz da morte)/.test(n) && idx === 0) {
        erroOrdem = true;
        saida.push(cardVermelho(
          "Ordem Errada: Rabadon de 1º Item",
          "Capuz da Morte de Rabadon multiplica seu Poder de Habilidade total em 30%. Faça ele de 3º item (recomendado) ou no mínimo 2º item após já ter AP base."
        ));
      }
      if (/(mortal reminder|lembrete mortal|dominik|serylda|void staff|cajado do vazio|cryptbloom|florescer)/.test(n) && idx === 0) {
        erroOrdem = true;
        saida.push(cardAmarelo(
          "Ordem Prematura: Penetração Percentual de 1º Item (" + it.nome + ")",
          "No início da partida os inimigos ainda não acumularam Armadura/RM alta. Deixe " + it.nome + " para o 3º ou 4º item e comece pelo seu núcleo de dano base."
        ));
      }
    });

    var temManamune = (build || []).some(function(it) { return /manamune|muramana/i.test((it && (it.nomeEn || it.nome)) || ""); });
    var temColhedor = (build || []).some(function(it) { return /essence reaver|colhedor de essencia/i.test((it && (it.nomeEn || it.nome)) || ""); });
    if (temManamune && temColhedor) {
      erroOrdem = true;
      saida.push(cardVermelho(
        "Desperdício de Ouro: Manamune + Colhedor de Essência",
        "Quem faz Manamune/Muramana já resolveu a mana e não deve fazer Colhedor de Essência. Troque o Colhedor por Força da Trindade ou Manopla dos Glacinatas para ativar Lâmina Arcana."
      ));
    }

    if (itensSemBota.length >= 1) {
      var primeiro = (itensSemBota[0].nomeEn || itensSemBota[0].nome || "").toLowerCase();
      if (sub === "sub_assassino_ad" && !/(duskblade|crepusculo|youmuu|serpent|serpente|eclipse|opportunity|hubris)/.test(primeiro)) {
        saida.push(cardAmarelo(
          "Pico de Poder do Assassino Físico (1º Item)",
"Assassinos AD precisam de Letalidade imediata no 1º item (Crepúsculo de Draktharr, Lâmina Fantasma de Youmuu ou Presa da Serpente contra escudos)."
));
}
if ((sub === "sub_mago_burst" && /(ekko|fizz|akali|evelynn|katarina|diana)/.test(nomeLow)) && !/(infinity orb|orbe do infinito|lich|luden|malignance|trident)/.test(primeiro)) {
saida.push(cardAmarelo(
"Pico de Poder do Assassino Mágico (1º Item)",
"Para " + campeaoAtual.nome + ", comece com Orbe do Infinito (execução crítica) ou Eco de Luden / Malevolência para ter pressão de abate imediata."
));
}
}
var st = estadoR || (window.CAMADA_RUNAS && window.CAMADA_RUNAS.estado ? window.CAMADA_RUNAS.estado() : {});
var key = st.essencial || "";
var menores = [st.slot1, st.slot2, st.slot3, st.secundaria].filter(Boolean);
var temMenor = function(nome) { return menores.indexOf(nome) !== -1; };
var temFlash = st.spell1 === "Flash" || st.spell2 === "Flash";
var temSpellDef = st.spell1 === "Barrier" || st.spell2 === "Barrier" || st.spell1 === "Exhaust" || st.spell2 === "Exhaust";
var temOssoRevestido = temMenor("Bone Plating");
var temAlacrity = temMenor("Legend: Alacrity");
var temCutDown = temMenor("Cut Down");
var temPerseverance = temMenor("Perseverance");
var temTag = function(t) {
if (t === "corta_cura" && (st.spell1 === "Ignite" || st.spell2 === "Ignite")) return true;
if (t === "anti_cc" && (st.spell1 === "Cleanse" || st.spell2 === "Cleanse" || temPerseverance)) return true;
if (t === "anti_tanque" && temCutDown) return true;
return tagsItens.indexOf(t) !== -1;
};
var peso = {
burst_assassino: 0, cura_sustentada: 0, escudo_massivo: 0,
tanque_pesado: 0, dano_fisico: 0, dano_magico: 0,
dano_verdadeiro: 0, critico: 0, dano_por_vida: 0, dano_execucao: 0
};
var qtdAssassinos = 0;
var qtdMeleePesado = 0;
var nomesAD = [], nomesAP = [], nomesEscudo = [], nomesDive = [];
var nomesArremesso = [], nomesSupressao = [], nomesControleTotal = [], nomesSilencio = [], nomesCegueira = [];
(inimigos || []).forEach(function(item) {
if (!item || !item.champ) return;
var cObj = item.champ;
var s = String(item.state || "normal").toLowerCase();
var mult = (s.indexOf("muito") !== -1) ? 2.5 : (s.indexOf("feed") !== -1 ? 1.6 : 1);
var tIn = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar) ? window.CAMADA_TAGS.analisar(cObj) : [];
if (tIn.indexOf("burst_assassino") !== -1 || tIn.indexOf("mobilidade") !== -1) { qtdAssassinos++; nomesDive.push(cObj.nome); }
if (tIn.indexOf("tanque_pesado") !== -1 || tIn.indexOf("lutador_dps") !== -1) qtdMeleePesado++;
if (tIn.indexOf("dano_fisico") !== -1) nomesAD.push(cObj.nome);
if (tIn.indexOf("dano_magico") !== -1) nomesAP.push(cObj.nome);
if (tIn.indexOf("escudo_massivo") !== -1) nomesEscudo.push(cObj.nome);
if (tIn.indexOf("arremesso_ao_ar") !== -1) nomesArremesso.push(cObj.nome);
if (tIn.indexOf("supressao") !== -1) nomesSupressao.push(cObj.nome);
if (["atordoar", "dormir", "medo", "provocar", "encantar", "polimorfia"].some(function(ef) { return tIn.indexOf(ef) !== -1; })) {
nomesControleTotal.push(cObj.nome);
}
if (tIn.indexOf("silencio") !== -1) nomesSilencio.push(cObj.nome);
if (tIn.indexOf("cegueira") !== -1) nomesCegueira.push(cObj.nome);
tIn.forEach(function(t) { if (peso[t] !== undefined) peso[t] += mult; });
});
var aliadoTemPeel = false;
var aliadoExcessoAD = 0;
(aliados || []).forEach(function(al) {
var cAl = al && al.champ ? al.champ : al;
if (!cAl || !cAl.nome) return;
var subAl = (window.CAMADA_TAGS && window.CAMADA_TAGS.subgenero) ? window.CAMADA_TAGS.subgenero(cAl) : "";
if (subAl === "sub_peel" || subAl === "sub_tanque") aliadoTemPeel = true;
var tAl = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar) ? window.CAMADA_TAGS.analisar(cAl) : [];
if (tAl.indexOf("dano_fisico") !== -1) aliadoExcessoAD++;
});
if (botaEquip && qtdInimigos >= 3) {
if (botaTipo === "mr" && peso.dano_fisico >= peso.dano_magico * 1.8) {
saida.push(cardVermelho("Bota Inadequada (" + botaEquip + ")", "O time inimigo é majoritariamente Físico (" + nomesAD.join(", ") + "). Troque para Botas Galvanizadas de Aço (Avanço Blindado)."));
} else if (botaTipo === "armor" && peso.dano_magico >= peso.dano_fisico * 1.8) {
saida.push(cardVermelho("Bota Inadequada (" + botaEquip + ")", "O time inimigo é majoritariamente Mágico (" + nomesAP.join(", ") + "). Troque para Passos de Mercúrio (Esmagadores Acorrentados)."));
}
}
if (qtdInimigos >= 2 && itensSemBota.length < 3) {
var plano = [];
if (sub === "sub_critico") plano.push("Ordem ideal: Bota → 1º Yun Tal ou Colhedor → 2º Gume do Infinito → 3º Lembrete Mortal / Arco-Escudo");
else if (sub === "sub_jhin_burst") plano.push("Ordem ideal Jhin: Bota → 1º A Coletora ou Colhedor de Essência → 2º Gume do Infinito → 3º Canhão Fumegante / Lembrete Mortal");
else if (sub === "sub_samira_allin") plano.push("Ordem ideal Samira: Bota (Galvanizadas ou Mercúrio) → 1º A Coletora → 2º Arco-Escudo Imortal → 3º Gume do Infinito → 4º Sedenta por Sangue");
else if (sub === "sub_onhit") plano.push("Ordem ideal: Bota → 1º Espada do Rei Destruído → 2º Lâmina da Fúria de Guinsoo → 3º Terminus / Limite da Razão");
else if (sub === "sub_adc_caster") plano.push("Ordem ideal: Bota → 1º Manamune (ou Colhedor) → 2º Força da Trindade / Manopla → 3º Rancor de Serylda");
else if (sub === "sub_mago_burst") plano.push("Ordem ideal: Bota → 1º Eco de Luden / Malevolência (ou Orbe do Infinito) → 2º Orbe / Foco do Horizonte → 3º Capuz da Morte de Rabadon");
else if (sub === "sub_mago_dps") plano.push("Ordem ideal: Bota → 1º Tormento de Liandry / Tocha de Fogo Negro → 2º Criafendas → 3º Rabadon / Cetro de Rylai");
else if (sub === "sub_assassino_ad") plano.push("Ordem ideal: Bota → 1º Crepúsculo de Draktharr / Youmuu → 2º Presa da Serpente / Limiar da Noite → 3º Rancor de Serylda");
else if (sub === "sub_bruiser") plano.push("Ordem ideal: Bota → 1º Força da Trindade / Cutelo Negro / Céu Dividido → 2º Dança da Morte → 3º Sinal de Sterak");
else if (sub === "sub_peel") plano.push("Ordem ideal: Bota → 1º Eco Harmônico → 2º Turíbulo Ardente / Cajado Aquafluxo → 3º Redenção");
else if (sub === "sub_tanque") plano.push("Ordem ideal: Bota → 1º Coração de Aço / Égide de Fogo Solar → 2º Duplaguarda de Amaranto → 3º Randuin / Rookern");
if (nomesEscudo.length > 0 && !temTag("quebra_escudo") && sub !== "sub_peel" && sub !== "sub_tanque") {
var ehAPSub = sub === "sub_mago_burst" || sub === "sub_mago_dps";
plano.push("Encaixe Quebra-Escudo contra " + nomesEscudo.join(", ") + " (" + (ehAPSub ? "Tridente da Oceânide" : "Presa da Serpente") + ")");
}
saida.push(cardAmarelo("Sequência de Build — " + campeaoAtual.nome + " (" + nomeSub + ")", plano.join(" • ") + "."));
}
var penalidadeRuna = 0;
if (sub === "sub_jhin_burst") {
if (["Fleet Footwork", "First Strike", "Dark Harvest", "Electrocute"].indexOf(key) === -1) {
penalidadeRuna += 2;
saida.push(cardVermelho("Runa Incompatível com Jhin (" + key + ")", "Jhin tem cadência fixa de 4 tiros e não escala como DPS contínuo. Use Agilidade nos Pés (Fleet Footwork) ou Primeiro Ataque (First Strike)."));
}
} else if (sub === "sub_samira_allin") {
if (key !== "Conqueror") {
penalidadeRuna += 2;
saida.push(cardVermelho("Runa Subótima para Samira (" + key + ")", "Samira acumula estilo no corpo a corpo: Conquistador (Conqueror) é obrigatório para sustentar o dano e a cura da ultimate."));
}
} else if (sub === "sub_critico" || sub === "sub_onhit" || sub === "sub_adc_caster") {
var ehCaster = sub === "sub_adc_caster";
var runaBoaAdc = ["Lethal Tempo", "Empowerment", "Fleet Footwork", "Conqueror", "First Strike"].indexOf(key) !== -1;
if (!runaBoaAdc) {
penalidadeRuna += 2;
saida.push(cardVermelho("Runa Incompatível com Atirador (" + key + ")", campeaoAtual.nome + " perde seu pico de poder com " + key + ". Use Ritmo Fatal, Fortalecimento ou Agilidade nos Pés."));
} else if (!ehCaster && key !== "Lethal Tempo" && !temAlacrity && !temItemAS && itensSemBota.length >= 2) {
penalidadeRuna += 1.5;
saida.push(cardVermelho("Atirador Sem Velocidade de Ataque", "Sem Ritmo Fatal, Lenda: Espontaneidade ou itens de Velocidade de Ataque você não consegue caitar nem aplicar DPS."));
}
} else if ((sub === "sub_bruiser" || sub === "sub_assassino_ad") && qtdMeleePesado >= 3 && (key === "Electrocute" || key === "Dark Harvest")) {
penalidadeRuna += 1.5;
saida.push(cardAmarelo("Eletrocutar Perde Força Contra Tanques/Lutadores", "Troque para Conquistador + Até a Morte para vencer combates prolongados."));
}
if (peso.tanque_pesado >= 2 && !temCutDown && ehFragil && sub !== "sub_peel") {
saida.push(cardAmarelo("Runa Anti-Tanque Recomendada (Dilacerar)", "Equipe Dilacerar (Cut Down) para aumentar seu dano contra alvos com mais vida máxima."));
}
var erroSubgenero = false;
if (itensSemBota.length >= 3) {
if (sub === "sub_jhin_burst") {
if (qtdOnHit >= 1) {
erroSubgenero = true;
saida.push(cardVermelho("Item On-Hit Incompatível com Jhin", "Jhin não aproveita Espada do Rei Destruído, Guinsoo ou Terminus por ter cadência fixa. Troque por A Coletora, Gume do Infinito e Canhão Fumegante."));
} else if (qtdCritico < 2 || !temTag("gume")) {
erroSubgenero = true;
saida.push(cardVermelho("Núcleo Crítico Incompleto para Jhin", "Garanta Gume do Infinito + A Coletora / Canhão Fumegante para maximizar o 4º tiro."));
}
} else if (sub === "sub_samira_allin") {
if (qtdOnHit >= 1) {
erroSubgenero = true;
saida.push(cardVermelho("Item On-Hit Incompatível com Samira", "Samira depende de AD e Crítico nas habilidades/ultimate, não de On-Hit (Rei Destruído/Guinsoo). Priorize A Coletora, Arco-Escudo Imortal e Gume."));
} else if (qtdCritico < 2 || !temTag("gume")) {
erroSubgenero = true;
saida.push(cardVermelho("Núcleo Crítico Incompleto para Samira", "Inclua A Coletora, Arco-Escudo Imortal e Gume do Infinito para explodir na ultimate."));
}
} else if (sub === "sub_adc_caster") {
var temLaminaArcana = (build || []).some(function(it) {
var n = (it && (it.nomeEn || it.nome) || "").toLowerCase();
return /(trinity|trindade|iceborn|manopla|essence reaver|colhedor|lich|sheen|fulgor)/.test(n);
});
if (!temLaminaArcana) {
erroSubgenero = true;
saida.push(cardVermelho("Falta Item de Lâmina Arcana (" + nomeSub + ")", campeaoAtual.nome + " depende de intercalar habilidades e ataques: inclua Força da Trindade, Manopla dos Glacinatas ou Colhedor de Essência."));
}
if ((nomeLow === "ezreal" || nomeLow === "smolder") && !temManamune) {
saida.push(cardAmarelo("Falta Manamune / Muramana para " + campeaoAtual.nome, campeaoAtual.nome + " spamma habilidades continuamente para estacar e escala com mana máxima. Comece com Manamune de 1º item."));
}
} else if (sub === "sub_critico" && (qtdCritico < 2 || !temTag("gume"))) {
erroSubgenero = true;
saida.push(cardVermelho("Sinergia Crítica Incompleta (" + nomeSub + ")", campeaoAtual.nome + " depende de multiplicador crítico. Garanta Gume do Infinito e pelo menos 2 itens de crítico."));
} else if (sub === "sub_onhit" && qtdOnHit < 2) {
erroSubgenero = true;
saida.push(cardVermelho("Falta Efeito ao Contato (" + nomeSub + ")", campeaoAtual.nome + " escala melhor com Espada do Rei Destruído, Guinsoo e Terminus."));
} else if (sub === "sub_mago_burst" && (!temTag("rabadon") || qtdDanoAP < 2)) {
erroSubgenero = true;
saida.push(cardVermelho("Falta Explosão Mágica (" + nomeSub + ")", "Para explodir alvos com " + campeaoAtual.nome + ", inclua Orbe do Infinito e Capuz da Morte de Rabadon."));
} else if (sub === "sub_mago_dps" && !temTag("liandry")) {
erroSubgenero = true;
saida.push(cardAmarelo("Falta Queimadura Contínua (" + nomeSub + ")", campeaoAtual.nome + " extrai muito mais valor de Tormento de Liandry e Criafendas nas lutas prolongadas."));
} else if (sub === "sub_bruiser" && (qtdBruiser < 2 || (qtdTanquePuro === 0 && ptsDefInteligente < 2))) {
erroSubgenero = true;
saida.push(cardVermelho("Build Desequilibrada para Bruiser", campeaoAtual.nome + " precisa combinar Dano + Vida/Resistência (Força da Trindade, Cutelo Negro, Dança da Morte, Sterak)."));
} else if (sub === "sub_peel" && qtdPeel < 2) {
erroSubgenero = true;
saida.push(cardVermelho("Falta Utilidade de Peel", campeaoAtual.nome + " é suporte encantador: priorize Eco Harmônico, Turíbulo Ardente, Cajado Aquafluxo e Redenção."));
} else if (sub === "sub_tanque" && qtdTanquePuro < 2) {
erroSubgenero = true;
saida.push(cardVermelho("Linha de Frente Frágil", campeaoAtual.nome + " precisa de itens puros de tanque (Coração de Aço, Égide, Amaranto, Randuin, Rookern)."));
}
}
var bonusAliadoPeel = aliadoTemPeel ? 1 : 0;
var ptsSobrevivencia = (temFlash ? 2 : 0) + (temSpellDef ? 1.5 : 0) + (temOssoRevestido ? 1 : 0) + ptsDefInteligente + bonusAliadoPeel - penalidadeRuna;
var pressaoAlta = peso.burst_assassino >= 2.5 || qtdAssassinos >= 2 || peso.dano_execucao >= 2.5;
if (ehFragil && pressaoAlta) {
if (!temFlash || ptsSobrevivencia < 3.5) {
saida.push(cardPreto(
"PERIGO LETAL (💀) — Sobrevivência Crítica para " + campeaoAtual.nome,
"Contra " + nomesDive.slice(0, 3).join(", ") + ", " + campeaoAtual.nome + " (" + nomeSub + ") morre instantaneamente. " +
(!temFlash ? "Você está SEM FLASH. " : "") +
"Equipe Flash + Barreira/Exaustão, Osso Revestido e defesa com sinergia (Arco-Escudo Imortal, Anjo Guardião ou Zhonya)."
));
} else if (itensSemBota.length >= 3 && (erroOrdem || erroSubgenero || ptsDefInteligente < 2)) {
saida.push(cardVermelho(
"RISCO CRÍTICO — Ordem, Sinergia ou Defesa Incompleta",
"Apenas runa/feitiço não seguram o mergulho de " + nomesDive.slice(0, 3).join(", ") + ". Respeite a ordem de pico de dano e inclua Arco-Escudo Imortal, Anjo Guardião ou Zhonya."
));
} else if (itensSemBota.length >= 3) {
saida.push(cardAmarelo(
"TETO MÁXIMO ATINGIDO (Amarelo) — Limite Seguro de " + campeaoAtual.nome,
"Build adaptada ao estilo " + nomeSub + " com proteção inteligente (Flash + Defesa + Osso Revestido). Como seu campeão é frágil contra alto mergulho/burst, o Amarelo é o teto realista: jogue atrás da linha de frente."
));
}
} else if (itensSemBota.length >= 3 && !erroOrdem && !erroSubgenero && penalidadeRuna === 0) {
saida.push(cardVerde(
"LUTA CONFORTÁVEL — Build e Ordem Otimizadas para " + nomeSub,
campeaoAtual.nome + " está com os picos de poder na ordem certa e escolhas coerentes contra essa composição."
));
}
if ((peso.tanque_pesado >= 2 || aliadoExcessoAD >= 3) && sub !== "sub_peel" && sub !== "sub_tanque") {
if (temTag("penetracao_armadura") || temTag("penetracao_magica") || temTag("dano_vida_max") || temTag("anti_tanque")) {
saida.push(cardVerde("Penetração / Anti-Tanque Pronta", "Sua build já atravessa armadura/resistência mágica para manter o dano alto."));
} else {
saida.push(cardVermelho(
aliadoExcessoAD >= 3 ? "Time Muito Físico (AD) — Exige Penetração" : "Falta Penetração contra Tanques",
"Inclua Lembrete Mortal, Cutelo Negro, Espada do Rei Destruído, Cajado do Vazio ou Liandry (a partir do 3º item)."
));
}
}
if (peso.escudo_massivo >= 1.5 && sub !== "sub_peel" && sub !== "sub_tanque") {
if (temTag("quebra_escudo")) saida.push(cardVerde("Quebra-Escudo Equipado", "Presa da Serpente ou Tridente da Oceânide vai cortar os escudos de " + nomesEscudo.join(", ") + "."));
else saida.push(cardAmarelo("Falta Quebra-Escudo (" + nomesEscudo.join(", ") + ")", "Considere Presa da Serpente (AD) ou Tridente da Oceânide (AP)."));
}
if (peso.cura_sustentada >= 1.5) {
if (temTag("corta_cura")) saida.push(cardVerde("Corta-Cura Garantido", "Feridas Dolorosas ou Incendiar ativos."));
else saida.push(cardVermelho("Falta Corta-Cura (Feridas Dolorosas)", "Inclua Lembrete Mortal, Morellonomicon, Serrespada ou Armadura de Espinhos."));
}
if (nomesArremesso.length >= 2) {
saida.push(cardVermelho(
"Alerta de Arremesso ao Ar (" + nomesArremesso.slice(0, 3).join(", ") + ")",
"Arremesso ao ar NÃO é reduzido por Tenacidade (Passos de Mercúrio) nem removido por Purificar ou Bandana de Mercúrio. Use Estase (Zhonya) ou Escudo de Feitiço (Limiar da Noite / Véu da Banshee)."
));
}
if (nomesSupressao.length >= 1) {
saida.push(cardVermelho(
"Alerta de Supressão (" + nomesSupressao.join(", ") + ")",
"Supressão ignora Tenacidade e não sai com Purificar: apenas o encantamento Bandana de Mercúrio (ou Estase preventiva) quebra o efeito."
));
}
if (nomesControleTotal.length >= 2) {
if (temTag("anti_cc") || temTag("tenacidade")) {
saida.push(cardVerde("Proteção Ativa contra Atordoar / Sono / Medo (" + nomesControleTotal.slice(0, 3).join(", ") + ")", "Tenacidade, Passos de Mercúrio ou Purificar reduzem e limpam esses efeitos."));
} else {
saida.push(cardAmarelo("Controle Total Inimigo (" + nomesControleTotal.slice(0, 3).join(", ") + ")", "Atordoar, dormir, medo, provocar, encantar ou polimorfia exigem Passos de Mercúrio (Tenacidade), Purificar ou runa Perseverança."));
}
}
if (nomesSilencio.length >= 1 && ["sub_mago_burst", "sub_mago_dps", "sub_assassino_ad", "sub_adc_caster", "sub_samira_allin"].indexOf(sub) !== -1) {
saida.push(cardAmarelo("Alerta de Silêncio (" + nomesSilencio.join(", ") + ")", "Silêncio impede você de conjurar habilidades e combos: mantenha distância ou use Bandana de Mercúrio / Véu da Banshee."));
}
if (nomesCegueira.length >= 1 && ["sub_critico", "sub_onhit", "sub_jhin_burst"].indexOf(sub) !== -1) {
saida.push(cardAmarelo("Alerta de Cegueira (" + nomesCegueira.join(", ") + ")", "Cegueira anula seus ataques básicos durante o efeito: segure seu 4º tiro ou janela de ataques até o efeito acabar, ou use Bandana de Mercúrio."));
}
return saida;
}
return { avaliar: avaliar };
})();
