import os, json, time, urllib.request, urllib.parse

os.makedirs("dados", exist_ok=True)
API = "https://leagueoflegends.com"
HEADERS = {"User-Agent": "WildRiftCounterBot/1.0 (https://github.com)"}

def get_json(params):
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

def parse_page(page):
    res = get_json({"action": "parse", "page": page, "prop": "text|images", "format": "json"})
    return res.get("parse", {})

def get_image_urls(filenames):
    urls = {}
    for i in range(0, len(filenames), 40):
        batch = ["File:" + f for f in filenames[i:i+40]]
        res = get_json({
            "action": "query",
            "titles": "|".join(batch),
            "prop": "imageinfo",
            "iiprop": "url",
            "format": "json"
        })
        pages = res.get("query", {}).get("pages", {})
        for p in pages.values():
            title = p.get("title", "").replace("File:", "").replace(" ", "_")
            ii = p.get("imageinfo", [])
            if ii:
                urls[title] = ii[0].get("url", "")
        time.sleep(1.2)
    return urls

print("1. Coletando Campeoes (WR:Champion)...")
champ_data = parse_page("WR:Champion")
champ_imgs = [im for im in champ_data.get("images", []) if im.endswith("_OriginalSquare_WR.png")]
champ_urls = get_image_urls(champ_imgs)

campeoes = []
for fn in sorted(champ_imgs):
    nome = fn.replace("_OriginalSquare_WR.png", "").replace("_", " ")
    campeoes.append({"id": nome, "nome": nome, "img": champ_urls.get(fn, "")})

with open("dados/campeoes.json", "w", encoding="utf-8") as f:
    json.dump(campeoes, f, ensure_ascii=False, indent=2)

print("2. Coletando Itens (WR:Item)...")
item_data = parse_page("WR:Item")
item_imgs = [im for im in item_data.get("images", []) if im.endswith("_WR_item.png")]
item_urls = get_image_urls(item_imgs)

itens = []
for fn in sorted(item_imgs):
    nome = fn.replace("_WR_item.png", "").replace("_", " ")
    if "(Ruin)" in nome or "(Light)" in nome:
        continue
    itens.append({"id": nome, "nome": nome, "img": item_urls.get(fn, "")})

with open("dados/itens.json", "w", encoding="utf-8") as f:
    json.dump(itens, f, ensure_ascii=False, indent=2)

print("3. Coletando Runas (WR:Rune)...")
rune_data = parse_page("WR:Rune")
rune_imgs = [im for im in rune_data.get("images", []) if im.endswith("_WR_rune.png")]
rune_urls = get_image_urls(rune_imgs)

runas = []
for fn in sorted(rune_imgs):
    nome = fn.replace("_WR_rune.png", "").replace("_", " ")
    runas.append({"id": nome, "nome": nome, "img": rune_urls.get(fn, "")})

with open("dados/runas.json", "w", encoding="utf-8") as f:
    json.dump(runas, f, ensure_ascii=False, indent=2)

print("4. Coletando Feiticos (WR:Spell)...")
spell_data = parse_page("WR:Spell")
spell_imgs = [im for im in spell_data.get("images", []) if im.endswith("_WR.png") and not im.startswith("Wild_Rift")]
spell_urls = get_image_urls(spell_imgs)

spells = []
for fn in sorted(spell_imgs):
    nome = fn.replace("_WR.png", "").replace("_", " ")
    spells.append({"id": nome, "nome": nome, "img": spell_urls.get(fn, "")})

with open("dados/spells.json", "w", encoding="utf-8") as f:
    json.dump(spells, f, ensure_ascii=False, indent=2)

print(f"Concluido! Campeoes: {len(campeoes)}, Itens: {len(itens)}, Runas: {len(runas)}, Feiticos: {len(spells)}")
