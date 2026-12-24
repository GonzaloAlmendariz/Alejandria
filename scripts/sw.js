/* Guarda la app entera en el iPad. El avance no pasa por aquí: vive en IndexedDB. */
/* global VERSION, ARCHIVOS */

async function guarda() {
  const nueva = await caches.open(VERSION);
  const faltan = [...ARCHIVOS];
  let van = 0;
  const cuenta = async () => { van += 1; for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage({ van, de: ARCHIVOS.length }); };
  const una = async (a) => {
    if (a.startsWith("assets/")) { // su nombre cambia con su contenido: si ya está, sirve
      const ya = await caches.match(new URL(a, self.registration.scope));
      if (ya) return nueva.put(new URL(a, self.registration.scope), ya);
    }
    const r = await fetch(new URL(a, self.registration.scope), { cache: "reload" });
    if (!r.ok) throw new Error(`${a}: ${r.status}`);
    return nueva.put(new URL(a, self.registration.scope), r);
  };
  // De seis en seis. Si se corta, la próxima vez sigue con lo que falte.
  await Promise.all(Array.from({ length: 6 }, async () => { while (faltan.length) { await una(faltan.pop()); void cuenta(); } }));
}

self.addEventListener("install", (e) => e.waitUntil(guarda()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const c of await caches.keys()) if (c.startsWith("alejandria-") && c !== VERSION) await caches.delete(c);
  await self.clients.claim();
})()));
self.addEventListener("message", (e) => { if (e.data === "cambia") void self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  const pide = e.request.mode === "navigate" ? new URL("index.html", self.registration.scope) : e.request;
  e.respondWith(caches.open(VERSION).then((c) => c.match(pide, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
