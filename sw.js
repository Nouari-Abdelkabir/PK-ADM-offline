// =========================================================
// Service Worker (sw.js) - تشغيل التطبيق والخريطة بدون إنترنت
// =========================================================
const CACHE_NAME = 'pk-adm-offline-v1';
const MAP_TILES_CACHE = 'pk-adm-map-tiles-v1';

// الملفات الأساسية للتطبيق التي تُحفظ فور أول تشغيل
const CORE_ASSETS = [
    './',
    './index.html',
    './script.js',
    './tarifs_calculator.js',
    './simulation.js',
    './dispatch_zones.js',
    './manifest.json'
];

// 1. تثبيت وحفظ ملفات التطبيق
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

// 2. تنظيف النسخ القديمة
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

// 3. اعتراض الطلبات: تقديم الملفات وبلاطات الخريطة من الذاكرة عند انقطاع الإنترنت
self.addEventListener('fetch', function(event) {
    if (event.request.method !== 'GET') return;

    const url = event.request.url;
    const isMapTile = url.includes('tile.openstreetmap.org') ||
                      url.includes('arcgisonline.com') ||
                      url.includes('https://googleapis.com') ||
                      url.includes('cartocdn.com');

    // أ) تخزين صور الخريطة تلقائياً أثناء التصفح لاستخدامها أوفلاين
    if (isMapTile) {
        event.respondWith(
            caches.open(MAP_TILES_CACHE).then(function(cache) {
                return cache.match(event.request).then(function(cachedTile) {
                    const fetchPromise = fetch(event.request).then(function(networkRes) {
                        if (networkRes && networkRes.ok) {
                            cache.put(event.request, networkRes.clone());
                        }
                        return networkRes;
                    }).catch(function() {
                        return cachedTile;
                    });
                    return cachedTile || fetchPromise;
                });
            })
        );
        return;
    }

    // ب) ملفات التطبيق ومكتبات Leaflet: تحديث ذكي مع العمل الكامل أوفلاين
    event.respondWith(
        caches.match(event.request).then(function(cachedRes) {
            const networkFetch = fetch(event.request).then(function(networkRes) {
                if (networkRes && networkRes.ok) {
                    const resClone = networkRes.clone();
                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, resClone);
                    });
                }
                return networkRes;
            }).catch(function() {
                return cachedRes;
            });

            return cachedRes || networkFetch;
        })
    );
});
