window.CAMADA_LOJA = (function() {
  var inimigos = [];
  var build = [];
  var catAtiva = "Atirador";
  var itemInspecionado = null;
  var abaInsp = "desc";
  var filtroItem = "";
  var filtroInimigo = "";

  function escHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function fotoCampeao(nome) {
    var cardHome = document.querySelector("#gradeHome img[data-champ='" + nome.replace(/'/g, "\\'") + "']");
    if (cardHome && cardHome.src && cardHome.src.indexOf("data:image") === -1) return cardHome.src;
    return window.CAMADA_IMAGENS.url(nome);
  }

  function obterTagsInimigas() {
    var tags = [];
    inimigos.filter(function(x) { return x.state !== "weak"; }).forEach(function(x) {
      var baseRiot = (window.CAMADA_CLASSES && window.CAMADA_CLASSES.tags) ? window.CAMADA_CLASSES.tags(x.champ.nome, x.champ.tags) : x.champ.tags;
      var reais = (window.CAMADA_TAGS && window.CAMADA_TAGS.analisar) ? window.CAMADA_TAGS.analisar(x.champ, baseRiot) : baseRiot;
      tags = tags.concat(reais);
    });
    return tags;
  }

  function blocoItensTier(titulo, lista, tagsInim) {
    if (!lista.length) return "";
    var contar = function(t) { return tagsInim.filter(function(x) { return x === t; }).length; };

    var cards = lista.map(function(it) {
      var counter = false;
      if (it.tags.indexOf("corta_cura") !== -1 && contar("cura_alta") >= 1) counter = true;
      if (it.tags.indexOf("quebra_escudo") !== -1 && contar("escudo") >= 2) counter = true;
      if (it.nome === "Limite da Razão" && (contar("dano_magico") >= 2 || tagsInim.indexOf("dano_magico_por_armadura") !== -1)) counter = true;
      if (it.tags.indexOf("salva_vidas") !== -1 && (contar("mobilidade_burst") >= 1 || tagsInim.indexOf("dano_real") !== -1)) counter = true;

      var sel = itemInspecionado && itemInspecionado.nome === it.nome;
      var chaveIt = escHtml(it.nome.toLowerCase().trim());
      var foto = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);

      return "<div data-insp-item='" + escHtml(it.nome) + "' data-add-item='" + escHtml(it.nome) + "' style='width:64px;text-align:center;cursor:pointer;position:relative;'>" +
        (counter ? "<span style='position:absolute;top:-4px;right:4px;background:#f59e0b;color:#000;font-size:0.6rem;font-weight:900;padding:0 4px;border-radius:3px;'>★</span>" : "") +
        "<img data-item-key='" + chaveIt + "' src='" + foto + "' data-fb-nome='" + escHtml(it.nome) + "' style='width:50px;height:50px;border-radius:6px;border:" + (sel?"2px solid #f59e0b":(counter?"2px solid #eab308":"1px solid #334155")) + ";display:block;margin:0 auto;'>" +
        "<div style='font-size:0.72rem;color:#e2e8f0;font-weight:700;margin-top:2px;'>" + escHtml(it.preco) + "</div></div>";
    }).join("");

    return "<div style='margin-bottom:14px;'>" +
      "<div style='font-size:0.74rem;font-weight:800;color:#94a3b8;letter-spacing:0.5px;border-bottom:1px solid #1e293b;padding-bottom:4px;margin-bottom:8px;'>" + titulo + "</div>" +
      "<div style='display:flex;flex-wrap:wrap;gap:10px;'>" + cards + "</div></div>";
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

    var cats = ["Lutador", "Assassino", "Atirador", "Mágico", "Defesa", "Suporte", "Botas"];
    var colEsqHtml = "<div style='width:125px;background:#09111e;border-right:1px solid #1e293b;padding:8px 0;display:flex;flex-direction:column;gap:4px;flex-shrink:0;'>" +
      cats.map(function(c) {
        var on = c === catAtiva;
        return "<button type='button' data-cat-loja='" + c + "' style='background:" + (on?"linear-gradient(90deg,#1e293b,#334155)":"transparent") + ";color:" + (on?"#f59e0b":"#94a3b8") + ";border:none;border-left:" + (on?"3px solid #f59e0b":"3px solid transparent") + ";padding:10px 12px;text-align:left;font-size:0.78rem;font-weight:800;cursor:pointer;text-transform:uppercase;'>" + c + "</button>";
      }).join("") + "</div>";

    var matchTxtFn = function(it) {
      return !filtroItem || it.nome.toLowerCase().indexOf(filtroItem) !== -1 || it.desc.toLowerCase().indexOf(filtroItem) !== -1;
    };

    var ativos = itensDb.filter(function(x) { return x.tier === "ATIVO" && matchTxtFn(x); });
    var completos = itensDb.filter(function(x) { return x.tier === "COMPLETO" && (filtroItem ? true : x.cats.indexOf(catAtiva) !== -1) && matchTxtFn(x); });
    var medios = itensDb.filter(function(x) { return x.tier === "MEDIO" && matchTxtFn(x); });
    var basicos = itensDb.filter(function(x) { return x.tier === "BASICO" && matchTxtFn(x); });

    var colCentroHtml = "<div style='flex:1;padding:12px;max-height:390px;overflow-y:auto;'>" +
      "<input type='text' id='inBuscaItemLoja' value='" + escHtml(filtroItem) + "' placeholder='Buscar item em todas as categorias...' style='width:100%;padding:7px 10px;background:#09111e;color:#fff;border:1px solid #334155;border-radius:5px;margin-bottom:12px;box-sizing:border-box;font-size:0.8rem;'>" +
      (catAtiva === "Botas" ? blocoItensTier("ATIVO / ENCANTAMENTOS", ativos, tagsInim) : "") +
      blocoItensTier(catAtiva === "Botas" ? "BOTAS APRIMORADAS" : "APRIMORADO(A) — " + catAtiva.toUpperCase(), completos, tagsInim) +
      blocoItensTier("TIER MÉDIO", medios, tagsInim) +
      blocoItensTier("BÁSICO / PREPARAÇÕES BÁSICAS", basicos, tagsInim) + "</div>";

    var colDirHtml = "<div style='width:245px;background:#09111e;border-left:1px solid #1e293b;padding:12px;color:#cbd5e1;font-size:0.8rem;flex-shrink:0;display:flex;flex-direction:column;justify-content:space-between;'>";
    if (itemInspecionado) {
      var fotoInsp = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(itemInspecionado.nome) : window.CAMADA_IMAGENS.fallback(itemInspecionado.nome);
      var abasDir = "<div style='display:flex;border-bottom:1px solid #1e293b;margin-bottom:10px;'>" +
        "<button type='button' data-aba-insp='desc' style='flex:1;background:transparent;border:none;border-bottom:" + (abaInsp==="desc"?"2px solid #f59e0b":"2px solid transparent") + ";color:" + (abaInsp==="desc"?"#f59e0b":"#64748b") + ";padding:6px;font-weight:800;cursor:pointer;font-size:0.75rem;'>≡ Descrição</button>" +
        "<button type='button' data-aba-insp='arvore' style='flex:1;background:transparent;border:none;border-bottom:" + (abaInsp==="arvore"?"2px solid #f59e0b":"2px solid transparent") + ";color:" + (abaInsp==="arvore"?"#f59e0b":"#64748b") + ";padding:6px;font-weight:800;cursor:pointer;font-size:0.75rem;'>⑃ Construção</button></div>";

      var conteudoInsp = "";
      if (abaInsp === "desc") {
        conteudoInsp = "<div style='display:flex;gap:10px;align-items:center;margin-bottom:8px;'>" +
          "<img src='" + fotoInsp + "' data-fb-nome='" + escHtml(itemInspecionado.nome) + "' style='width:46px;height:46px;border-radius:6px;border:1px solid #f59e0b;'>" +
          "<div><strong style='color:#fff;font-size:0.88rem;'>" + escHtml(itemInspecionado.nome) + "</strong><div style='color:#f59e0b;font-weight:800;'>" + escHtml(itemInspecionado.preco) + " ouro</div></div></div>" +
          "<div style='font-size:0.76rem;line-height:1.45;color:#cbd5e1;max-height:200px;overflow-y:auto;'>" + escHtml(itemInspecionado.desc) + "</div>";
      } else {
        var pecas = itemInspecionado.receita || [];
        var arvoreHtml = pecas.length ? pecas.map(function(nomePeca) {
          var objPeca = itensDb.find(function(x) { return x.nome.toLowerCase() === nomePeca.toLowerCase(); });
          var fotoPeca = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(nomePeca) : window.CAMADA_IMAGENS.fallback(nomePeca);
          var subPecas = (objPeca && objPeca.receita && objPeca.receita.length)
            ? "<div style='display:flex;gap:6px;justify-content:center;margin-top:4px;'>" + objPeca.receita.map(function(sub) {
                var fSub = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(sub) : window.CAMADA_IMAGENS.fallback(sub);
                return "<div data-insp-item='" + escHtml(sub) + "' title='" + escHtml(sub) + "' style='text-align:center;cursor:pointer;'><img src='" + fSub + "' data-fb-nome='" + escHtml(sub) + "' style='width:28px;height:28px;border-radius:4px;border:1px solid #475569;'></div>";
              }).join("") + "</div>"
            : "";

          return "<div style='background:#0f1b33;border:1px solid #1e293b;border-radius:6px;padding:6px;text-align:center;flex:1;min-width:85px;'>" +
            "<div data-insp-item='" + escHtml(nomePeca) + "' style='cursor:pointer;'>" +
              "<img src='" + fotoPeca + "' data-fb-nome='" + escHtml(nomePeca) + "' style='width:38px;height:38px;border-radius:5px;border:1px solid #f59e0b;display:block;margin:0 auto 2px;'>" +
              "<div style='font-size:0.68rem;color:#fff;font-weight:700;'>" + escHtml(nomePeca) + "</div>" +
              (objPeca ? "<div style='font-size:0.65rem;color:#f59e0b;'>" + objPeca.preco + "g</div>" : "") +
            "</div>" + subPecas + "</div>";
        }).join("") : "<div style='color:#64748b;text-align:center;padding:12px;'>Item básico (sem componentes anteriores).</div>";

        conteudoInsp = "<div style='text-align:center;margin-bottom:8px;'>" +
"" +
"" + escHtml(itemInspecionado.nome) + "" +
"ÁRVORE DE CONSTRUÇÃO:" +
"" + arvoreHtml + "";
}
colDirHtml += "" + abasDir + conteudoInsp + "" +
"+ Colocar na Prévia";
} else {
colDirHtml += "Selecione 1 item à esquerda
(Clique 1x para inspecionar ou 2x para equipar)";
}
colDirHtml += "";
var slotsHtml = "" +
"PRÉVIA DA ITEMIZAÇÃO" +
"";
for (var s = 0; s < 6; s++) {
var it = build[s];
if (it) {
var fotoS = window.CAMADA_IMAGENS_ITENS ? window.CAMADA_IMAGENS_ITENS.url(it.nome) : window.CAMADA_IMAGENS.fallback(it.nome);
slotsHtml += "" +
"";
} else {
slotsHtml += "" + (s + 1) + "";
}
}
slotsHtml += "";
var lojaCompletaHtml = "" +
"" + colEsqHtml + colCentroHtml + colDirHtml + "" + slotsHtml + "";
var barraInimigosHtml = "";
for (var i = 0; i < 5; i++) {
var e = inimigos[i];
if (e) {
barraInimigosHtml += "" +
"" +
"" + escHtml(e.champ.nome) + "" +
"" +
"<option value='normal'" + (e.state==="normal"?" selected":"") + ">Normal" +
"<option value='fed'" + (e.state==="fed"?" selected":"") + ">🔥 Feedado" +
"<option value='weak'" + (e.state==="weak"?" selected":"") + ">💤 Fraco" +
"";
} else {
barraInimigosHtml += "Inimigo " + (i + 1) + "";
}
}
barraInimigosHtml += "";
var selecaoMiniHtml = "" +
todosCampeoes.filter(function(c) { return c.nome.toLowerCase().indexOf(filtroInimigo) !== -1; }).map(function(c) {
var sel = inimigos.some(function(x) { return x.champ.nome === c.nome; });
return "" +
"" +
"" + escHtml(c.nome) + "";
}).join("") + "";
var alertas = [];
if (contar("mobilidade_burst") >= 1) alertas.push({ c: "#16a34a", bg: "#f0fdf4", t: "#14532d", h: "🛡️ Runa Recomendada: Osso Revestido", b: "Segura o burst inicial mesmo se sair atrás na rota. Respeite o tempo de recarga dela como janela." });
if (contar("controle_grupo") >= 2) alertas.push({ c: "#2563eb", bg: "#eff6ff", t: "#1e3a8a", h: "⛓️ Runa & Feitiço Anti-CC: Perseverança / Purificar", b: "O time inimigo acumula múltiplas fontes de Controle de Grupo." });
if (build.filter(function(x) { return x.tags.indexOf("salva_vidas") !== -1; }).length >= 2) alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "⛔ Erro: Passiva Salva-Vidas Duplicada", b: "Dois itens com Salva-Vidas não acumulam escudo." });
if (build[0] && build[0].tags.indexOf("gume") !== -1) alertas.push({ c: "#f59e0b", bg: "#fffbeb", t: "#78350f", h: "📉 Curva Ruim: Gume de 1º Item", b: "Deixe o Gume do Infinito para o 3º ou 4º slot após acumular crítico." });
if (tagsInim.indexOf("dano_real") !== -1 && build.some(function(x) { return x.tags.indexOf("danca_morte") !== -1; })) alertas.push({ c: "#dc2626", bg: "#fef2f2", t: "#7f1d1d", h: "💀 Dança da Morte vs Dano Real", b: "Dança da Morte não mitiga dano real. Prefira escudo (Sterak ou Arco-escudo)." });
var diagHtml = alertas.length
? alertas.map(function(a) { return "" + a.h + "
" + a.b + ""; }).join("")
: "Selecione os 5 inimigos abaixo da loja e monte sua prévia de itemização para receber os alertas.";
box.innerHTML =
"Loja de Itens (Wild Rift)" + avisoTxt + lojaCompletaHtml + "" +
"Time Inimigo (Selecione até 5 oponentes)" + barraInimigosHtml +
"" +
selecaoMiniHtml + "" +
"Runas & Diagnóstico Tático" + diagHtml + "";
if (window.CAMADA_RUNAS) window.CAMADA_RUNAS.renderizar("boxRunasCamada", tagsInim);
vincularEventos(box, campeaoAtual, todosCampeoes);
}
function vincularEventos(box, campeaoAtual, todosCampeoes) {
box.querySelectorAll("img[data-fb-nome]").forEach(function(img) {
img.onerror = function() { this.onerror = null; this.src = window.CAMADA_IMAGENS.fallback(this.getAttribute("data-fb-nome")); };
});
box.querySelectorAll("[data-aba-insp]").forEach(function(el) {
el.onclick = function() { abaInsp = this.getAttribute("data-aba-insp"); renderizar(campeaoAtual, todosCampeoes); };
});
box.querySelectorAll("[data-cat-loja]").forEach(function(el) {
el.onclick = function() { catAtiva = this.getAttribute("data-cat-loja"); renderizar(campeaoAtual, todosCampeoes); };
});
box.querySelectorAll("[data-insp-item]").forEach(function(el) {
el.onclick = function() {
var nome = this.getAttribute("data-insp-item");
var it = window.CAMADA_ITENS.itens().find(function(x) { return x.nome.toLowerCase() === nome.toLowerCase(); });
if (it) { itemInspecionado = it; renderizar(campeaoAtual, todosCampeoes); }
};
el.ondblclick = function() {
if (build.length >= 6) return;
var nome = this.getAttribute("data-add-item");
var it = window.CAMADA_ITENS.itens().find(function(x) { return x.nome === nome; });
if (it) { build.push(it); renderizar(campeaoAtual, todosCampeoes); }
};
});
var btnEq = box.querySelector("[data-equip-insp]");
if (btnEq) btnEq.onclick = function() {
if (itemInspecionado && build.length < 6) { build.push(itemInspecionado); renderizar(campeaoAtual, todosCampeoes); }
};
box.querySelectorAll("[data-rem-item]").forEach(function(el) {
el.onclick = function() { build.splice(Number(this.getAttribute("data-rem-item")), 1); renderizar(campeaoAtual, todosCampeoes); };
});
box.querySelectorAll("[data-tog-inim]").forEach(function(el) {
el.onclick = function() {
var nome = this.getAttribute("data-tog-inim");
var idx = inimigos.findIndex(function(x) { return x.champ.nome === nome; });
if (idx > -1) inimigos.splice(idx, 1);
else if (inimigos.length < 5) {
var c = todosCampeoes.find(function(x) { return x.nome === nome; });
if (c) inimigos.push({ champ: c, state: "normal" });
}
renderizar(campeaoAtual, todosCampeoes);
};
});
box.querySelectorAll("[data-rem-inim]").forEach(function(el) {
el.onclick = function() { inimigos.splice(Number(this.getAttribute("data-rem-inim")), 1); renderizar(campeaoAtual, todosCampeoes); };
});
box.querySelectorAll("[data-est-inim]").forEach(function(el) {
el.onchange = function() { inimigos[Number(this.getAttribute("data-est-inim"))].state = this.value; renderizar(campeaoAtual, todosCampeoes); };
});
var bi = document.getElementById("inBuscaItemLoja");
if (bi) bi.oninput = function(ev) { filtroItem = ev.target.value.toLowerCase(); renderizar(campeaoAtual, todosCampeoes); var n = document.getElementById("inBuscaItemLoja"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
var be = document.getElementById("inBuscaInimLoja");
if (be) be.oninput = function(ev) { filtroInimigo = ev.target.value.toLowerCase(); renderizar(campeaoAtual, todosCampeoes); var n = document.getElementById("inBuscaInimLoja"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
var up = document.getElementById("inItensLocal");
if (up) up.onchange = function(ev) {
var f = ev.target.files[0];
if (!f) return;
var rd = new FileReader();
rd.onload = function(e) { window.CAMADA_ITENS.carregarManual(e.target.result); renderizar(campeaoAtual, todosCampeoes); };
rd.readAsText(f, "UTF-8");
};
}
return { renderizar: renderizar };
})();
