// PatrolHQ marketing demo: keeps the demo page out of the live app's offline copy. Caches nothing.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
