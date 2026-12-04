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
    "Barrier": ["anti_burst", "escudo"],
    "Exhaust": ["anti_burst"],
    "Cleanse": ["anti_cc"],
    "Ignite": ["corta_cura", "dano_explosivo"],
    "Heal": ["sustento_rota", "mobilidade"],
    "Ghost": ["mobilidade", "lutador_dps"],
    "Smite": ["selva"],
    "Teleport": ["pressao_mapa"]
  };

  function avaliar(campeaoAtual, inimigosSelecionados, buildItens, runasEstado) {
    var alertas = [];
    var acertos = [];
    if (!campeaoAtual) return { alertas: alertas, acertos: acertos };

    var tagsAliado = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
      ? window.CAMADA_TAGS.analisar(campeaoAtual)
      : [];

    // 1. Tags dos itens equipados
    var tagsItens = [];
    (buildItens || []).forEach(function(it) {
      if (!it) return;
      (it.tags || []).forEach(function(t) { tagsItens.push(t); });
      var n = (it.nomeEn || it.nome || "").toLowerCase();
      if (/(ruined|liandry|sunderer|eclipse|heartsteel)/.test(n)) tagsItens.push("dano_vida_max");
      if (/(zhonya|stasis|guardian|shieldbow|sterak|maw|twinguard)/.test(n)) tagsItens.push("anti_burst");
      if (/(mercury|immortal treads|quicksilver)/.test(n)) tagsItens.push("anti_cc");
    });

    // 2. Tags das runas e feiticos lidas direto do estado atual
    var st = runasEstado || (window.CAMADA_RUNAS && window.CAMADA_RUNAS.estado ? window.CAMADA_RUNAS.estado() : {});
    var escolhasRS = [st.essencial, st.slot1, st.slot2, st.slot3, st.secundaria, st.spell1, st.spell2];
    var tagsRunasSpells = [];
    escolhasRS.forEach(function(nome) {
      (TAGS_RUNAS_SPELLS[nome] || []).forEach(function(t) {
        if (tagsRunasSpells.indexOf(t) === -1) tagsRunasSpells.push(t);
      });
    });

    var todasTagsBuild = tagsItens.concat(tagsRunasSpells);
    var temTag = function(t) { return todasTagsBuild.indexOf(t) !== -1; };

    // 3. Peso das ameacas do time inimigo
    var pesoAmeacas = {
      burst_assassino: 0, cura_sustentada: 0, escudo_massivo: 0,
      tanque_pesado: 0, cc_pesado: 0, dano_fisico: 0, dano_magico: 0
    };

    (inimigosSelecionados || []).forEach(function(inimigo) {
      if (!inimigo || !inimigo.nome) return;
      var mult = inimigo.status === "Muito Feedado" ? 2.5 : (inimigo.status === "Feedado" ? 1.6 : 1);
      var tInimigo = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
        ? window.CAMADA_TAGS.analisar(inimigo)
        : [];
      tInimigo.forEach(function(t) {
        if (pesoAmeacas[t] !== undefined) pesoAmeacas[t] += mult;
      });
    });

    // 4. Coerencia com o SEU Campeao
    var ehCritico = tagsAliado.indexOf("critico") !== -1;
    var ehAP = tagsAliado.indexOf("dano_magico") !== -1 && tagsAliado.indexOf("dano_fisico") === -1;
    var ehAD = tagsAliado.indexOf("dano_fisico") !== -1 && !ehAP;

    if (ehAP && tagsItens.indexOf("ad") !== -1 && tagsItens.indexOf("ap") === -1) {
      alertas.push({ tipo: "erro", titulo: "Dano Incompatível", texto: campeaoAtual.nome + " escala com Poder de Habilidade (AP). Troque itens de Dano Físico por itens Mágicos." });
    }
    if (ehAD && tagsItens.indexOf("ap") !== -1 && tagsItens.indexOf("ad") === -1) {
      alertas.push({ tipo: "erro", titulo: "Dano Incompatível", texto: campeaoAtual.nome + " escala com Dano Físico (AD). Priorize itens de AD ou Crítico." });
    }
    if (ehCritico && (buildItens || []).length >= 3 && tagsItens.indexOf("gume") === -1) {
      alertas.push({ tipo: "aviso", titulo: "Falta Multiplicador Crítico", texto: "Para " + campeaoAtual.nome + ", inclua Gume do Infinito para maximizar o dano crítico." });
    } else if (ehCritico && tagsItens.indexOf("gume") !== -1) {
      acertos.push({ titulo: "Núcleo Crítico Fechado", texto: "Gume do Infinito garante o pico de dano ideal para " + campeaoAtual.nome + "." });
    }

    // 5. Contra-medidas taticas
    if (pesoAmeacas.burst_assassino >= 2) {
      if (temTag("anti_burst") || temTag("salva_vidas")) {
        acertos.push({ titulo: "Proteção Anti-Burst Ativa", texto: "Você equipou defesa contra explosão (Salva-Vidas, Estase, Barreira/Exaustão ou Osso Revestido) para sobreviver aos assassinos." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Vulnerável a Explosão (Burst)", texto: "O time inimigo tem alto dano explosivo. Adicione Arco-Escudo Imortal, Anjo Guardião, Estase, Barreira ou a runa Osso Revestido." });
      }
    }

    if (pesoAmeacas.cura_sustentada >= 1.5) {
      if (temTag("corta_cura")) {
        acertos.push({ titulo: "Corta-Cura Garantido", texto: "Sua build já possui Feridas Dolorosas ou Incendiar para neutralizar a regeneração inimiga." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Falta Corta-Cura (Feridas Dolorosas)", texto: "Há campeões de cura alta no time inimigo. Inclua Lembrete Mortal, Morellonomicon, Serrespada Quimiopunk ou Armadura de Espinhos." });
      }
    }

    if (pesoAmeacas.escudo_massivo >= 1.5) {
      if (temTag("quebra_escudo")) {
        acertos.push({ titulo: "Quebra-Escudo Equipado", texto: "Presa da Serpente ou Tridente da Oceânide vai cortar os escudos inimigos pela metade." });
      } else {
        alertas.push({ tipo: "aviso", titulo: "Falta Quebra-Escudo", texto: "O time inimigo gera muitos escudos. Considere Presa da Serpente (AD) ou Tridente da Oceânide (AP)." });
      }
    }

    if (pesoAmeacas.tanque_pesado >= 2) {
      if (temTag("penetracao_armadura") || temTag("penetracao_magica") || temTag("dano_vida_max") || temTag("anti_tanque")) {
        acertos.push({ titulo: "Build Anti-Tanque Pronta", texto: "Você possui penetração percentual ou dano por vida máxima para derrubar a linha de frente." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Falta Penetração contra Tanques", texto: "Há linha de frente pesada no time inimigo. Inclua Lembrete Mortal, Cutelo Negro, Espada do Rei Destruído, Cajado do Vazio ou Tormento de Liandry." });
      }
    }

    if (pesoAmeacas.cc_pesado >= 2) {
      if (temTag("anti_cc") || temTag("tenacidade")) {
        acertos.push({ titulo: "Resposta Anti-CC Ativa", texto: "Tenacidade, Purificar ou Mercúrio estão prontos para evitar que você fique preso em controle de grupo." });
      } else {
        alertas.push({ tipo: "aviso", titulo: "Alto Controle de Grupo Inimigo", texto: "Troque a bota para Passos de Mercúrio / Passos Imortais, use Purificar ou equipe a runa Perseverança." });
      }
    }

    return { alertas: alertas, acertos: acertos };
  }

  return { avaliar: avaliar };
})();
