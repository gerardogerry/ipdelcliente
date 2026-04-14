const ipElement = document.getElementById("ip");
const continentElement = document.getElementById("continent");
const cityElement = document.getElementById("city");
const button = document.getElementById("btn");

// API KEY
const API_KEY = "c5fb4bbc5eff449fac09e2adab950479";

// Función principal
async function obtenerGeolocalizacion() {
    try {
        // 1. Obtener IP pública
        const ipResponse = await fetch("https://api.ipify.org?format=json");
        const ipData = await ipResponse.json();
        const ip = ipData.ip;

        ipElement.textContent = ip;

        // 2. Obtener geolocalización
        const geoResponse = await fetch(`https://api.ipgeolocation.io/v3/ipgeo?apiKey=${API_KEY}&ip=${ip}`);
        const geoData = await geoResponse.json();

        // Mostrar en pantalla
        continentElement.textContent = geoData.location.continent_name;
        cityElement.textContent = geoData.location.city;

        // Extraer latitud y longitud
        const latitud = geoData.location.latitude;
        const longitud = geoData.location.longitude;

        // Console logs 🔥
        console.log("IP:", ip);
        console.log("Latitud:", latitud);
        console.log("Longitud:", longitud);
        console.log("Moneda código:", geoData.currency.code);
        console.log("Moneda nombre:", geoData.currency.name);
        console.log("Símbolo:", geoData.currency.symbol);
        console.log("Salida del sol:", geoData.time_zone.dst_start.utc);
        console.log("Salida del sol:", geoData.time_zone.dst_end.utc);
        // Opcional: todo el objeto
        console.log("Geolocalización completa:", geoData);

    } catch (error) {
        console.error("Error:", error);
        continentElement.textContent = "Error";
        cityElement.textContent = "Error";
    }
}

// Evento botón
button.addEventListener("click", obtenerGeolocalizacion);

// Auto carga
obtenerGeolocalizacion();