window.CAMADA_ITENS = (function() {
  var LISTA_ITENS = [];

  var EN_PARA_PT = {
    "Infinity Orb": "Orbe do Infinito",
    "Oceanid's Trident": "Tridente da Oceânide",
    "Dawnshroud": "Manto da Aurora",
    "Harmonic Echo": "Eco Harmônico",
    "Yordle Trap": "Armadilha de Yordle",
    "Amaranth's Twinguard": "Duplaguarda de Amaranto",
    "Searing Crown": "Coroa Calcinante",
    "Boots of Dynamism": "Botas do Dinamismo",
    "Boots of Mana": "Botas de Mana",
    "Plated Steelcaps": "Botas Galvanizadas de Aço",
    "Mercury's Treads": "Passos de Mercúrio",
    "Ionian Boots of Lucidity": "Botas Ionianas da Lucidez",
    "Berserker's Greaves": "Grevas do Berserker",
    "Gluttonous Greaves": "Grevás Vorazes",
    "Boots of Speed": "Botas da Velocidade",
    "Demonhunter Darts": "Dardos de Caça-Demônios",
    "Magnetic Blaster": "Hexótica C44",
    "Glacial Shroud": "Proteção Glacial",
    "Ring of Revelation": "Anel da Revelação",
    "Jaurim's Fist": "Punho de Jaurim",
    "Mantle of the Twelfth Hour": "Manto da Meia-noite",
    "Navori Quickblades": "Adagas Rápidas Navori",
    "Sunfire Aegis": "Égide de Fogo Solar",
    "Imperial Mandate": "Mandato Imperial",
    "Staff of Flowing Water": "Cajado Aquafluxo",
    "Zeke's Convergence": "Convergência de Zeke",
    "Ardent Censer": "Turíbulo Ardente",
    "Shurelya's Battlesong": "Hino Bélico de Shurelya",
    "Thornmail": "Armadura de Espinhos",
    "Rabadon's Deathcap": "Capuz da Morte de Rabadon",
    "Infinity Edge": "Gume do Infinito",
    "Blade of the Ruined King": "Espada do Rei Destruído",
    "Trinity Force": "Força da Trindade",
    "Black Cleaver": "Cutelo Negro",
    "Guardian Angel": "Anjo Guardião",
    "Mortal Reminder": "Lembrete Mortal",
    "Morellonomicon": "Morellonomicon",
    "Serpent's Fang": "Presa da Serpente",
    "Wit's End": "Limite da Razão",
    "Death's Dance": "Dança da Morte",
    "Sterak's Gage": "Sinal de Sterak",
    "Frozen Heart": "Coração Congelado",
    "Heartsteel": "Coração de Aço",
    "Spirit Visage": "Semblante Espiritual",
    "Force of Nature": "Força da Natureza",
    "Randuin's Omen": "Presságio de Randuin",
    "Liandry's Torment": "Tormento de Liandry",
    "Riftmaker": "Criafendas",
    "Nashor's Tooth": "Dente de Na'Shor",
    "Lich Bane": "Perdição de Lich",
    "Void Staff": "Cajado do Vazio",
    "Bloodthirster": "Sedenta por Sangue",
    "The Collector": "A Coletora",
    "Essence Reaver": "Colhedor de Essência",
    "Rapid Firecannon": "Canhão Fumegante",
    "Phantom Dancer": "Dançarina Fantasma",
    "Runaan's Hurricane": "Furacão de Runaan",
    "Immortal Shieldbow": "Arco-Escudo Imortal",
    "Duskblade of Draktharr": "Crepúsculo de Draktharr",
    "Youmuu's Ghostblade": "Lâmina Fantasma de Youmuu",
    "Edge of Night": "Limiar da Noite",
    "Serylda's Grudge": "Rancor de Serylda",
    "Locket Enchant": "Medalhão dos Solari de Ferro",
    "Gargoyle Enchant": "Placa Gargolítica",
    "Stasis Enchant": "Estase",
    "Redemption Enchant": "Redenção",
    "Protobelt Enchant": "Protocentro",
    "Quicksilver Enchant": "Mercúrio",
    "Teleport Enchant": "Teleporte"
  };

  function carregarDoBancoNovo() {
    var db = window.DADOS_WR_ITENS || {};
    var lista = [];

    Object.keys(db).forEach(function(nomeEn) {
      var obj = db[nomeEn];
      if (!obj || !obj.texto) return;
      var grupo = (obj.grupo || "").toLowerCase();
      if (grupo.indexOf("removed") !== -1 || grupo.indexOf("trinket") !== -1 || grupo.indexOf("special") !== -1) return;

      var nomePt = EN_PARA_PT[nomeEn] || nomeEn;
      var txt = obj.texto;
      var matchPreco = txt.match(/\b(\d{3,4})\b/);
      var preco = matchPreco ? matchPreco[1] : "0";

      var tier = "COMPLETO";
      if (grupo.indexOf("basic") !== -1) tier = "BASICO";
      else if (grupo.indexOf("mid") !== -1) tier = "MEDIO";

      var low = txt.toLowerCase();
      var cats = [];
      if (grupo.indexOf("boot") !== -1 || nomeEn.toLowerCase().indexOf("enchant") !== -1) cats.push("Botas");
      else {
        if (low.indexOf("attack damage") !== -1 || low.indexOf("attack speed") !== -1) cats.push("Lutador", "Atirador");
        if (low.indexOf("armor penetration") !== -1) cats.push("Assassino");
        if (low.indexOf("ability power") !== -1 || low.indexOf("magic penetration") !== -1) cats.push("Mágico");
        if (low.indexOf("armor") !== -1 || low.indexOf("magic resistance") !== -1 || low.indexOf("max health") !== -1) cats.push("Defesa");
        if (low.indexOf("heal and shield") !== -1 || low.indexOf("ability haste") !== -1 || low.indexOf("mana") !== -1) cats.push("Suporte");
        if (cats.length === 0) cats.push("Lutador");
      }

      var tags = [];
      if (low.indexOf("lifeline") !== -1) tags.push("salva_vidas");
      if (low.indexOf("shield") !== -1) tags.push("escudo");
      if (low.indexOf("grievous wounds") !== -1) tags.push("corta_cura");
      if (low.indexOf("magic resistance") !== -1) tags.push("mr");
      if (low.indexOf("armor") !== -1 && low.indexOf("penetration") === -1) tags.push("armadura");
      if (low.indexOf("tenacity") !== -1) tags.push("tenacidade");
      if (low.indexOf("armor penetration") !== -1) tags.push("penetracao_armadura");
      if (low.indexOf("magic penetration") !== -1) tags.push("penetracao_magica");
      if (low.indexOf("reduce shields") !== -1 || nomeEn === "Oceanid's Trident" || nomeEn === "Serpent's Fang") tags.push("quebra_escudo");
      if (low.indexOf("critical") !== -1) tags.push("critico");
      if (low.indexOf("ability power") !== -1) tags.push("ap");
      if (low.indexOf("attack damage") !== -1) tags.push("ad");

      lista.push({
        nome: nomePt,
        preco: preco,
        cats: cats.join(", "),
        tier: tier,
        receita: [],
        tags: tags,
        desc: txt.replace(/\n+/g, " | ")
      });
    });

    LISTA_ITENS = lista;
  }

  carregarDoBancoNovo();

  return {
    itens: function() { if (!LISTA_ITENS.length) carregarDoBancoNovo(); return LISTA_ITENS; },
    arvoresRunas: function() { return {}; },
    feiticos: function() { return []; },
    carregarManual: function() { carregarDoBancoNovo(); }
  };
})();
