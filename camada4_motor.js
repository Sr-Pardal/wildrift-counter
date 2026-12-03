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
