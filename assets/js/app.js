import { ApiService } from "./apiService.js";
import { UI } from "./ui.js";

const api = new ApiService();
const ui = new UI(document.getElementById("dataContainer"));
const btn = document.getElementById("btn");

async function cargarDatos() {
    try {
        const ipData = await api.getIP();
        const geoData = await api.getGeo(ipData.ip);

        const datos = [
            { label: "IP", value: ipData.ip, icon: "🌐" },
            { label: "Continente", value: geoData.location.continent_name, icon: "🌍" },
            { label: "País", value: geoData.location.country_name, icon: "🏳️" },
            { label: "Ciudad", value: geoData.location.city, icon: "🏙️" },
            { label: "Latitud", value: geoData.location.latitude, icon: "📍" },
            { label: "Longitud", value: geoData.location.longitude, icon: "📍" },
            { label: "ISP", value: geoData.asn.organization, icon: "📡" },
            { label: "Zona Horaria", value: geoData.time_zone.name, icon: "⏰" },
            { label: "Hora", value: geoData.time_zone.current_time, icon: "🕒" },
            { label: "Moneda", value: geoData.currency.name, icon: "💰" }
        ];

        ui.render(datos);

        console.log("Datos completos:", geoData);

    } catch (error) {
        console.error("Error:", error);
    }
}

btn.addEventListener("click", cargarDatos);
cargarDatos();