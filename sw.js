const CACHE_NAME = "rifttactics-imagens-v1";

self.addEventListener("install", function(event) {
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(clients.claim());
});

self.addEventListener("fetch", function(event) {
  const url = event.request.url;

  // Intercepta apenas requisicoes de imagens (da Wiki ou CommunityDragon)
  if (event.request.destination === "image" || url.includes("OriginalSquare_WR") || url.includes("champion-icons")) {
    event.respondWith(
      caches.open(CACHE_NAME).then(function(cache) {
        return cache.match(event.request).then(function(respostaSalva) {
          // 1. Se a imagem ja esta salva no dispositivo, entrega na hora sem baixar de novo
          if (respostaSalva) {
            return respostaSalva;
          }

          // 2. Se ainda nao esta salva, baixa uma vez e guarda no cache permanente
          return fetch(event.request).then(function(respostaRede) {
            if (respostaRede && (respostaRede.status === 200 || respostaRede.type === "opaque")) {
              cache.put(event.request, respostaRede.clone());
            }
            return respostaRede;
          });
        });
      })
    );
  }
});
