window.CAMADA_LOJA = (function() {
  var inimigos = [];
  var build = [];
  var catAtiva = "Todos";
  var filtroItem = "";
  var filtroInimigo = "";

  function obterTagsInimigas() {
    var tags = [];
    inimigos.filter(function(x) { return x.state !== "weak"; }).forEach(function(x) {
      var baseRiot = (window.CAMADA_CLASSES && window.CAMADA_CLASSES.tags) ? window.CAMADA_CLASSES.tags(x.champ.nome, x.champ.tags) : x.champ.tags;
      var reais = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar) ? window.CAMADA_TAGS.analisar(x.champ, baseRiot) : baseRiot;
      tags = tags.concat(reais);
    });
    return tags;
  }

  function renderizar(campeaoAtual, todosCampeoes) {
    var box = document.getElementById("areaTaticaCamada4");
    if (!box) return;

    var itensDb = window.CAMADA_ITENS ? window.CAMADA_ITENS.itens() : [];
    var avisoTxt = itensDb.length === 0
      ? "<div style='background:#fffbeb;border:1px dashed #f59e0b;padding:10px;border-radius:6px;margin-bottom:12px;font-size:0.85rem;'><strong>Carregar Itens:</strong> Escolha o arquivo <code>itens.txt</code> uma única vez: <input type='file' id='inItensLocal' accept='.txt'></div>"
      : "";

    var tagsInim = obterTagsInimigas();
    var contar = function(t) { return tagsInim.filter(function(x) { return x === t; }).length; };

    // 1. LOJA ESTILO WILD RIFT (6 Slots no topo + Abas + Grade de Icones)
    var slotsBuildHtml = "<div style='display:grid;grid-template-columns:repeat(6,1fr);gap:8px;background:#09111e;padding:12px;border-radius:8px;border:1px solid #1e293b;margin-bottom:12px;'>";
    for (var s = 0; s < 6; s++) {
      var it = build[s];
      if (it) {
        var chaveIt = it.nome.toLowerCase().trim().replace(/'/g, "\\'");
        var foto = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);
        slotsBuildHtml += "<div onclick='window.CAMADA_LOJA.removerItem(" + s + ")' title='Clique para remover' style='background:#132238;border:2px solid #f59e0b;border-radius:8px;padding:6px;text-align:center;cursor:pointer;color:#fff;'>" +
          "<img data-item-key='" + chaveIt + "' src='" + foto + "' style='width:42px;height:42px;border-radius:6px;display:block;margin:0 auto 4px;'>" +
          "<div style='font-size:0.68rem;color:#f59e0b;font-weight:800;'>SLOT " + (s + 1) + "</div>" +
          "<div style='font-size:0.72rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>" + it.nome + "</div></div>";
      } else {
        slotsBuildHtml += "<div style='background:#0f1b33;border:1px dashed #334155;border-radius:8px;padding:6px;min-height:82px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#64748b;font-size:0.72rem;'>" +
          "<span>Slot " + (s + 1) + "</span></div>";
      }
    }
    slotsBuildHtml += "</div>";
    var cats = ["Todos", "Atirador", "Lutador", "Assassino", "Mágico", "Defesa", "Suporte", "Botas"];
    var abasHtml = "<div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;'>" + cats.map(function(c) {
      var on = c === catAtiva;
      return "<button type='button' onclick='window.CAMADA_LOJA.mudarCat(\"" + c + "\")' style='background:" + (on?"#f59e0b":"#0f1b33") + ";color:" + (on?"#000":"#cbd5e1") + ";border:1px solid #334155;padding:6px 12px;border-radius:5px;font-size:0.78rem;font-weight:800;cursor:pointer;'>" + c + "</button>";
    }).join("") + "</div>";

    var gridItensHtml = "<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px;background:#09111e;padding:12px;border-radius:8px;max-height:260px;overflow-y:auto;'>" +
      itensDb.filter(function(it) {
        return (catAtiva === "Todos" || it.cats.indexOf(catAtiva) !== -1) &&
               (it.nome.toLowerCase().indexOf(filtroItem) !== -1 || it.desc.toLowerCase().indexOf(filtroItem) !== -1);
      }).map(function(it) {
        var counter = false;
        if (it.tags.indexOf("corta_cura") !== -1 && contar("cura_alta") >= 1) counter = true;
        if (it.tags.indexOf("quebra_escudo") !== -1 && contar("escudo") >= 2) counter = true;
        if (it.nome === "Limite da Razão" && (contar("dano_magico") >= 2 || tagsInim.indexOf("dano_magico_por_armadura") !== -1)) counter = true;
        if (it.tags.indexOf("salva_vidas") !== -1 && (contar("mobilidade_burst") >= 1 || tagsInim.indexOf("dano_real") !== -1)) counter = true;

        var chaveIt = it.nome.toLowerCase().trim().replace(/'/g, "\\'");
        var foto = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);

        return "<div onclick='window.CAMADA_LOJA.adicionarItem(\"" + it.nome.replace(/'/g, "\\'") + "\")' title='" + it.nome + " (" + it.preco + "g) - " + it.desc + "' style='background:#0f1b33;border:" + (counter?"2px solid #f59e0b":"1px solid #1e293b") + ";border-radius:6px;padding:6px 4px;text-align:center;cursor:pointer;color:#fff;position:relative;'>" +
          (counter ? "<span style='position:absolute;top:-5px;right:-4px;background:#f59e0b;color:#000;font-size:0.6rem;font-weight:900;padding:1px 4px;border-radius:3px;'>★</span>" : "") +
          "<img data-item-key='" + chaveIt + "' src='" + foto + "' style='width:42px;height:42px;border-radius:6px;display:block;margin:0 auto 4px;'>" +
          "<div style='font-size:0.66rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>" + it.nome + "</div>" +
          "<div style='font-size:0.64rem;color:#f59e0b;font-weight:700;'>" + it.preco + "g</div></div>";
      }).join("") + "</div>";

    // 2. BARRA HORIZONTAL DOS 5 INIMIGOS LOGO ABAIXO DA LOJA
    var barraInimigosHtml = "<div style='display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:12px;'>";
    for (var i = 0; i < 5; i++) {
      var e = inimigos[i];
      if (e) {
        barraInimigosHtml += "<div style='width:88px;background:#0f1b33;border:2px solid #dc2626;border-radius:8px;padding:6px;text-align:center;color:#fff;'>" +
          "<img src='" + window.CAMADA_IMAGENS.url(e.champ.nome) + "' onclick='window.CAMADA_LOJA.removerInimigo(" + i + ")' title='Remover' style='width:46px;height:46px;border-radius:6px;cursor:pointer;display:block;margin:0 auto 4px;'>" +
          "<div style='font-size:0.7rem;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>" + e.champ.nome + "</div>" +
          "<select onchange='window.CAMADA_LOJA.mudarEstado(" + i + ",this.value)' style='width:100%;margin-top:4px;font-size:0.66rem;background:#1e293b;color:#fff;border:none;border-radius:3px;'>" +
            "<option value='normal'" + (e.state==="normal"?" selected":"") + ">Normal</option>" +
            "<option value='fed'" + (e.state==="fed"?" selected":"") + ">🔥 Feedado</option>" +
            "<option value='weak'" + (e.state==="weak"?" selected":"") + ">💤 Fraco</option>" +
          "</select></div>";
      } else {
        barraInimigosHtml += "<div style='width:88px;height:96px;background:#f8fafc;border:2px dashed #94a3b8;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.72rem;color:#64748b;font-weight:700;'>Inimigo " + (i + 1) + "</div>";
      }
    }
    barraInimigosHtml += "</div>";

    var selecaoMiniHtml = "<div style='display:flex;flex-wrap:wrap;gap:5px;max-height:130px;overflow-y:auto;'>" +
      todosCampeoes.filter(function(c) { return c.nome.toLowerCase().indexOf(filtroInimigo) !== -1; }).map(function(c) {
        var sel = inimigos.some(function(x) { return x.champ.nome === c.nome; });
        return "<img src='" + window.CAMADA_IMAGENS.url(c.nome) + "' title='" + c.nome + "' onclick='window.CAMADA_LOJA.alternarInimigo(\"" + c.nome.replace(/'/g, "\\'") + "\")' style='width:34px;height:34px;border-radius:6px;cursor:pointer;border:" + (sel?"2px solid #dc2626":"1px solid #cbd5e1") + ";opacity:" + (sel?"0.45":"1") + ";'>";
      }).join("") + "</div>";

    // 3. DIAGNOSTICO DE CURVA E RUNAS
    var alertas = [];
    if (contar("mobilidade_burst") >= 1) alertas.push({ c: "#16a34a", bg: "#f0fdf4", t: "#14532d", h: "🛡️ Runa Recomendada: Osso Revestido", b: "Segura o burst inicial mesmo se sair atrás na rota. Respeite o tempo de recarga dela como janela." });
    if (contar("controle_grupo") >= 2) alertas.push({ c: "#2563eb", bg: "#eff6ff", t: "#1e3a8a", h: "⛓️ Runa & Feitiço Anti-CC: Perseverança / Purificar", b: "O time inimigo acumula múltiplas fontes de Controle de Grupo." });
    if (build.filter(function(x) { return x.tags.indexOf("salva_vidas") !== -1; }).length >= 2) alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "⛔ Erro: Passiva Salva-Vidas Duplicada", b: "Dois itens com Salva-Vidas não acumulam escudo." });
    if (build[0] && build[0].tags.indexOf("gume") !== -1) alertas.push({ c: "#f59e0b", bg: "#fffbeb", t: "#78350f", h: "📉 Curva Ruim: Gume de 1º Item", b: "Deixe o Gume do Infinito para o 3º ou 4º slot após acumular crítico." });
    if (tagsInim.indexOf("dano_real") !== -1 && build.some(function(x) { return x.tags.indexOf("danca_morte") !== -1; })) alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "💀 Dança da Morte vs Dano Real", b: "Dança da Morte não mitiga dano real. Prefira escudo (Sterak ou Arco-escudo)." });

    var diagHtml = alertas.length
      ? alertas.map(function(a) { return "<div style='background:" + a.bg + ";border-left:5px solid " + a.c + ";color:" + a.t + ";padding:10px 12px;border-radius:6px;margin-bottom:8px;font-size:0.86rem;'><strong>" + a.h + "</strong><br>" + a.b + "</div>"; }).join("")
      : "<div style='background:#eff6ff;border-left:5px solid #2563eb;color:#1e3a8a;padding:10px 12px;border-radius:6px;font-size:0.86rem;'>Selecione os 5 inimigos abaixo da loja e clique nos itens para testar a curva.</div>";

    box.innerHTML =
      "<div class='secao'><h2>Loja de Itens & Ordem de Compra na Curva (6 Slots)</h2>" + avisoTxt + slotsBuildHtml + abasHtml +
        "<input type='text' id='inBuscaItemLoja' value='" + filtroItem + "' placeholder='Pesquisar item por nome ou atributo...' style='width:100%;padding:8px 12px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;'>" +
        gridItensHtml + "</div>" +
      "<div class='secao'><h2>Time Inimigo (Selecione até 5 oponentes)</h2>" + barraInimigosHtml +
        "<input type='text' id='inBuscaInimLoja' value='" + filtroInimigo + "' placeholder='Buscar inimigo pelo nome...' style='width:100%;padding:8px 12px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;'>" +
        selecaoMiniHtml + "</div>" +
      "<div class='secao'><h2>Runas & Diagnóstico Tático</h2>" + diagHtml + "</div>";

    var bi = document.getElementById("inBuscaItemLoja");
    if (bi) bi.oninput = function(ev) { filtroItem = ev.target.value.toLowerCase(); renderizar(campeaoAtual, todosCampeoes); document.getElementById("inBuscaItemLoja").focus(); };

    var be = document.getElementById("inBuscaInimLoja");
    if (be) be.oninput = function(ev) { filtroInimigo = ev.target.value.toLowerCase(); renderizar(campeaoAtual, todosCampeoes); document.getElementById("inBuscaInimLoja").focus(); };

    var up = document.getElementById("inItensLocal");
    if (up) up.onchange = function(ev) {
      var f = ev.target.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function(e) { window.CAMADA_ITENS.carregarManual(e.target.result); renderizar(campeaoAtual, todosCampeoes); };
      rd.readAsText(f, "UTF-8");
    };
  }

  return {
    renderizar: renderizar,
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
