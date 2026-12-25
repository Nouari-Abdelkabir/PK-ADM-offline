// =========================================================
// Service Worker (sw.js) - v4 الوضع الهجين (Online + Offline)
// =========================================================
const CACHE_NAME = 'pk-adm-offline-v4';
const MAP_TILES_CACHE = 'pk-adm-map-tiles-v4';

const CORE_ASSETS = [
    './',
    './index.html',
    './style.css',
    './routes.js',
    './pk_calibration.js',
    './script.js',
    './settings.js',
    './tarifs_calculator.js',
    './depannage_simulator.js',
    './simulation.js',
    './dispatch_zones.js',
    './admin.js',
    './compass.js',
    './install_app.js',
    './panneaux.js',
    './panneaux_data.js',
    './signs_extractor.js',
    './touch_helper.js',
    './zoom_cleaner.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './libs/leaflet.css',
    './libs/leaflet-geoman.css',
    './libs/leaflet.js',
    './libs/turf.min.js',
    './libs/leaflet-geoman.min.js',
    './libs/xlsx.full.min.js'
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
    const isMapTile = url.includes('/tiles/') ||
                      url.includes('tile.openstreetmap.org') ||
                      url.includes('arcgisonline.com') ||
                      url.includes('googleapis.com') ||
                      url.includes('cartocdn.com');

    // 1. بلاطات الخريطة: إرجاع البلاطة المحفوظة أو جلبها من الإنترنت وتخزينها تلقائياً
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

    // 2. ملفات التطبيق الأساسية: جلب من الكاش أولاً وتحديثها من الشبكة عند التوفر
    event.respondWith(
        caches.match(event.request).then(function(cachedRes) {
            const fetchPromise = fetch(event.request).then(function(networkRes) {
                if (networkRes && networkRes.ok) {
                    const resClone = networkRes.clone();
                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, resClone);
                    });
                }
                return networkRes;
            }).catch(function() {
                return cachedRes || new Response(null, { status: 503, statusText: 'Offline' });
            });

            return cachedRes || fetchPromise;
        })
    );
});
