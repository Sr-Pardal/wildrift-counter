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

  function avaliar(campeaoAtual, inimigosSelecionados, buildItens, runasEstado) {
    var alertas = [];
    var acertos = [];
    var nomeChamp = typeof campeaoAtual === "string" ? campeaoAtual : (campeaoAtual && campeaoAtual.nome) || "";
    if (!nomeChamp) return { alertas: alertas, acertos: acertos, html: "" };

    var tagsAliado = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
      ? window.CAMADA_TAGS.analisar(campeaoAtual)
      : [];

    var todosItens = (window.CAMADA_ITENS && window.CAMADA_ITENS.itens) ? window.CAMADA_ITENS.itens() : [];
    var tagsItens = [];
    var qtdItens = 0;

    (buildItens || []).forEach(function(it) {
      if (!it) return;
      qtdItens++;
      var objItem = typeof it === "string"
        ? (todosItens.find(function(x) { return x.nome === it || x.nomeEn === it; }) || { nome: it, tags: [] })
        : it;

      (objItem.tags || []).forEach(function(t) { tagsItens.push(t); });
      var n = (objItem.nomeEn || objItem.nome || "").toLowerCase();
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

    var pesoAmeacas = {
      burst_assassino: 0, cura_sustentada: 0, escudo_massivo: 0,
      tanque_pesado: 0, cc_pesado: 0, dano_fisico: 0, dano_magico: 0,
      dano_verdadeiro: 0, dano_critico: 0, dano_por_vida: 0, dano_execucao: 0
    };
    var qtdInimigos = 0;

    (inimigosSelecionados || []).forEach(function(inimigo) {
      if (!inimigo) return;
      var nomeIn = typeof inimigo === "string" ? inimigo : inimigo.nome;
      if (!nomeIn) return;
      qtdInimigos++;
      var statusIn = typeof inimigo === "object" ? (inimigo.status || inimigo.estado || "Normal") : "Normal";
      var mult = statusIn === "Muito Feedado" ? 2.5 : (statusIn === "Feedado" ? 1.6 : 1);
      var tInimigo = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar)
        ? window.CAMADA_TAGS.analisar(inimigo)
        : [];
      tInimigo.forEach(function(t) {
        if (pesoAmeacas[t] !== undefined) pesoAmeacas[t] += mult;
      });
    });

    var ehCritico = tagsAliado.indexOf("critico") !== -1;
    var ehAP = tagsAliado.indexOf("dano_magico") !== -1 && tagsAliado.indexOf("dano_fisico") === -1;
    var ehAD = tagsAliado.indexOf("dano_fisico") !== -1 && !ehAP;

    if (ehAP && tagsItens.indexOf("ad") !== -1 && tagsItens.indexOf("ap") === -1) {
      alertas.push({ tipo: "erro", titulo: "Dano Incompatível", texto: nomeChamp + " escala com Poder de Habilidade (AP). Troque itens de Dano Físico por itens Mágicos." });
    }
    if (ehAD && tagsItens.indexOf("ap") !== -1 && tagsItens.indexOf("ad") === -1) {
      alertas.push({ tipo: "erro", titulo: "Dano Incompatível", texto: nomeChamp + " escala com Dano Físico (AD). Priorize itens de AD ou Crítico." });
    }
    if (ehCritico && qtdItens >= 3 && !temTag("gume")) {
      alertas.push({ tipo: "aviso", titulo: "Falta Multiplicador Crítico", texto: "Para " + nomeChamp + ", inclua Gume do Infinito para maximizar o dano crítico." });
    } else if (ehCritico && temTag("gume")) {
      acertos.push({ titulo: "Núcleo Crítico Fechado", texto: "Gume do Infinito garante o pico de dano ideal para " + nomeChamp + "." });
    }

    if (pesoAmeacas.burst_assassino >= 2) {
      if (temTag("anti_burst") || temTag("salva_vidas")) {
        acertos.push({ titulo: "Proteção Anti-Burst Ativa", texto: "Você equipou defesa contra explosão (Salva-Vidas, Estase, Barreira/Exaustão ou Osso Revestido)." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Vulnerável a Explosão (Burst)", texto: "Alto dano explosivo inimigo. Adicione Arco-Escudo Imortal, Anjo Guardião, Estase, Barreira ou Osso Revestido." });
      }
    }

    if (pesoAmeacas.cura_sustentada >= 1.5) {
      if (temTag("corta_cura")) {
        acertos.push({ titulo: "Corta-Cura Garantido", texto: "Sua build já possui Feridas Dolorosas ou Incendiar para neutralizar a cura inimiga." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Falta Corta-Cura (Feridas Dolorosas)", texto: "Há campeões de cura alta no time inimigo. Inclua Lembrete Mortal, Morellonomicon, Serrespada ou Armadura de Espinhos." });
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
        acertos.push({ titulo: "Build Anti-Tanque Pronta", texto: "Você possui penetração percentual ou dano por vida máxima para derrubar tanques." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Falta Penetração contra Tanques", texto: "Há linha de frente pesada. Inclua Lembrete Mortal, Cutelo Negro, Espada do Rei Destruído, Cajado do Vazio ou Liandry." });
      }
    }

    if (pesoAmeacas.cc_pesado >= 2) {
      if (temTag("anti_cc") || temTag("tenacidade")) {
        acertos.push({ titulo: "Resposta Anti-CC Ativa", texto: "Tenacidade, Purificar ou Mercúrio estão prontos contra o controle de grupo inimigo." });
      } else {
        alertas.push({ tipo: "aviso", titulo: "Alto Controle de Grupo Inimigo", texto: "Troque a bota para Passos de Mercúrio / Passos Imortais, use Purificar ou equipe Perseverança." });
      }
    }

    if (pesoAmeacas.dano_critico >= 2) {
      if (temTag("anti_critico")) {
        acertos.push({ titulo: "Proteção Anti-Crítico Ativa", texto: "Presságio de Randuin, Botas Galvanizadas de Aço ou Coração Congelado reduzem o dano crítico recebido." });
      } else {
        alertas.push({ tipo: "aviso", titulo: "Alto Dano Crítico Inimigo", texto: "O time inimigo depende de críticos. Considere Presságio de Randuin, Botas Galvanizadas de Aço ou Coração Congelado." });
      }
    }

    if (pesoAmeacas.dano_verdadeiro >= 1.5) {
      if (temTag("anti_dano_real") || temTag("salva_vidas")) {
        acertos.push({ titulo: "Defesa contra Dano Real", texto: "Vida Máxima, Escudo, Estase ou Dança da Morte ajudam a mitigar o dano verdadeiro." });
      } else {
        alertas.push({ tipo: "erro", titulo: "Ameaça de Dano Real (Verdadeiro)", texto: "Armadura pura não bloqueia Dano Real. Priorize Vida Máxima, Escudos ou Estase (Sterak, Coração de Aço, Warmog ou Zhonya)." });
      }
    }

    if (pesoAmeacas.dano_por_vida >= 1.5) {
if (temTag("vida_pura") && !temTag("escudo") && !temTag("salva_vidas")) {
alertas.push({ tipo: "erro", titulo: "Armadilha de Vida Pura contra Dano %HP", texto: "Somente Vida (Warmog/Coração de Aço) aumenta o dano %HP recebido. Adicione Escudos (Sterak, Arco-Escudo, Medalhão) ou Resistências." });
} else if (temTag("escudo") || temTag("salva_vidas") || temTag("anti_burst")) {
acertos.push({ titulo: "Escudo Contra Dano %HP Ativo", texto: "Escudos e mitigação protegem sua barra sem aumentar o dano percentual sofrido." });
} else {
alertas.push({ tipo: "aviso", titulo: "Ameaça de Dano Baseado na Vida", texto: "Evite empilhar apenas Vida Máxima. Priorize Escudos (Sinal de Sterak, Arco-Escudo Imortal) e Resistências." });
}
}
if (pesoAmeacas.dano_execucao >= 1.5) {
if (temTag("anti_execucao") || temTag("salva_vidas")) {
acertos.push({ titulo: "Proteção Contra Execução Ativa", texto: "Salva-Vidas, Estase (Zhonya), Anjo Guardião ou Barreira impedem a finalização imediata com vida baixa." });
} else {
alertas.push({ tipo: "erro", titulo: "Vulnerável a Dano de Execução", texto: "Inimigos finalizam com vida baixa (Zed, Jhin, Urgot, Syndra, Pyke). Equipe Estase, Sterak, Arco-Escudo, Anjo Guardião ou Barreira." });
}
}
if (qtdInimigos === 0 && qtdItens === 0) {
alertas.push({ tipo: "aviso", titulo: "Aguardando Montagem", texto: "Selecione até 5 campeões inimigos e adicione itens na prévia para receber o julgamento tático." });
}
var cardsHtml = "";
acertos.forEach(function(a) {
cardsHtml += "" +
"✓ " + a.titulo + "" +
"" + a.texto + "";
});
alertas.forEach(function(al) {
var corBorda = al.tipo === "erro" ? "#ef4444" : "#f59e0b";
var corFundo = al.tipo === "erro" ? "#450a0a" : "#451a03";
var corTit = al.tipo === "erro" ? "#fca5a5" : "#fcd34d";
cardsHtml += "" +
"⚠ " + al.titulo + "" +
"" + al.texto + "";
});
return { alertas: alertas, acertos: acertos, html: cardsHtml };
}
function julgar(campeaoAtual, inimigos, build, runas) {
return avaliar(campeaoAtual, inimigos, build, runas).html;
}
return {
avaliar: avaliar,
julgar: julgar,
gerarHtml: julgar,
renderizar: function(elId, campeaoAtual, inimigos, build, runas) {
var el = typeof elId === "string" ? document.getElementById(elId) : elId;
if (el) el.innerHTML = julgar(campeaoAtual, inimigos, build, runas);
}
};
})();
