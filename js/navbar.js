document.addEventListener("DOMContentLoaded", cargarNavbar);

async function cargarNavbar() {
    const contenedor = document.getElementById("navbar-container");

    if (!contenedor) return;

    try {
        const productos = await obtenerCatalogo();

        const categorias = [...new Set(
            productos.map(p => p.categoria).filter(Boolean)
        )];

        console.log("Total:", categorias.length);
        console.log("Primeras categorías:", categorias.slice(0, 16));
        console.log("Últimas categorías:", categorias.slice(-27));

        generarNavbar(contenedor, categorias);

    } catch (error) {
        console.error("Error al cargar el navbar:", error);
        contenedor.textContent = "No se pudo cargar el menú.";
    }
}

function generarNavbar(contenedor, categorias) {
    const navbar = document.createElement("nav");
    navbar.className = "navbar-importex";

    const botonMenu = document.createElement("button");
    botonMenu.type = "button";
    botonMenu.className = "boton-menu-importex";
    botonMenu.setAttribute("aria-label", "Abrir menú");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-controls", "menu-categorias");

    botonMenu.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    const menu = document.createElement("div");
    menu.className = "menu-categorias-importex";
    menu.id = "menu-categorias";

    const enlaceInicio = document.createElement("a");

    enlaceInicio.href = window.location.pathname.includes("/pages/")
        ? "../index.html"
        : "index.html";

    enlaceInicio.textContent = "Inicio";
    enlaceInicio.className = "nav-link-importex";

    menu.appendChild(enlaceInicio);

    const rutaCategoria = window.location.pathname.includes("/pages/")
        ? "categoria.html"
        : "pages/categoria.html";

    categorias.forEach(categoria => {
        const enlace = document.createElement("a");

        enlace.href = `${rutaCategoria}?categoria=${encodeURIComponent(categoria)}`;
        enlace.textContent = categoria;
        enlace.className = "nav-link-importex";

        const categoriaActual = new URLSearchParams(window.location.search)
            .get("categoria");

        if (categoriaActual === categoria) {
            enlace.classList.add("categoria-activa");
        }

        enlace.addEventListener("click", () => {
            menu.classList.remove("menu-abierto");
            botonMenu.classList.remove("activo");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
        });

        menu.appendChild(enlace);
    });

    botonMenu.addEventListener("click", () => {
        const abierto = menu.classList.toggle("menu-abierto");

        if (abierto) {
            menu.scrollTop = 0;
        }

        botonMenu.classList.toggle("activo", abierto);
        botonMenu.setAttribute("aria-expanded", abierto);
        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );
    });

    navbar.append(botonMenu, menu);

    console.log("Categorías insertadas en el menú:", menu.children.length);
    console.log("Nombres insertados:", [...menu.children].map(enlace => enlace.textContent));

    contenedor.appendChild(navbar);
}