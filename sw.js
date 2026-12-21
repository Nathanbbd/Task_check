// Garde l'appli disponible hors ligne. Change la version pour forcer une mise à jour du cache.
const CACHE = 'pilote-v2';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co') || url.hostname.endsWith('supabase.in')) return; // jamais de cache pour les données
  const save = res => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
  if (url.origin === location.origin) {
    // Réseau d'abord : tu as toujours la dernière version, le cache sert hors ligne.
    e.respondWith(fetch(req).then(save).catch(() => caches.match(req).then(m => m || caches.match('index.html'))));
  } else if (/jsdelivr\.net|googleapis\.com|gstatic\.com/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(save)));
  }
});
