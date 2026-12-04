Run Wiki Wild Rift F12 console

(async function() {
  const API = "/en-us/api.php";
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  async function apiGet(params) {
    const qs = new URLSearchParams({ ...params, format: "json" });
    const r = await fetch(API + "?" + qs.toString());
    return await r.json();
  }

  async function pegarUrls(arquivos) {
    const mapa = {};
    for (let i = 0; i < arquivos.length; i += 40) {
      const lote = arquivos.slice(i, i + 40).map((f) => "File:" + f).join("|");
      const res = await apiGet({ action: "query", titles: lote, prop: "imageinfo", iiprop: "url" });
      const pages = (res.query && res.query.pages) || {};
      Object.values(pages).forEach((p) => {
        const titulo = (p.title || "").replace("File:", "").replace(/\s+/g, "_");
        if (p.imageinfo && p.imageinfo[0]) mapa[titulo] = p.imageinfo[0].url;
      });
      await esperar(400);
    }
    return mapa;
  }

  function baixarJson(nomeArq, dados) {
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nomeArq;
    a.click();
  }

  console.log("1/4 Coletando Campeões...");
  const pChamp = await apiGet({ action: "parse", page: "WR:Champion", prop: "images" });
  const imgsChamp = (pChamp.parse.images || []).filter((x) => x.endsWith("_OriginalSquare_WR.png"));
  const urlsChamp = await pegarUrls(imgsChamp);
  const campeoes = imgsChamp.sort().map((fn) => {
    const nome = fn.replace("_OriginalSquare_WR.png", "").replace(/_/g, " ");
    return { id: nome, nome, img: urlsChamp[fn] || "" };
  });
  baixarJson("campeoes.json", campeoes);
  await esperar(500);

  console.log("2/4 Coletando Itens...");
  const pItem = await apiGet({ action: "parse", page: "WR:Item", prop: "images" });
  const imgsItem = (pItem.parse.images || []).filter((x) => x.endsWith("_WR_item.png") && !x.includes("(Ruin)") && !x.includes("(Light)"));
  const urlsItem = await pegarUrls(imgsItem);
  const itens = imgsItem.sort().map((fn) => {
    const nome = fn.replace("_WR_item.png", "").replace(/_/g, " ");
    return { id: nome, nome, img: urlsItem[fn] || "" };
  });
  baixarJson("itens.json", itens);
  await esperar(500);

  console.log("3/4 Coletando Runas...");
  const pRune = await apiGet({ action: "parse", page: "WR:Rune", prop: "images" });
  const imgsRune = (pRune.parse.images || []).filter((x) => x.endsWith("_WR_rune.png"));
  const urlsRune = await pegarUrls(imgsRune);
  const runas = imgsRune.sort().map((fn) => {
    const nome = fn.replace("_WR_rune.png", "").replace(/_/g, " ");
    return { id: nome, nome, img: urlsRune[fn] || "" };
  });
  baixarJson("runas.json", runas);
  await esperar(500);

  console.log("4/4 Coletando Feitiços...");
  const pSpell = await apiGet({ action: "parse", page: "WR:Spell", prop: "images" });
  const imgsSpell = (pSpell.parse.images || []).filter((x) => x.endsWith("_WR.png") && !x.startsWith("Wild_Rift"));
  const urlsSpell = await pegarUrls(imgsSpell);
  const spells = imgsSpell.sort().map((fn) => {
    const nome = fn.replace("_WR.png", "").replace(/_/g, " ");
    return { id: nome, nome, img: urlsSpell[fn] || "" };
  });
  baixarJson("spells.json", spells);

  console.log(`✅ CONCLUÍDO! Campeões: ${campeoes.length} | Itens: ${itens.length} | Runas: ${runas.length} | Feitiços: ${spells.length}`);
})();
