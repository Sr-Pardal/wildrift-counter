window.CAMADA_JULGAMENTO = (function() {
  var TAGS_RUNAS_SPELLS = {
    "Empowerment": ["dano_sustentado", "atirador_dps", "lutador_dps"],
    "Lethal Tempo": ["velocidade_ataque", "atirador_dps", "critico"],
    "Conqueror": ["lutador_dps", "dano_sustentado", "cura_sustentada"],
    "Fleet Footwork": ["mobilidade", "sustento_rota", "atirador_dps"],
    "Electrocute": ["burst_assassino", "dano_explosivo"],
    "Dark Harvest": ["burst_assassino", "escala_tardia"],
    "Grasp of the Undying": ["tanque_pesado", "lutador_dps", "vida_extra"],
    "Guardian": ["suporte_encantador", "escudo_massivo", "anti_burst"],
    "Summon Aery": ["suporte_encantador", "poke", "escudo_massivo"],
    "Arcane Comet": ["poke", "dano_magico"],
    "Phase Rush": ["mobilidade", "anti_cc"],
    "First Strike": ["ouro_extra", "burst_assassino"],
    "Glacial Augment": ["cc_pesado", "suporte_encantador"],
    "Bone Plating": ["anti_burst"],
    "Perseverance": ["anti_cc", "tenacidade"],
    "Nullifying Orb": ["anti_burst", "escudo"],
    "Second Wind": ["sustento_rota"],
    "Overgrowth": ["vida_extra", "tanque_pesado"],
    "Cut Down": ["anti_tanque"],
    "Last Stand": ["lutador_dps"],
    "Coup de Grace": ["burst_assassino"],
    "Flash": ["mobilidade", "flash"],
    "Barrier": ["anti_burst", "escudo", "anti_execucao"],
    "Exhaust": ["anti_burst", "anti_execucao"],
    "Cleanse": ["anti_cc"],
    "Ignite": ["corta_cura", "dano_explosivo"],
    "Heal": ["sustento_rota", "mobilidade"],
    "Ghost": ["mobilidade", "lutador_dps"],
    "Smite": ["selva"],
    "Teleport": ["pressao_mapa"]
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

  function avaliar(campeaoAtual, build, inimigos, tagsInim, estadoR) {
    var saida = [];
    if (!campeaoAtual) return saida;

    var qtdInimigos = Array.isArray(inimigos) ? inimigos.length : 0;
    var qtdItens = Array.isArray(build) ? build.length : 0;
    if (qtdInimigos === 0 && qtdItens === 0) return saida;

    var classe = String(campeaoAtual.classe || "Lutador");
    var classeLow = classe.toLowerCase();
    var tagsAliado = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
      ? window.CAMADA_TAGS.analisar(campeaoAtual)
      : [];

    var ehAtirador = classeLow.indexOf("atirador") !== -1 || tagsAliado.indexOf("atirador_dps") !== -1;
    var ehMago = classeLow.indexOf("mago") !== -1;
    var ehAssassino = classeLow.indexOf("assassino") !== -1;
    var ehLutador = classeLow.indexOf("lutador") !== -1;
    var ehTanque = classeLow.indexOf("tanque") !== -1;
    var ehSuporte = classeLow.indexOf("suporte") !== -1;
    var ehFragil = ehAtirador || ehMago || ehAssassino || tagsAliado.indexOf("fragil_sem_escape") !== -1;
    var ehCritico = tagsAliado.indexOf("critico") !== -1;

    // 1. Analise de Sinergia de Dano vs Desperdicio de Ouro na Build
    var tagsItens = [];
    var itensComSinergia = 0;
    var itensErrados = 0;
    var ptsDefInteligente = 0;
    var itensTanquePuro = 0;

    (build || []).forEach(function(it) {
      if (!it) return;
      var tIt = it.tags || [];
      tIt.forEach(function(t) { tagsItens.push(t); });
      var n = (it.nomeEn || it.nome || "").toLowerCase();
      var cats = (it.cats || "").toLowerCase();

      var temAD = tIt.indexOf("ad") !== -1 || cats.indexOf("atirador") !== -1 || cats.indexOf("lutador") !== -1 || cats.indexOf("assassino") !== -1;
      var temAP = tIt.indexOf("ap") !== -1 || cats.indexOf("mágico") !== -1;
      var ehDefPura = /(warmog|heartsteel|coracao de aco|thornmail|espinhos|sunfire|egide|randuin|frozen heart|coracao congelado)/.test(n);
      var ehDefHibrida = /(shieldbow|arco-escudo|guardian|anjo|zhonya|stasis|estase|maw|mandibula|sterak|wit's end|limite da razao|death's dance|danca da morte|edge of night|limiar|crown|coroa da rainha|banshee)/.test(n);

      if (ehDefPura) {
        itensTanquePuro++;
        tagsItens.push("tanque_puro");
      }
      if (ehDefHibrida) {
        ptsDefInteligente += 2;
        tagsItens.push("item_def_sinergia", "anti_burst", "anti_execucao");
      }
      if (/(steelcaps|galvanizadas|mercury|mercurio|immortal treads|imortais)/.test(n)) {
        ptsDefInteligente += 1;
        tagsItens.push("bota_defensiva");
      }

      // Verifica se o item tem sinergia real com a classe do usuario
      if (ehAtirador) {
        if (temAD || ehDefHibrida || cats.indexOf("botas") !== -1) itensComSinergia++;
        else itensErrados++;
      } else if (ehMago) {
        if (temAP || ehDefHibrida || cats.indexOf("botas") !== -1) itensComSinergia++;
        else itensErrados++;
      } else if (ehAssassino) {
        if (temAD || temAP || ehDefHibrida || cats.indexOf("botas") !== -1) itensComSinergia++;
        else itensErrados++;
      } else if (ehLutador) {
        if (temAD || ehDefHibrida || ehDefPura || cats.indexOf("botas") !== -1) itensComSinergia++;
        else itensErrados++;
      } else if (ehTanque || ehSuporte) {
        itensComSinergia++;
      }

      if (/(ruined|liandry|sunderer|eclipse|heartsteel|rei destru|tormento)/.test(n)) tagsItens.push("dano_vida_max");
      if (/(mercury|mercurio|immortal treads|imortais|quicksilver)/.test(n)) tagsItens.push("anti_cc");
      if (/(mortal|lembrete|morello|chempunk|serrespada|thornmail|espinhos)/.test(n)) tagsItens.push("corta_cura");
      if (/(serpent|serpente|oceanid|tridente)/.test(n)) tagsItens.push("quebra_escudo");
      if (/(gume|infinity edge)/.test(n)) tagsItens.push("gume");
      if (/(rabadon|capuz da morte)/.test(n)) tagsItens.push("rabadon");
      if (/(randuin|steelcaps|galvanizadas|frozen heart|coracao congelado|thornmail|espinhos)/.test(n)) tagsItens.push("anti_critico");
      if (/(warmog|heartsteel|coracao de aco)/.test(n)) tagsItens.push("vida_pura");
    });

    // 2. Runas e Feiticos
    var st = estadoR || (window.CAMADA_RUNAS && window.CAMADA_RUNAS.estado ? window.CAMADA_RUNAS.estado() : {});
    var escolhasRS = [st.essencial, st.slot1, st.slot2, st.slot3, st.secundaria, st.spell1, st.spell2];
    var tagsRunasSpells = [];
    escolhasRS.forEach(function(nome) {
      (TAGS_RUNAS_SPELLS[nome] || []).forEach(function(t) {
        if (tagsRunasSpells.indexOf(t) === -1) tagsRunasSpells.push(t);
      });
    });

    var temFlash = st.spell1 === "Flash" || st.spell2 === "Flash";
    var temSpellDef = st.spell1 === "Barrier" || st.spell2 === "Barrier" || st.spell1 === "Exhaust" || st.spell2 === "Exhaust";
    var temOssoRevestido = st.slot1 === "Bone Plating" || st.slot2 === "Bone Plating" || st.secundaria === "Bone Plating";

    var todasTagsBuild = tagsItens.concat(tagsRunasSpells);
    var temTag = function(t) { return todasTagsBuild.indexOf(t) !== -1; };

    // 3. Peso das ameacas inimigas
    var peso = {
      burst_assassino: 0, cura_sustentada: 0, escudo_massivo: 0,
      tanque_pesado: 0, cc_pesado: 0, dano_fisico: 0, dano_magico: 0,
      dano_verdadeiro: 0, critico: 0, dano_por_vida: 0, dano_execucao: 0
    };
    var qtdAssassinos = 0;

    (inimigos || []).forEach(function(item) {
      if (!item || !item.champ) return;
      var s = String(item.state || "normal").toLowerCase();
      var mult = (s.indexOf("muito") !== -1) ? 2.5 : (s.indexOf("feed") !== -1 ? 1.6 : 1);
      var tIn = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
        ? window.CAMADA_TAGS.analisar(item.champ)
        : [];
      if (tIn.indexOf("burst_assassino") !== -1) qtdAssassinos++;
      tIn.forEach(function(t) {
        if (peso[t] !== undefined) peso[t] += mult;
      });
    });

    // 4. DIAGNOSTICO PRINCIPAL: CONFORTO DE LUTA & TETO DA CLASSE
    var semSpikeDano = (ehAtirador && qtdItens >= 3 && !temTag("gume") && ehCritico) ||
                       (ehMago && qtdItens >= 3 && !temTag("rabadon")) ||
                       (ehFragil && itensErrados >= 1) ||
                       (ehFragil && itensTanquePuro >= 2);

    var ptsSobrevivencia = (temFlash ? 2 : 0) + (temSpellDef ? 1.5 : 0) + (temOssoRevestido ? 1 : 0) + ptsDefInteligente;
    var pressaoAlta = peso.burst_assassino >= 2.5 || qtdAssassinos >= 2 || peso.dano_execucao >= 2.5;

    if (ehFragil && pressaoAlta) {
      if (!temFlash || ptsSobrevivencia < 3.5) {
        saida.push(cardPreto(
          "PERIGO LETAL (💀) — Luta Inviável para " + campeaoAtual.nome + " (" + classe + ")",
          "Contra " + qtdAssassinos + " fontes de explosão, " + campeaoAtual.nome + " morre antes de causar dano. " +
          (!temFlash ? "Você está SEM FLASH. " : "") +
          "Para sair do nível 💀 Preto, equipe Flash + Barreira/Exaustão, runa Osso Revestido e pelo menos 1 item defensivo com sinergia (Arco-Escudo Imortal, Anjo Guardião ou Estase)."
        ));
      } else if (semSpikeDano) {
        saida.push(cardVermelho(
          "PERIGO ALTO — Sem Dano / Sem Sinergia para Punir os Inimigos",
          "Você colocou defesa, mas comprou itens sem sinergia para " + campeaoAtual.nome + " (" +
          (ehAtirador ? "faltou núcleo Crítico/Gume ou colocou tanque puro" : "faltou escala de Poder de Habilidade/Rabadon") +
          "). Sem ameaça de dano, os inimigos mergulham em você sem risco. Troque por itens ofensivos da sua classe + 1 defesa híbrida."
        ));
      } else if (ptsDefInteligente < 2) {
        saida.push(cardVermelho(
          "RISCO CRÍTICO — Apenas Runa e Feitiço Não Seguram a Luta",
"Osso Revestido e Barreira ajudam na rota, mas nas lutas em equipe contra múltiplos assassinos você precisa de Arco-Escudo Imortal, Anjo Guardião ou Estase para atingir o teto seguro da sua classe."
));
} else {
saida.push(cardAmarelo(
"TETO MÁXIMO ATINGIDO (Amarelo) — Limite Seguro de " + campeaoAtual.nome,
"Você fez a combinação ideal de dano com sinergia + proteção inteligente (Flash + Barreira/Exaustão + Osso Revestido + Defesa Híbrida). Por ser " + classe + " contra alto burst, o Amarelo é o teto máximo realista: a luta fica jogável se você esperar as ultimates inimigas antes de entrar."
));
}
} else if (semSpikeDano && qtdItens >= 2) {
saida.push(cardVermelho(
"PERIGO POR FALTA DE SINERGIA — Build Enfraquece " + campeaoAtual.nome,
"Suas compras atuais reduzem o impacto de " + campeaoAtual.nome + " (" + classe + "). " +
(ehAtirador ? "Garanta Gume do Infinito e itens de Crítico/Velocidade de Ataque para derreter a linha de frente." : "") +
(ehMago ? "Priorize Poder de Habilidade, Penetração Mágica e Capuz da Morte de Rabadon para ter pressão real." : "")
));
} else if (qtdItens >= 3) {
saida.push(cardVerde(
"LUTA CONFORTÁVEL — Sinergia e Sobrevivência Equilibradas",
campeaoAtual.nome + " (" + classe + ") está com o pico de dano ativo e escolhas coerentes para controlar o ritmo das lutas contra essa composição."
));
}
// 5. Contra-medidas Especificas da Composicao Inimiga
if (peso.cura_sustentada >= 1.5) {
if (temTag("corta_cura")) {
saida.push(cardVerde("Corta-Cura Garantido", "Feridas Dolorosas ou Incendiar ativos para neutralizar a regeneração inimiga."));
} else {
saida.push(cardVermelho("Falta Corta-Cura (Feridas Dolorosas)", "Há campeões de cura alta no time inimigo. Inclua Lembrete Mortal, Morellonomicon, Serrespada ou Armadura de Espinhos."));
}
}
if (peso.escudo_massivo >= 1.5) {
if (temTag("quebra_escudo")) {
saida.push(cardVerde("Quebra-Escudo Equipado", "Presa da Serpente ou Tridente da Oceânide vai cortar os escudos inimigos pela metade."));
} else {
saida.push(cardAmarelo("Falta Quebra-Escudo", "O time inimigo gera muitos escudos. Considere Presa da Serpente (AD) ou Tridente da Oceânide (AP)."));
}
}
if (peso.tanque_pesado >= 2) {
if (temTag("penetracao_armadura") || temTag("penetracao_magica") || temTag("dano_vida_max") || temTag("anti_tanque")) {
saida.push(cardVerde("Build Anti-Tanque Pronta", "Penetração percentual ou dano por vida máxima ativos para derrubar tanques."));
} else {
saida.push(cardVermelho("Falta Penetração contra Tanques", "Há linha de frente pesada. Inclua Lembrete Mortal, Cutelo Negro, Espada do Rei Destruído, Cajado do Vazio ou Liandry."));
}
}
if (peso.cc_pesado >= 2) {
if (temTag("anti_cc") || temTag("tenacidade")) {
saida.push(cardVerde("Resposta Anti-CC Ativa", "Tenacidade, Purificar ou Mercúrio prontos contra o controle de grupo inimigo."));
} else {
saida.push(cardAmarelo("Alto Controle de Grupo Inimigo", "Troque a bota para Passos de Mercúrio / Passos Imortais, use Purificar ou equipe Perseverança."));
}
}
if (peso.critico >= 2 && !ehFragil) {
if (temTag("anti_critico")) {
saida.push(cardVerde("Proteção Anti-Crítico Ativa", "Presságio de Randuin, Botas Galvanizadas de Aço ou Coração Congelado reduzem o dano crítico recebido."));
} else {
saida.push(cardAmarelo("Alto Dano Crítico Inimigo", "Considere Presságio de Randuin, Botas Galvanizadas de Aço ou Coração Congelado."));
}
}
if (peso.dano_verdadeiro >= 1.5) {
if (ptsDefInteligente >= 2) {
saida.push(cardAmarelo("Mitigação Parcial contra Dano Real", "Escudos e Estase ajudam a sobreviver ao dano verdadeiro, mas armadura pura não bloqueia esse tipo de dano."));
} else {
saida.push(cardVermelho("Ameaça de Dano Real (Verdadeiro)", "Armadura pura não bloqueia Dano Real. Priorize Escudos (Arco-Escudo Imortal, Sterak) ou Estase (Zhonya)."));
}
}
if (peso.dano_por_vida >= 1.5) {
if (temTag("vida_pura") && !temTag("escudo") && !temTag("item_def_sinergia")) {
saida.push(cardVermelho("Armadilha de Vida Pura contra Dano %HP", "Somente Vida (Warmog/Coração de Aço) aumenta o dano %HP recebido. Adicione Escudos (Sterak, Arco-Escudo, Medalhão) ou Resistências."));
} else if (temTag("escudo") || temTag("item_def_sinergia")) {
saida.push(cardVerde("Escudo Contra Dano %HP Ativo", "Escudos protegem sua barra sem aumentar o dano percentual sofrido."));
} else {
saida.push(cardAmarelo("Ameaça de Dano Baseado na Vida", "Evite empilhar apenas Vida Máxima. Priorize Escudos (Sinal de Sterak, Arco-Escudo Imortal) e Resistências."));
}
}
return saida;
}
return { avaliar: avaliar };
})();
