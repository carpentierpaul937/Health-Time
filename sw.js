/* Service worker : l'application fonctionne hors connexion.
   Pensez à changer VERSION à chaque mise à jour des fichiers. */
const VERSION = "ht-v8";
const SHELL = ["./", "index.html", "fig.js", "recettes.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const same = new URL(e.request.url).origin === location.origin;
  // Réseau d'abord, sans le cache du navigateur pour nos fichiers : les mises à jour arrivent dès l'ouverture.
  // Hors connexion : la copie enregistrée.
  e.respondWith(
    fetch(same ? new Request(e.request, { cache: "no-cache" }) : e.request).then(r => {
      if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match("index.html")))
  );
});
