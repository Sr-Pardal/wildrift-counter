window.CAMADA_TAGS = (function() {
  function analisarCampeao(campeao, tagsRiot) {
    var tags = (tagsRiot || []).slice();
    var nome = campeao.nome;
    var textoSkills = (campeao.skills || []).map(function(s) { return s.descricao; }).join(" ").toLowerCase();

    function add(t) { if (tags.indexOf(t) === -1) tags.push(t); }

    // 1. Dano Real / Vida Maxima
    if (textoSkills.indexOf("dano verdadeiro") !== -1 || textoSkills.indexOf("[verdadeiro]") !== -1) add("dano_real");
    if (textoSkills.indexOf("vida máxima") !== -1) add("dano_vida_max");

    // 2. Cura e Regeneracao real (filtra passivas irrelevantes de suporte tanque)
    var curadoresReais = ["Aatrox", "Soraka", "Vlad", "Warwick", "Olaf", "Sylas", "Dr. Mundo", "Swain", "Fiora", "Irelia", "Red Kayn", "Kayn", "Nami", "Sona", "Yuumi", "Milio", "Seraphine", "Briar", "Renekton", "Darius", "Nasus", "Trundle", "Master Yi", "Hecarim", "Zac"];
    if (curadoresReais.indexOf(nome) !== -1 || textoSkills.indexOf("vampirismo") !== -1 || textoSkills.indexOf("feridas dolorosas") !== -1) {
      add("cura_alta");
    }

    // 3. Escudos fortes (para recomendar Presa da Serpente)
    var escudosReais = ["Lulu", "Karma", "Janna", "Lux", "Sett", "Shen", "Morgana", "Seraphine", "Orianna", "Lee Sin", "Riven", "Mordekaiser", "Sion", "Nautilus", "Thresh", "Rakan", "Yone", "Yasuo", "Viktor", "Annie", "Camille", "Urgot", "K'Sante", "Vi", "Jarvan IV", "Diana", "Ekko"];
    if (escudosReais.indexOf(nome) !== -1) add("escudo");

    // 4. Critico / Velocidade de Ataque
    if (textoSkills.indexOf("crítico") !== -1 || ["Jinx", "Caitlyn", "Draven", "Tristana", "Vayne", "Xayah", "Sivir", "Twitch", "Ashe", "Yasuo", "Yone", "Tryndamere", "Master Yi", "Nil", "Nilah", "Samira", "Lucian", "Zeri", "Yunara"].indexOf(nome) !== -1) {
      add("critico");
    }

    // 5. Burst / Mobilidade (para recomendar Osso Revestido e Salva-Vidas)
    if (textoSkills.indexOf("[mobilidade]") !== -1 || textoSkills.indexOf("invisível") !== -1 || textoSkills.indexOf("camuflad") !== -1) {
      add("mobilidade_burst");
    }

    // 6. Controle de Grupo pesado (para recomendar Perseveranca / Purificar)
    if (textoSkills.indexOf("atordoa") !== -1 || textoSkills.indexOf("enraíza") !== -1 || textoSkills.indexOf("arremessa ao ar") !== -1 || textoSkills.indexOf("suprim") !== -1 || textoSkills.indexOf("encanta") !== -1 || textoSkills.indexOf("provoca") !== -1) {
      add("controle_grupo");
    }

    // 7. Regras unicas de mecanica
    if (nome === "Rammus") add("dano_magico_por_armadura");
    if (nome === "Ashe") add("ult_dano_magico");
    if (nome === "Trundle") add("rouba_status");

    return tags;
  }

  return { analisar: analisarCampeao };
})();
