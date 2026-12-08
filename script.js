// =====================================
// ESMAAD - MAP AND ROAD ROUTING
// =====================================

// ایجاد نقشه کابل
const map = L.map('map').setView([34.5553, 69.2075], 12);

// نقشه OpenStreetMap
L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

// متغیرهای مبدأ و مقصد
let origin = null;
let destination = null;

let originMarker = null;
let destinationMarker = null;
let routeLine = null;

// نرخ نمونه کرایه به افغانی
const baseFare = 50;
const pricePerKm = 10;

// =====================================
// انتخاب مبدأ و مقصد
// =====================================

function setLocation(lat, lng) {

    const point = L.latLng(lat, lng);

    // اگر هر دو نقطه قبلاً انتخاب شده باشند،
    // سفر جدید آغاز می‌شود.
    if (origin && destination) {
        resetTrip();
    }

    if (!origin) {

        origin = point;

        originMarker = L.marker(origin)
            .addTo(map)
            .bindPopup('مبدأ سفر')
            .openPopup();

        document.getElementById('locationText').textContent =
            'مبدأ انتخاب شد؛ مقصد را انتخاب کنید';

        return;
    }

    destination = point;

    destinationMarker = L.marker(destination)
        .addTo(map)
        .bindPopup('مقصد سفر')
        .openPopup();

    document.getElementById('locationText').textContent =
        'در حال محاسبه مسیر جاده...';

    calculateFare();
}

// انتخاب نقاط با کلیک روی نقشه
map.on('click', function(e) {
    setLocation(e.latlng.lat, e.latlng.lng);
});

// =====================================
// پاک کردن سفر قبلی
// =====================================

function resetTrip() {

    if (originMarker) map.removeLayer(originMarker);
    if (destinationMarker) map.removeLayer(destinationMarker);
    if (routeLine) map.removeLayer(routeLine);

    origin = null;
    destination = null;

    originMarker = null;
    destinationMarker = null;
    routeLine = null;

    document.getElementById('fareAmount').textContent = '۰';
    document.getElementById('fareDistance').textContent = '۰ کیلومتر';
}

// =====================================
// محاسبه مسیر واقعی جاده با OSRM
// =====================================

async function calculateFare() {

    if (!origin || !destination) return;

    const url =
    `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Route request failed');
        }

        const data = await response.json();

        if (data.code !== 'Ok' || !data.routes.length) {
            throw new Error('No route found');
        }

        const route = data.routes[0];

        // فاصله واقعی جاده به کیلومتر
        const distance = route.distance / 1000;

        // محاسبه کرایه نمونه به افغانی
        const fare = Math.ceil(
            baseFare + distance * pricePerKm
        );

        // حذف مسیر قبلی
        if (routeLine) {
            map.removeLayer(routeLine);
        }

        // رسم مسیر واقعی جاده
        routeLine = L.geoJSON(route.geometry, {
            style: {
                color: '#079653',
                weight: 6,
                opacity: 0.85
            }
        }).addTo(map);

        // تنظیم نمایش نقشه روی مسیر
        map.fitBounds(routeLine.getBounds(), {
            padding: [40, 40]
        });

        // نمایش فاصله
        document.getElementById('fareDistance').textContent =
            distance.toFixed(2) + ' کیلومتر';

        // نمایش کرایه
        document.getElementById('fareAmount').textContent =
            fare.toLocaleString('fa-AF');

        document.getElementById('locationText').textContent =
            'مسیر جاده با موفقیت محاسبه شد';

    } catch (error) {

        console.error('Routing error:', error);
        document.getElementById('locationText').textContent =
            'محاسبه مسیر ناموفق بود؛ اتصال اینترنت را بررسی کنید';

    }
}

// =====================================
// جستجوی مکان
// =====================================

document.getElementById('searchBtn').addEventListener(
    'click',
    searchPlace
);

document.getElementById('searchInput').addEventListener(
    'keydown',
    function(e) {
        if (e.key === 'Enter') searchPlace();
    }
);

async function searchPlace() {

    const query =
        document.getElementById('searchInput').value.trim();

    if (!query) {
        alert('لطفاً نام مکان را وارد کنید.');
        return;
    }

    const btn = document.getElementById('searchBtn');

    btn.disabled = true;
    btn.textContent = 'در حال جستجو...';

    try {

        const url =
            'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' +
            encodeURIComponent(query);

        const response = await fetch(url, {
            headers: {
                'Accept-Language': 'fa'
            }
        });

        if (!response.ok) throw new Error('Search failed');

        const results = await response.json();

        if (!results.length) {
            alert('مکانی پیدا نشد.');
            return;
        }

        const place = results[0];

        const lat = Number(place.lat);
        const lng = Number(place.lon);

        map.flyTo([lat, lng], 15);

        setLocation(lat, lng);

    } catch (error) {

        console.error(error);
        alert('خطا در جستجو. دوباره تلاش کنید.');

    } finally {

        btn.disabled = false;
        btn.textContent = 'جستجو';

    }
}

// =====================================
// موقعیت فعلی کاربر
// =====================================

document.getElementById('currentBtn').addEventListener(
    'click',
    function() {

        if (!navigator.geolocation) {
            alert('مرورگر شما از موقعیت‌یابی پشتیبانی نمی‌کند.');
            return;
        }

        navigator.geolocation.getCurrentPosition(

            function(position) {

                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                map.flyTo([lat, lng], 16);

                setLocation(lat, lng);

            },

            function() {
                alert('دسترسی به موقعیت مکانی داده نشد.');
            }

        );

    }
);

// =====================================
// درخواست سفر
// =====================================

document.getElementById('travelBtn').addEventListener(
    'click',
    function() {

        if (!origin || !destination) {
            alert('لطفاً ابتدا مبدأ و مقصد را انتخاب کنید.');
            return;
        }

        if (!routeLine) {
            alert('ابتدا باید مسیر جاده محاسبه شود.');
            return;
        }

        alert('درخواست آزمایشی سفر شما ثبت شد.');

    }
);
