// Stage 0 / D-11 service worker: shows pushed notifications and logs them for the page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

async function logEvent(entry) {
  const cache = await caches.open("push-log");
  const res = await cache.match("log");
  const log = res ? await res.json() : [];
  log.unshift(entry);
  await cache.put("log", new Response(JSON.stringify(log.slice(0, 50))));
}

self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data && event.data.text() }; }
  const receivedAt = new Date().toISOString();
  event.waitUntil(Promise.all([
    self.registration.showNotification(data.title || "Assistant", {
      body: data.body || "Test notification",
      tag: data.tag,
      icon: "icon-192.png",
      badge: "icon-192.png",
      data: { url: data.url || "./", sentAt: data.sentAt, receivedAt },
    }),
    logEvent({ type: "received", sentAt: data.sentAt || null, receivedAt }),
    self.navigator.setAppBadge ? self.navigator.setAppBadge(1).catch(() => {}) : null,
  ]));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || "./", self.registration.scope).href;
  event.waitUntil((async () => {
    await logEvent({ type: "tapped", sentAt: event.notification.data?.sentAt || null, at: new Date().toISOString() });
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) { if ("focus" in w) { await w.navigate(url).catch(() => {}); return w.focus(); } }
    return self.clients.openWindow(url);
  })());
});
