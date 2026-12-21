// =========================================================
// Service Worker (sw.js) - v3 معالجة صالحة 100% لبلاطات الخريطة
// =========================================================
const CACHE_NAME = 'pk-adm-offline-v3';
const MAP_TILES_CACHE = 'pk-adm-map-tiles-v3';

const CORE_ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './tarifs_calculator.js',
    './simulation.js',
    './dispatch_zones.js',
    './manifest.json',
    './libs/leaflet.css',
    './libs/leaflet-geoman.css',
    './libs/leaflet.js',
    './libs/turf.min.js',
    './libs/leaflet-geoman.min.js',
    './libs/xlsx.full.min.js',
    './libs/leaflet-geoman.js'
];

self.addEventListener('install', function(event) {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return Promise.allSettled(
                CORE_ASSETS.map(function(url) {
                    return cache.add(url).catch(function() {});
                })
            );
        })
    );
});

self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(k) {
                    return k !== CACHE_NAME && k !== MAP_TILES_CACHE;
                }).map(function(k) {
                    return caches.delete(k);
                })
            );
        }).then(function() {
            return self.clients.claim();
        })
    );
});

self.addEventListener('fetch', function(event) {
    if (event.request.method !== 'GET') return;

    const url = event.request.url;
    const isMapTile = url.includes('tile.openstreetmap.org') ||
                      url.includes('arcgisonline.com') ||
                      url.includes('googleapis.com') ||
                      url.includes('cartocdn.com');

    // 1. بلاطات الخريطة: إرجاع البلاطة المحفوظة أو Response(null, 204) صالح
    if (isMapTile) {
        event.respondWith(
            caches.open(MAP_TILES_CACHE).then(function(cache) {
                return cache.match(event.request).then(function(cachedTile) {
                    if (cachedTile) {
                        fetch(event.request).then(function(netRes) {
                            if (netRes && netRes.ok) cache.put(event.request, netRes.clone());
                        }).catch(function() {});
                        return cachedTile;
                    }

                    return fetch(event.request).then(function(networkRes) {
                        if (networkRes && networkRes.ok) {
                            cache.put(event.request, networkRes.clone());
                        }
                        return networkRes;
                    }).catch(function() {
                        return new Response(null, { status: 204, statusText: 'Offline Tile' });
                    });
                });
            })
        );
        return;
    }

    // 2. ملفات التطبيق الأساسية
    event.respondWith(
        caches.match(event.request).then(function(cachedRes) {
            return cachedRes || fetch(event.request).then(function(networkRes) {
                if (networkRes && networkRes.ok) {
                    const resClone = networkRes.clone();
                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, resClone);
                    });
                }
                return networkRes;
            }).catch(function() {
                return new Response(null, { status: 503, statusText: 'Offline' });
            });
        })
    );
});
