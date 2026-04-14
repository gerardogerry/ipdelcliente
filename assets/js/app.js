const ipElement = document.getElementById("ip");
const button = document.getElementById("btn");

// Función para obtener la IP
async function obtenerIP() {
    try {
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();

        // Mostrar en pantalla
        ipElement.textContent = data.ip;

        // Mostrar en consola
        console.log("Tu IP pública es:", data.ip);

    } catch (error) {
        ipElement.textContent = "Error al obtener la IP";
        console.error("Error:", error);
    }
}

// Evento del botón
button.addEventListener("click", obtenerIP);

// Opcional: cargar automáticamente al abrir la página
obtenerIP();