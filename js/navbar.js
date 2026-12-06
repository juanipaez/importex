document.addEventListener("DOMContentLoaded", cargarNavbar);

async function cargarNavbar() {
    const contenedor = document.getElementById("navbar-container");

    if (!contenedor) return;

    try {
        const productos = await obtenerCatalogo();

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