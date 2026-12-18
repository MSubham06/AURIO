const APP_CACHE = 'aurio-app-shell-v4';
const AUDIO_CACHE = 'aurio-offline-tracks-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './tracks.json',
  './assets/aurio-mark.png',
  './assets/icon-dark-192.png',
  './assets/icon-dark-512.png',
  './Golden%20Audio%20A%20Logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) =>
      Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== APP_CACHE && k !== AUDIO_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

async function handleCachedAudio(request) {
  const cleanUrl = new URL(request.url);
  cleanUrl.search = '';
  const cacheKey = cleanUrl.href;

  const cache = await caches.open(AUDIO_CACHE);
  const cachedResponse = await cache.match(cacheKey);

  if (!cachedResponse) {
    return fetch(request);
  }

  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) {
    const headers = new Headers(cachedResponse.headers);
    if (!headers.has('Accept-Ranges')) headers.set('Accept-Ranges', 'bytes');
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'audio/mpeg');
    return new Response(cachedResponse.body, {
      status: 200,
      statusText: 'OK',
      headers
    });
  }

  // Serve 206 Partial Content for scrubbing and iOS Safari playback
  const blob = await cachedResponse.blob();
  const totalSize = blob.size;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);

  if (!match) {
    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
        'Content-Length': String(totalSize),
        'Accept-Ranges': 'bytes'
      }
    });
  }

  const start = parseInt(match[1], 10);
  const end = match[2] ? Math.min(parseInt(match[2], 10), totalSize - 1) : totalSize - 1;

  if (start >= totalSize || start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${totalSize}` }
    });
  }

  const slicedBlob = blob.slice(start, end + 1, 'audio/mpeg');
  return new Response(slicedBlob, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${totalSize}`,
      'Content-Length': String(slicedBlob.size),
      'Accept-Ranges': 'bytes'
    }
  });
}

async function cacheFirstImage(request) {
  const cache = await caches.open(APP_CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(request);
  if (res && res.ok) {
    cache.put(request, res.clone());
  }
  return res;
}

async function networkFirstAppShell(request) {
  const cache = await caches.open(APP_CACHE);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const fallback = await cache.match('./index.html');
      if (fallback) return fallback;
    }
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const pathLower = url.pathname.toLowerCase();
  const isAudio = pathLower.includes('/audio/') || pathLower.endsWith('.mp3');
  const isImage =
    pathLower.includes('/covers/') ||
    pathLower.includes('/assets/') ||
    pathLower.endsWith('.jpg') ||
    pathLower.endsWith('.jpeg') ||
    pathLower.endsWith('.png') ||
    pathLower.endsWith('.webp');

  if (isAudio) {
    event.respondWith(handleCachedAudio(request));
    return;
  }

  if (isImage) {
    event.respondWith(cacheFirstImage(request));
    return;
  }

  event.respondWith(networkFirstAppShell(request));
});
