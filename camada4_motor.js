window.CAMADA_MOTOR = (function() {
  var inimigos = [];
  var build = [];
  var catAtiva = "Todos";
  var filtroInimigo = "";
  var filtroItem = "";

  function montarInterface(campeaoAtual, todosCampeoes) {
    var container = document.getElementById("areaTaticaCamada4");
    if (!container) return;

    var itensDb = window.CAMADA_ITENS ? window.CAMADA_ITENS.itens() : [];
    var avisoOffline = itensDb.length === 0
      ? "<div style='background:#fffbeb;border:1px dashed #f59e0b;padding:10px;border-radius:6px;margin-bottom:12px;font-size:0.85rem;'><strong>Carregar Itens:</strong> Selecione o arquivo <code>itens.txt</code> uma vez: <input type='file' id='inItensLocal' accept='.txt'></div>"
      : "";

    var htmlSlotsE = "<div style='display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:12px;'>";
    for (var i = 0; i < 5; i++) {
      var e = inimigos[i];
      if (e) {
        htmlSlotsE += "<div style='background:#fef2f2;border:2px solid #dc2626;border-radius:8px;padding:8px;text-align:center;font-size:0.78rem;'>" +
          "<img src='" + window.CAMADA_IMAGENS.url(e.champ.nome) + "' style='width:38px;height:38px;border-radius:6px;display:block;margin:0 auto 4px;'>" +
          "<strong style='cursor:pointer' onclick='window.CAMADA_MOTOR.removerInimigo(" + i + ")'>" + e.champ.nome + " ✕</strong><br>" +
          "<select onchange='window.CAMADA_MOTOR.mudarEstado(" + i + ",this.value)' style='margin-top:4px;font-size:0.72rem;'>" +
            "<option value='normal'" + (e.state==="normal"?" selected":"") + ">Normal</option>" +
            "<option value='fed'" + (e.state==="fed"?" selected":"") + ">🔥 Feedado</option>" +
            "<option value='weak'" + (e.state==="weak"?" selected":"") + ">💤 Fraco</option>" +
          "</select></div>";
      } else {
        htmlSlotsE += "<div style='background:#f8fafc;border:2px dashed #cbd5e1;border-radius:8px;padding:8px;text-align:center;min-height:86px;display:flex;align-items:center;justify-content:center;font-size:0.78rem;color:#64748b;'>Inimigo " + (i + 1) + "</div>";
      }
    }
    htmlSlotsE += "</div>";

    var listaEHtml = todosCampeoes.filter(function(c) {
      return c.nome.toLowerCase().indexOf(filtroInimigo) !== -1;
    }).map(function(c) {
      var sel = inimigos.some(function(x) { return x.champ.nome === c.nome; });
      return "<button type='button' onclick='window.CAMADA_MOTOR.alternarInimigo(\"" + c.nome.replace(/'/g, "\\'") + "\")' style='background:" + (sel?"#0f1b33":"#f1f5f9") + ";color:" + (sel?"#fff":"#0f172a") + ";border:1px solid #cbd5e1;padding:5px 9px;border-radius:5px;font-size:0.78rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px;'>" +
        "<img src='" + window.CAMADA_IMAGENS.url(c.nome) + "' style='width:20px;height:20px;border-radius:4px;'> " + c.nome + "</button>";
    }).join("");

    var htmlSlotsB = "<div style='display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:12px;'>";
    for (var k = 0; k < 6; k++) {
      var it = build[k];
      if (it) {
        var chaveIt = it.nome.toLowerCase().trim().replace(/'/g, "\\'");
        var fotoSlot = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);
        htmlSlotsB += "<div onclick='window.CAMADA_MOTOR.removerItem(" + k + ")' style='background:#eff6ff;border:2px solid #2563eb;border-radius:8px;padding:8px 4px;text-align:center;min-height:78px;cursor:pointer;font-size:0.74rem;'>" +
          "<img data-item-key='" + chaveIt + "' src='" + fotoSlot + "' style='width:34px;height:34px;border-radius:6px;display:block;margin:0 auto 4px;border:1px solid #93c5fd;'>" +
          "<small style='color:#2563eb;font-weight:800'>SLOT " + (k + 1) + "</small><br><strong>" + it.nome + "</strong></div>";
      } else {
        htmlSlotsB += "<div style='background:#f8fafc;border:2px dashed #cbd5e1;border-radius:8px;padding:8px 4px;text-align:center;min-height:78px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:#64748b;'>Slot " + (k + 1) + "</div>";
      }
    }
    htmlSlotsB += "</div>";
    var tagsInimigas = [];
    inimigos.filter(function(x) { return x.state !== "weak"; }).forEach(function(x) {
      var tOficial = (window.CAMADA_CLASSES && window.CAMADA_CLASSES.tags) ? window.CAMADA_CLASSES.tags(x.champ.nome, x.champ.tags) : x.champ.tags;
      tagsInimigas = tagsInimigas.concat(tOficial);
    });
    var contarTag = function(t) { return tagsInimigas.filter(function(x) { return x === t; }).length; };

    var categorias = ["Todos", "Atirador", "Lutador", "Assassino", "Mágico", "Defesa", "Suporte", "Botas"];
    var catsHtml = categorias.map(function(cat) {
      var ativa = cat === catAtiva;
      return "<button type='button' onclick='window.CAMADA_MOTOR.mudarCat(\"" + cat + "\")' style='background:" + (ativa?"#2563eb":"#f1f5f9") + ";color:" + (ativa?"#fff":"#0f172a") + ";border:1px solid #cbd5e1;padding:5px 10px;border-radius:5px;font-size:0.78rem;font-weight:700;cursor:pointer;'>" + cat + "</button>";
    }).join(" ");

    var lojaHtml = itensDb.filter(function(it) {
      var matchCat = catAtiva === "Todos" || it.cats.indexOf(catAtiva) !== -1;
      var matchTxt = it.nome.toLowerCase().indexOf(filtroItem) !== -1 || it.desc.toLowerCase().indexOf(filtroItem) !== -1;
      return matchCat && matchTxt;
    }).map(function(it) {
      var obg = "";
      if (it.tags.indexOf("corta_cura") !== -1 && contarTag("cura_alta") >= 1) obg = "Counter: Corta-Cura";
      if (it.tags.indexOf("quebra_escudo") !== -1 && contarTag("escudo") >= 2) obg = "Counter: Quebra-Escudo";
      if (it.nome === "Limite da Razão" && (contarTag("dano_magico") >= 2 || tagsInimigas.indexOf("dano_magico_por_armadura") !== -1 || (tagsInimigas.indexOf("ult_dano_magico") !== -1 && contarTag("mobilidade_burst") >= 1))) obg = "Alta Prioridade: MR + AS";
      if (it.tags.indexOf("salva_vidas") !== -1 && (contarTag("mobilidade_burst") >= 1 || tagsInimigas.indexOf("dano_real") !== -1)) obg = "Sobrevivência Anti-Burst";

      var chaveIt = it.nome.toLowerCase().trim().replace(/'/g, "\\'");
      var fotoLoja = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);

      return "<div onclick='window.CAMADA_MOTOR.adicionarItem(\"" + it.nome.replace(/'/g, "\\'") + "\")' style='background:" + (obg?"#fffbeb":"#f8fafc") + ";border:" + (obg?"2px solid #f59e0b":"1px solid #cbd5e1") + ";border-radius:8px;padding:10px;cursor:pointer;display:flex;gap:10px;align-items:flex-start;'>" +
        "<img data-item-key='" + chaveIt + "' src='" + fotoLoja + "' style='width:38px;height:38px;border-radius:6px;flex-shrink:0;border:1px solid #cbd5e1;'>" +
        "<div style='flex:1;'>" +
          (obg ? "<span style='background:#f59e0b;color:#000;font-size:0.65rem;font-weight:800;padding:2px 6px;border-radius:4px;display:inline-block;margin-bottom:3px;'>" + obg + "</span><br>" : "") +
          "<strong style='font-size:0.83rem;'>" + it.nome + "</strong> <span style='float:right;color:#d97706;font-weight:700;font-size:0.75rem;'>" + it.preco + "g</span>" +
          "<div style='font-size:0.75rem;color:#64748b;margin-top:3px;'>" + it.desc.slice(0, 75) + "...</div>" +
        "</div></div>";
    }).join("");

    var alertas = [];
    if (contarTag("mobilidade_burst") >= 1) alertas.push({ cor: "#16a34a", bg: "#f0fdf4", txt: "#14532d", h: "🛡️ Runa Recomendada: Osso Revestido", b: "Segura o burst inicial mesmo se sair atrás na rota. Respeite o tempo de recarga dela como janela." });
    if (contarTag("controle_grupo") >= 2) alertas.push({ cor: "#2563eb", bg: "#eff6ff", txt: "#1e3a8a", h: "⛓️ Runa & Feitiço Anti-CC: Perseverança / Purificar", b: "O time inimigo acumula múltiplas fontes de Controle de Grupo." });
    if (build.filter(function(x) { return x.tags.indexOf("salva_vidas") !== -1; }).length >= 2) alertas.push({ cor: "#dc2626", bg: "#fef2f2", txt: "#7f1d1d", h: "⛔ Erro: Passiva Salva-Vidas Duplicada", b: "Dois itens com Salva-Vidas não acumulam escudo." });
    if (build.filter(function(x) { return x.tags.indexOf("escudo") !== -1; }).length >= 2) alertas.push({ cor: "#f59e0b", bg: "#fffbeb", txt: "#78350f", h: "⚠️ Excesso de Mesmo Efeito (Escudos)", b: "Dois itens completos de escudo atrasam seu pico de poder." });
    if (build[0] && build[0].tags.indexOf("gume") !== -1) alertas.push({ cor: "#f59e0b", bg: "#fffbeb", txt: "#78350f", h: "📉 Curva Ruim: Gume de 1º Item", b: "Deixe o Gume do Infinito para o 3º ou 4º slot após acumular crítico." });
    if (tagsInimigas.indexOf("dano_real") !== -1 && build.some(function(x) { return x.tags.indexOf("danca_morte") !== -1; })) alertas.push({ cor: "#dc2626", bg: "#fef2f2", txt: "#7f1d1d", h: "💀 Dança da Morte vs Dano Real", b: "Dança da Morte não mitiga dano real. Prefira escudo (Sterak ou Arco-escudo)." });
    if (tagsInimigas.indexOf("dano_magico_por_armadura") !== -1 && !build.some(function(x) { return x.tags.indexOf("mr") !== -1; })) alertas.push({ cor: "#dc2626", bg: "#fef2f2", txt: "#7f1d1d", h: "🐢 Armadilha Rammus: Sem Resistência Mágica", b: "O dano refletido do Rammus é MÁGICO e escala com a armadura dele." });
    if (tagsInimigas.indexOf("rouba_status") !== -1 && build.filter(function(x) { return x.tags.indexOf("armadura") !== -1; }).length >= 2) alertas.push({ cor: "#dc2626", bg: "#fef2f2", txt: "#7f1d1d", h: "👑 Inversão Trundle: Excesso de Armadura", b: "A ultimate do Trundle rouba suas resistências e deixa você negativo." });

    var alertasHtml = alertas.length
      ? alertas.map(function(a) { return "<div style='background:" + a.bg + ";border-left:5px solid " + a.cor + ";color:" + a.txt + ";padding:12px;border-radius:8px;margin-bottom:8px;font-size:0.88rem;'><strong>" + a.h + "</strong><br>" + a.b + "</div>"; }).join("")
      : "<div style='background:#eff6ff;border-left:5px solid #2563eb;color:#1e3a8a;padding:12px;border-radius:8px;font-size:0.88rem;'>Selecione os 5 inimigos acima e clique nos itens da loja para receber os alertas de curva, counters e runas.</div>";

    container.innerHTML =
      "<div class='secao'><h2>1. Composição Inimiga (Selecione até 5 oponentes)</h2>" + htmlSlotsE +
        "<input type='text' id='inBuscaInimigoC4' value='" + filtroInimigo + "' placeholder='Filtrar campeão inimigo...' style='width:100%;padding:9px 12px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;'>" +
        "<div style='display:flex;flex-wrap:wrap;gap:6px;max-height:145px;overflow-y:auto;'>" + listaEHtml + "</div></div>" +
      "<div class='secao'><h2>2. Montagem de Build na Curva & Loja Inteligente</h2>" + avisoOffline + htmlSlotsB +
        "<div style='display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;'>" + catsHtml + "</div>" +
        "<input type='text' id='inBuscaItemC4' value='" + filtroItem + "' placeholder='Filtrar item por nome ou efeito...' style='width:100%;padding:9px 12px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;'>" +
        "<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:8px;max-height:280px;overflow-y:auto;'>" + lojaHtml + "</div></div>" +
      "<div class='secao'><h2>3. Runas Ideais & Diagnóstico Tático</h2>" + alertasHtml + "</div>";

    var elInim = document.getElementById("inBuscaInimigoC4");
    if (elInim) elInim.oninput = function(ev) { filtroInimigo = ev.target.value.toLowerCase(); montarInterface(campeaoAtual, todosCampeoes); document.getElementById("inBuscaInimigoC4").focus(); };

    var elItem = document.getElementById("inBuscaItemC4");
    if (elItem) elItem.oninput = function(ev) { filtroItem = ev.target.value.toLowerCase(); montarInterface(campeaoAtual, todosCampeoes); document.getElementById("inBuscaItemC4").focus(); };

    var elUp = document.getElementById("inItensLocal");
    if (elUp) elUp.onchange = function(ev) {
      var f = ev.target.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function(e) { window.CAMADA_ITENS.carregarManual(e.target.result); montarInterface(campeaoAtual, todosCampeoes); };
      rd.readAsText(f, "UTF-8");
    };
  }

  return {
    renderizar: montarInterface,
    alternarInimigo: function(nome) {
      var idx = inimigos.findIndex(function(x) { return x.champ.nome === nome; });
      if (idx > -1) inimigos.splice(idx, 1);
      else if (inimigos.length < 5 && window.LISTA_COMPLETA) {
        var c = window.LISTA_COMPLETA.find(function(x) { return x.nome === nome; });
        if (c) inimigos.push({ champ: c, state: "normal" });
      }
      if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico();
    },
    removerInimigo: function(idx) { inimigos.splice(idx, 1); if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico(); },
    mudarEstado: function(idx, st) { if (inimigos[idx]) inimigos[idx].state = st; if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico(); },
    mudarCat: function(cat) { catAtiva = cat; if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico(); },
    adicionarItem: function(nome) {
      if (build.length >= 6 || !window.CAMADA_ITENS) return;
      var it = window.CAMADA_ITENS.itens().find(function(x) { return x.nome === nome; });
      if (it) { build.push(it); if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico(); }
    },
    removerItem: function(idx) { build.splice(idx, 1); if (typeof window.atualizarPainelTatico === "function") window.atualizarPainelTatico(); }
  };
})();
