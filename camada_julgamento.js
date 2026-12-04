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
    "Flash": ["mobilidade"],
    "Barrier": ["anti_burst", "escudo", "anti_execucao"],
    "Exhaust": ["anti_burst", "anti_execucao"],
    "Cleanse": ["anti_cc"],
    "Ignite": ["corta_cura", "dano_explosivo"],
    "Heal": ["sustento_rota", "mobilidade"],
    "Ghost": ["mobilidade", "lutador_dps"],
    "Smite": ["selva"],
    "Teleport": ["pressao_mapa"]
  };

  function cardVerde(titulo, texto) {
    return { bg: "#ecfdf5", c: "#16a34a", t: "#14532d", h: "✅ " + titulo, b: texto };
  }

  function cardAmarelo(titulo, texto) {
    return { bg: "#fffbeb", c: "#d97706", t: "#78350f", h: "⚠️ " + titulo, b: texto };
  }

  function cardVermelho(titulo, texto) {
    return { bg: "#fef2f2", c: "#dc2626", t: "#7f1d1d", h: "🚨 " + titulo, b: texto };
  }

  function avaliar(campeaoAtual, build, inimigos, tagsInim, estadoR) {
    var saida = [];
    if (!campeaoAtual) return saida;

    var qtdInimigos = Array.isArray(inimigos) ? inimigos.length : 0;
    var qtdItens = Array.isArray(build) ? build.length : 0;
    if (qtdInimigos === 0 && qtdItens === 0) return saida;

    var tagsAliado = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
      ? window.CAMADA_TAGS.analisar(campeaoAtual)
      : [];

    // 1. Tags dos itens equipados
    var tagsItens = [];
    (build || []).forEach(function(it) {
      if (!it) return;
      (it.tags || []).forEach(function(t) { tagsItens.push(t); });
      var n = (it.nomeEn || it.nome || "").toLowerCase();
      if (/(ruined|liandry|sunderer|eclipse|heartsteel|rei destru|tormento)/.test(n)) tagsItens.push("dano_vida_max");
      if (/(zhonya|stasis|estase|guardian|anjo|shieldbow|arco-escudo|sterak|maw|mandibula|twinguard|amaranto)/.test(n)) tagsItens.push("anti_burst");
      if (/(mercury|mercurio|immortal treads|imortais|quicksilver)/.test(n)) tagsItens.push("anti_cc");
      if (/(mortal|lembrete|morello|chempunk|serrespada|thornmail|espinhos)/.test(n)) tagsItens.push("corta_cura");
      if (/(serpent|serpente|oceanid|tridente)/.test(n)) tagsItens.push("quebra_escudo");
      if (/(gume|infinity edge)/.test(n)) tagsItens.push("gume");
      if (/(randuin|steelcaps|galvanizadas|frozen heart|coracao congelado|thornmail|espinhos)/.test(n)) tagsItens.push("anti_critico");
      if (/(sterak|warmog|heartsteel|coracao de aco|zhonya|stasis|estase|death's dance|danca da morte|guardian|anjo)/.test(n)) tagsItens.push("anti_dano_real");
      if (/(warmog|heartsteel|coracao de aco)/.test(n)) tagsItens.push("vida_pura");
      if (/(zhonya|stasis|estase|guardian|anjo|shieldbow|arco-escudo|sterak|maw|mandibula|locket|medalhao)/.test(n)) tagsItens.push("anti_execucao");
    });

    // 2. Tags das runas e feiticos
    var st = estadoR || (window.CAMADA_RUNAS && window.CAMADA_RUNAS.estado ? window.CAMADA_RUNAS.estado() : {});
    var escolhasRS = [st.essencial, st.slot1, st.slot2, st.slot3, st.secundaria, st.spell1, st.spell2];
    var tagsRunasSpells = [];
    escolhasRS.forEach(function(nome) {
      (TAGS_RUNAS_SPELLS[nome] || []).forEach(function(t) {
        if (tagsRunasSpells.indexOf(t) === -1) tagsRunasSpells.push(t);
      });
    });

    var todasTagsBuild = tagsItens.concat(tagsRunasSpells);
    var temTag = function(t) { return todasTagsBuild.indexOf(t) !== -1; };

    // 3. Peso das ameacas inimigas (lendo { champ, state } do camada_loja_visual.js)
    var peso = {
      burst_assassino: 0, cura_sustentada: 0, escudo_massivo: 0,
      tanque_pesado: 0, cc_pesado: 0, dano_fisico: 0, dano_magico: 0,
      dano_verdadeiro: 0, critico: 0, dano_por_vida: 0, dano_execucao: 0
    };

    (inimigos || []).forEach(function(item) {
      if (!item || !item.champ) return;
      var s = String(item.state || "normal").toLowerCase();
      var mult = (s.indexOf("muito") !== -1) ? 2.5 : (s.indexOf("feed") !== -1 ? 1.6 : 1);
      var tIn = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
        ? window.CAMADA_TAGS.analisar(item.champ)
        : [];
      tIn.forEach(function(t) {
        if (peso[t] !== undefined) peso[t] += mult;
      });
    });

    // 4. Coerencia com o SEU Campeao
    var ehCritico = tagsAliado.indexOf("critico") !== -1;
    var ehAP = tagsAliado.indexOf("dano_magico") !== -1 && tagsAliado.indexOf("dano_fisico") === -1;
    var ehAD = tagsAliado.indexOf("dano_fisico") !== -1 && !ehAP;

    if (ehAP && tagsItens.indexOf("ad") !== -1 && tagsItens.indexOf("ap") === -1) {
      saida.push(cardVermelho("Dano Incompatível", campeaoAtual.nome + " escala com Poder de Habilidade (AP). Troque itens de Dano Físico por itens Mágicos."));
    }
    if (ehAD && tagsItens.indexOf("ap") !== -1 && tagsItens.indexOf("ad") === -1) {
      saida.push(cardVermelho("Dano Incompatível", campeaoAtual.nome + " escala com Dano Físico (AD). Priorize itens de AD ou Crítico."));
    }
    if (ehCritico && qtdItens >= 3 && !temTag("gume")) {
      saida.push(cardAmarelo("Falta Multiplicador Crítico", "Para " + campeaoAtual.nome + ", inclua Gume do Infinito para maximizar o dano crítico."));
    } else if (ehCritico && temTag("gume")) {
      saida.push(cardVerde("Núcleo Crítico Fechado", "Gume do Infinito garante o pico de dano ideal para " + campeaoAtual.nome + "."));
    }

    // 5. Resposta contra Burst / Assassinos
    if (peso.burst_assassino >= 2) {
      if (temTag("anti_burst") || temTag("salva_vidas")) {
        saida.push(cardVerde("Proteção Anti-Burst Ativa", "Você equipou defesa contra explosão (Salva-Vidas, Estase, Barreira/Exaustão ou Osso Revestido)."));
      } else {
        saida.push(cardVermelho("Vulnerável a Explosão (Burst)", "Alto dano explosivo inimigo. Adicione Arco-Escudo Imortal, Anjo Guardião, Estase, Barreira ou Osso Revestido."));
      }
    }

    // 6. Resposta contra Cura Sustentada
    if (peso.cura_sustentada >= 1.5) {
      if (temTag("corta_cura")) {
        saida.push(cardVerde("Corta-Cura Garantido", "Sua build já possui Feridas Dolorosas ou Incendiar para neutralizar a cura inimiga."));
      } else {
        saida.push(cardVermelho("Falta Corta-Cura (Feridas Dolorosas)", "Há campeões de cura alta no time inimigo. Inclua Lembrete Mortal, Morellonomicon, Serrespada ou Armadura de Espinhos."));
      }
    }

    // 7. Resposta contra Escudos Massivos
    if (peso.escudo_massivo >= 1.5) {
      if (temTag("quebra_escudo")) {
        saida.push(cardVerde("Quebra-Escudo Equipado", "Presa da Serpente ou Tridente da Oceânide vai cortar os escudos inimigos pela metade."));
      } else {
        saida.push(cardAmarelo("Falta Quebra-Escudo", "O time inimigo gera muitos escudos. Considere Presa da Serpente (AD) ou Tridente da Oceânide (AP)."));
      }
    }

    // 8. Resposta contra Tanques Pesados
    if (peso.tanque_pesado >= 2) {
      if (temTag("penetracao_armadura") || temTag("penetracao_magica") || temTag("dano_vida_max") || temTag("anti_tanque")) {
        saida.push(cardVerde("Build Anti-Tanque Pronta", "Você possui penetração percentual ou dano por vida máxima para derrubar tanques."));
      } else {
        saida.push(cardVermelho("Falta Penetração contra Tanques", "Há linha de frente pesada. Inclua Lembrete Mortal, Cutelo Negro, Espada do Rei Destruído, Cajado do Vazio ou Liandry."));
      }
    }

    // 9. Resposta contra Controle de Grupo (CC)
    if (peso.cc_pesado >= 2) {
      if (temTag("anti_cc") || temTag("tenacidade")) {
        saida.push(cardVerde("Resposta Anti-CC Ativa", "Tenacidade, Purificar ou Mercúrio estão prontos contra o controle de grupo inimigo."));
      } else {
        saida.push(cardAmarelo("Alto Controle de Grupo Inimigo", "Troque a bota para Passos de Mercúrio / Passos Imortais, use Purificar ou equipe Perseverança."));
      }
    }

    // 10. Resposta contra Dano Crítico Alto
    if (peso.critico >= 2) {
      if (temTag("anti_critico")) {
        saida.push(cardVerde("Proteção Anti-Crítico Ativa", "Presságio de Randuin, Botas Galvanizadas de Aço ou Coração Congelado reduzem o dano crítico recebido."));
      } else {
        saida.push(cardAmarelo("Alto Dano Crítico Inimigo", "O time inimigo depende de críticos. Considere Presságio de Randuin, Botas Galvanizadas de Aço ou Coração Congelado."));
      }
    }

    // 11. Resposta contra Dano Real / Verdadeiro
    if (peso.dano_verdadeiro >= 1.5) {
      if (temTag("anti_dano_real") || temTag("salva_vidas")) {
        saida.push(cardVerde("Defesa contra Dano Real", "Vida Máxima, Escudo, Estase ou Dança da Morte ajudam a mitigar o dano verdadeiro."));
      } else {
        saida.push(cardVermelho("Ameaça de Dano Real (Verdadeiro)", "Armadura pura não bloqueia Dano Real. Priorize Vida Máxima, Escudos ou Estase (Sterak, Coração de Aço, Warmog ou Zhonya)."));
      }
    }

    // 12. Resposta contra Dano Baseado em Vida (% HP)
if (peso.dano_por_vida >= 1.5) {
if (temTag("vida_pura") && !temTag("escudo") && !temTag("salva_vidas")) {
saida.push(cardVermelho("Armadilha de Vida Pura contra Dano %HP", "Somente Vida (Warmog/Coração de Aço) aumenta o dano %HP recebido. Adicione Escudos (Sterak, Arco-Escudo, Medalhão) ou Resistências."));
} else if (temTag("escudo") || temTag("salva_vidas") || temTag("anti_burst")) {
saida.push(cardVerde("Escudo Contra Dano %HP Ativo", "Escudos e mitigação protegem sua barra sem aumentar o dano percentual sofrido."));
} else {
saida.push(cardAmarelo("Ameaça de Dano Baseado na Vida", "Evite empilhar apenas Vida Máxima. Priorize Escudos (Sinal de Sterak, Arco-Escudo Imortal) e Resistências."));
}
}
// 13. Resposta contra Dano de Execução
if (peso.dano_execucao >= 1.5) {
if (temTag("anti_execucao") || temTag("salva_vidas")) {
saida.push(cardVerde("Proteção Contra Execução Ativa", "Salva-Vidas, Estase (Zhonya), Anjo Guardião ou Barreira impedem a finalização imediata com vida baixa."));
} else {
saida.push(cardVermelho("Vulnerável a Dano de Execução", "Inimigos finalizam com vida baixa (Zed, Jhin, Urgot, Syndra, Pyke). Equipe Estase, Sterak, Arco-Escudo, Anjo Guardião ou Barreira."));
}
}
return saida;
}
return { avaliar: avaliar };
})();
