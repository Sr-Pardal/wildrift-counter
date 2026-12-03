window.CAMADA_IMAGENS = (function() {
  var wikiHost = ["https://wiki", "leagueoflegends", "com"].join(".");
  var EXCECOES = { "Bardo": "Bard", "Nunu e Willump": "Nunu" };
  var DB_NAME = "RiftTacticsImagensDB";
  var STORE_NAME = "fotos";
  var db = null;
  var CACHE_MEMORIA = {};
  var filaColeta = [];
  var coletando = 0;

  // Abre o banco de dados local do navegador
  var req = indexedDB.open(DB_NAME, 1);
  req.onupgradeneeded = function(e) {
    e.target.result.createObjectStore(STORE_NAME);
  };
  req.onsuccess = function(e) {
    db = e.target.result;
    // Se ja houver imagens na tela esperando, processa agora
    iniciarColeta();
  };

  function urlWiki(nome) {
    var base = (EXCECOES[nome] || nome).replace(/ /g, "_");
    return wikiHost + "/en-us/Special:FilePath/" + encodeURIComponent(base + "_OriginalSquare_WR.png");
  }

  function gerarFallback(nome) {
    var ini = nome.slice(0, 2).toUpperCase();
    var svg = "<svg xmlns='http://w3.org' width='128' height='128'><rect width='128' height='128' fill='#1e293b'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#f59e0b' font-family='sans-serif' font-size='42' font-weight='bold'>" + ini + "</text></svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function salvarNoBanco(nome, blob) {
    var blobUrl = URL.createObjectURL(blob);
    CACHE_MEMORIA[nome] = blobUrl;
    atualizarImagensNaTela(nome, blobUrl);

    if (!db) return;
    try {
      var tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(blob, nome);
    } catch (e) {}
  }

  function atualizarImagensNaTela(nome, url) {
    var imgs = document.querySelectorAll("img[data-champ='" + nome.replace(/'/g, "\\'") + "']");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].src = url;
    }
  }

  function iniciarColeta() {
    if (coletando >= 2 || filaColeta.length === 0) return;

    var nome = filaColeta.shift();
    if (CACHE_MEMORIA[nome]) {
      iniciarColeta();
      return;
    }

    // Verifica primeiro se ja existe salvo no IndexedDB
    if (db) {
      var tx = db.transaction(STORE_NAME, "readonly");
      var getReq = tx.objectStore(STORE_NAME).get(nome);
      getReq.onsuccess = function() {
        if (getReq.result) {
          var blobUrl = URL.createObjectURL(getReq.result);
          CACHE_MEMORIA[nome] = blobUrl;
          atualizarImagensNaTela(nome, blobUrl);
          iniciarColeta();
        } else {
          baixarDaRede(nome);
        }
      };
      getReq.onerror = function() { baixarDaRede(nome); };
    } else {
      baixarDaRede(nome);
    }
  }

  function baixarDaRede(nome) {
    coletando++;
    fetch(urlWiki(nome))
      .then(function(r) {
        if (!r.ok) throw new Error("429");
        return r.blob();
      })
      .then(function(blob) {
        salvarNoBanco(nome, blob);
        coletando--;
        setTimeout(iniciarColeta, 350);
      })
      .catch(function() {
        coletando--;
        // Se deu 429, devolve para o fim da fila e aguarda 2s
        filaColeta.push(nome);
        setTimeout(iniciarColeta, 2000);
      });
  }

  function enfileirar(img, nome) {
    img.setAttribute("data-champ", nome);
    if (CACHE_MEMORIA[nome]) {
      img.src = CACHE_MEMORIA[nome];
      return;
    }
    img.src = gerarFallback(nome);
    if (filaColeta.indexOf(nome) === -1) {
      // Coloca os visiveis no inicio da fila (prioridade)
      filaColeta.unshift(nome);
    }
    iniciarColeta();
  }

  function coletarTodosEmSegundoPlano(listaCampeoes) {
    listaCampeoes.forEach(function(c) {
      if (!CACHE_MEMORIA[c.nome] && filaColeta.indexOf(c.nome) === -1) {
        filaColeta.push(c.nome);
      }
    });
    iniciarColeta();
  }

  return {
    url: function(nome) { return CACHE_MEMORIA[nome] || urlWiki(nome); },
    fallback: gerarFallback,
    enfileirar: enfileirar,
    coletarTodos: coletarTodosEmSegundoPlano,
    limparFila: function() {}
  };
})();


