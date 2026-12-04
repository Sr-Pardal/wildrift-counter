window.CAMADA_ITENS = (function() {
  var LISTA_ITENS = [];

  function executarRaioX() {
    var db = window.DADOS_WR_ITENS || {};
    var lista = [];

    Object.keys(db).forEach(function(nomeItem) {
      var obj = db[nomeItem];
      if (!obj || !obj.texto) return;

      var grupo = (obj.grupo || "").toLowerCase();
      // Ignora itens removidos, sentinelas e modos especiais
      if (grupo.indexOf("removed") !== -1 || grupo.indexOf("trinket") !== -1 || grupo.indexOf("special") !== -1) return;

      var txt = obj.texto;
      var low = txt.toLowerCase();

      // 1. Extrai o preco automatico
      var matchPreco = txt.match(/\b(\d{3,4})\b/);
      var preco = matchPreco ? matchPreco[1] : "0";

      // 2. Define o Tier pela pasta de origem
      var tier = "COMPLETO";
      if (grupo.indexOf("basic") !== -1) tier = "BASICO";
      else if (grupo.indexOf("mid") !== -1) tier = "MEDIO";

      // 3. Raio-X de Categorias pelos atributos reais do item
      var cats = [];
      if (grupo.indexOf("boot") !== -1 || nomeItem.toLowerCase().indexOf("enchant") !== -1) {
        cats.push("Botas");
      } else {
        var temAD = low.indexOf("attack damage") !== -1;
        var temAS = low.indexOf("attack speed") !== -1;
        var temCrit = low.indexOf("critical") !== -1;
        var temLetal = low.indexOf("armor penetration") !== -1;
        var temAP = low.indexOf("ability power") !== -1 || low.indexOf("magic penetration") !== -1;
        var temDef = low.indexOf("armor") !== -1 && low.indexOf("penetration") === -1 || low.indexOf("magic resistance") !== -1 || low.indexOf("max health") !== -1;
        var temSup = low.indexOf("heal and shield") !== -1 || low.indexOf("base mana regen") !== -1 || low.indexOf("ally") !== -1 || low.indexOf("allies") !== -1;

        if (temAD && (temDef || low.indexOf("omnivamp") !== -1 || low.indexOf("ability haste") !== -1)) cats.push("Lutador");
        if (temLetal || (temAD && !temDef && !temCrit && !temAS)) cats.push("Assassino");
        if (temCrit || temAS || (temAD && low.indexOf("physical vamp") !== -1)) cats.push("Atirador");
        if (temAP) cats.push("Mágico");
        if (temDef && !temAP && !temCrit) cats.push("Defesa");
        if (temSup) cats.push("Suporte");

        if (cats.length === 0) cats.push("Lutador");
      }

      // 4. Raio-X de Tags Taticas para o Julgamento Final
      var tags = [];
      if (low.indexOf("lifeline") !== -1) tags.push("salva_vidas");
      if (low.indexOf("shield") !== -1) tags.push("escudo");
      if (low.indexOf("grievous wounds") !== -1) tags.push("corta_cura");
      if (low.indexOf("magic resistance") !== -1) tags.push("mr");
      if (low.indexOf("armor") !== -1 && low.indexOf("penetration") === -1) tags.push("armadura");
      if (low.indexOf("tenacity") !== -1) tags.push("tenacidade");
      if (low.indexOf("armor penetration") !== -1) tags.push("penetracao_armadura");
      if (low.indexOf("magic penetration") !== -1) tags.push("penetracao_magica");
      if (low.indexOf("reduce shields") !== -1 || low.indexOf("shield reaver") !== -1) tags.push("quebra_escudo");
      if (low.indexOf("critical") !== -1) tags.push("critico");
      if (low.indexOf("ability power") !== -1) tags.push("ap");
      if (low.indexOf("attack damage") !== -1) tags.push("ad");
      if (nomeItem === "Infinity Edge") tags.push("gume");
      if (nomeItem === "Rabadon's Deathcap") tags.push("rabadon");
      if (nomeItem === "Death's Dance") tags.push("danca_morte");

      lista.push({
        nome: nomeItem,
        preco: preco,
        cats: cats.join(", "),
        tier: tier,
        receita: [],
        tags: tags,
        imgLocal: obj.img || "",
        desc: txt.replace(/\n+/g, " | ")
      });
    });

    LISTA_ITENS = lista;
  }

  executarRaioX();

  return {
    itens: function() { if (!LISTA_ITENS.length) executarRaioX(); return LISTA_ITENS; },
    arvoresRunas: function() { return {}; },
    feiticos: function() { return []; },
    carregarManual: function() { executarRaioX(); }
  };
})();
