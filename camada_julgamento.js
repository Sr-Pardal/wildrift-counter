window.CAMADA_JULGAMENTO = (function() {
  function avaliar(campeao, build, inimigos, tagsInim, estadoRunas) {
    var alertas = [];
    var contarInim = function(t) { return tagsInim.filter(function(x) { return x === t; }).length; };
    var tagsMeuChamp = (window.CAMADA_CLASSES && window.CAMADA_CLASSES.tags) ? window.CAMADA_CLASSES.tags(campeao.nome, campeao.tags) : (campeao.tags || []);

    var ehAD = tagsMeuChamp.indexOf("dano_fisico") !== -1 && tagsMeuChamp.indexOf("dano_magico") === -1;
    var ehAP = tagsMeuChamp.indexOf("dano_magico") !== -1 && tagsMeuChamp.indexOf("dano_fisico") === -1;

    // 1. Sinergia Campeao vs Itens
    if (ehAD && build.some(function(x) { return x.tags.indexOf("ap") !== -1 && x.tags.indexOf("ad") === -1; })) {
      alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "❌ Sem Sinergia de Atributo", b: campeao.nome + " escala com Dano de Ataque (AD), mas você equipou um item puramente de Poder de Habilidade (AP)." });
    }
    if (ehAP && build.some(function(x) { return x.tags.indexOf("critico") !== -1; })) {
      alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "❌ Sem Sinergia de Crítico", b: campeao.nome + " é focado em Poder de Habilidade e não aproveita itens de Acerto Crítico." });
    }

    // 2. Prioridade na Curva de Ouro
    if (build[0] && build[0].tags.indexOf("gume") !== -1) {
      alertas.push({ c: "#f59e0b", bg: "#fffbeb", t: "#78350f", h: "📉 Prioridade Errada na Curva (1º Item)", b: "O Gume do Infinito exige taxa de crítico acumulada para render. Faça-o no 3º ou 4º slot." });
    }
    if (build[0] && build[0].tags.indexOf("rabadon") !== -1) {
      alertas.push({ c: "#f59e0b", bg: "#fffbeb", t: "#78350f", h: "📉 Prioridade Errada na Curva (1º Item)", b: "O Capuz da Morte de Rabadon multiplica AP existente (+30%). Deixe para o 3º ou 4º slot." });
    }

    // 3. Passivas Unicas Duplicadas
    if (build.filter(function(x) { return x.tags.indexOf("salva_vidas") !== -1; }).length >= 2) {
      alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "⛔ Passiva Salva-Vidas Duplicada", b: "Sterak, Arco-escudo Imortal, Malmortius, Manto da Meia-noite e Abraço de Seraph compartilham Salva-Vidas e não acumulam." });
    }
    if (build.filter(function(x) { return x.tags.indexOf("escudo") !== -1; }).length >= 2) {
      alertas.push({ c: "#f59e0b", bg: "#fffbeb", t: "#78350f", h: "⚠️ Excesso de Escudos", b: "Acumular múltiplos itens defensivos de escudo atrasa seu pico de dano na partida." });
    }

    // 4. Counters contra a Composição Inimiga
    if (contarInim("cura_alta") >= 1 && !build.some(function(x) { return x.tags.indexOf("corta_cura") !== -1; }) && estadoRunas.spell2 !== "Incendiar") {
      alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "🩸 Falta Corta-Cura (Feridas Dolorosas)", b: "O time inimigo possui cura alta. Inclua Lembrete Mortal, Morellonomicon, Serrespada Quimiopunk ou Armadura de Espinhos." });
    }
    if (contarInim("escudo") >= 2 && !build.some(function(x) { return x.tags.indexOf("quebra_escudo") !== -1; })) {
      alertas.push({ c: "#f59e0b", bg: "#fffbeb", t: "#78350f", h: "🛡️ Falta Quebra-Escudo", b: "Vários inimigos geram escudos pesados. Considere Presa da Serpente (AD) ou Tridente da Oceânide (AP)." });
    }
    if (tagsInim.indexOf("dano_real") !== -1 && build.some(function(x) { return x.tags.indexOf("danca_morte") !== -1; })) {
      alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "💀 Armadilha: Dança da Morte vs Dano Real", b: "Dança da Morte não reduz Dano Verdadeiro. Prefira escudo (Sinal de Sterak ou Arco-escudo Imortal)." });
    }
    if (tagsInim.indexOf("dano_magico_por_armadura") !== -1 && !build.some(function(x) { return x.tags.indexOf("mr") !== -1; })) {
      alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "🐢 Armadilha Rammus: Sem Resistência Mágica", b: "O dano refletido do Rammus é Mágico e escala com a armadura dele. Inclua Limite da Razão ou Força da Natureza." });
    }

    // 5. Avaliacao de Runas e Feitiços
    if (contarInim("mobilidade_burst") >= 1 && estadoRunas.secundaria !== "Osso Revestido") {
      alertas.push({ c: "#16a34a", bg: "#f0fdf4", t: "#14532d", h: "🛡️ Ajuste de Runa: Osso Revestido", b: "Contra assassinos/burst, Osso Revestido segura a troca inicial mesmo se sair atrás." });
    }
    if (contarInim("controle_grupo") >= 2 && estadoRunas.spell1 !== "Purificar" && estadoRunas.spell2 !== "Purificar" && estadoRunas.secundaria !== "Perserverança") {
      alertas.push({ c: "#2563eb", bg: "#eff6ff", t: "#1e3a8a", h: "⛓️ Ajuste Anti-CC: Purificar ou Perserverança", b: "O time inimigo tem muito controle de grupo. Troque um feitiço para Purificar ou use Perserverança." });
    }

    if (alertas.length === 0 && build.length > 0 && inimigos.length > 0) {
      alertas.push({ c: "#16a34a", bg: "#f0fdf4", t: "#14532d", h: "✅ Build, Runas e Feitiços Aprovados!", b: "Sua ordem de compra na curva, sinergia com " + campeao.nome + " e respostas contra o time inimigo estão equilibradas." });
    }

    return alertas;
  }

  return { avaliar: avaliar };
})();
