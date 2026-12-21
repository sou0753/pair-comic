'use strict';
const CACHE = 'pair-comic-v11-20261221';
const FILES = [
  "./DarumadropOne-Regular.ttf", "./YujiBoku-Regular.ttf",
  "./OFL-darumadropone.txt", "./OFL-yujiboku.txt",
  "./",
  "./app.js",
  "./FONT-LICENSES.txt",
  "./GL-NovantiquaMinamoto.ttf",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
  "./index.html",
  "./KiwiMaru-Regular.ttf",
  "./manifest.webmanifest",
  "./OFL-kiwimaru.txt",
  "./OFL-novantiqua-minamoto.txt",
  "./OFL-yomogi.txt",
  "./OFL-zenkakugothicnew.txt",
  "./OFL-zenmarugothic.txt",
  "./style.css",
  "./Yomogi-Regular.ttf",
  "./ZenKakuGothicNew-Regular.ttf",
  "./ZenMaruGothic-Regular.ttf"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('pair-comic-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request, {ignoreSearch: event.request.mode === 'navigate'})).then(cached => cached || fetch(event.request)));
});
