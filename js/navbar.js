const URL_API_NAVBAR = "https://script.google.com/macros/s/AKfycbxCetvYkOHFWBXRdKRQS1Gk2Aur0kcq5xkjpPUQWQcQJbhKTFq118y_gJ-5OCML_RaR-Q/exec";

document.addEventListener("DOMContentLoaded", cargarNavbar);

async function cargarNavbar() {
    const contenedor = document.getElementById("navbar-container");

    if (!contenedor) return;

    try {
        const respuesta = await fetch(URL_API_NAVBAR);

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar las categorías");
        }

        const productos = await respuesta.json();

        const categorias = [...new Set(
            productos.map(p => p.categoria).filter(Boolean)
        )];

        generarNavbar(contenedor, categorias);

    } catch (error) {
        console.error("Error al cargar el navbar:", error);
        contenedor.textContent = "No se pudo cargar el menú.";
    }
}

function generarNavbar(contenedor, categorias) {
    const navbar = document.createElement("nav");
    navbar.className = "navbar-importex";

    const inicio = document.createElement("a");
    inicio.href = "index.html";
    inicio.textContent = "INICIO";
    inicio.className = "nav-link-importex";

    navbar.appendChild(inicio);

    categorias.forEach(categoria => {
        const enlace = document.createElement("a");

        enlace.href = `categoria.html?categoria=${encodeURIComponent(categoria)}`;
        enlace.textContent = categoria;
        enlace.className = "nav-link-importex";

        navbar.appendChild(enlace);
    });

    contenedor.appendChild(navbar);
}