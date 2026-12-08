document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("header-container");

    if (!contenedor) return;

    const estaEnPages = window.location.pathname.includes("/pages/");

    const header = document.createElement("header");
    header.className = "header-importex";

    const buscador = document.createElement("div");
    buscador.className = "header-buscador";

    const input = document.createElement("input");
    input.type = "search";
    input.id = "search-input";
    input.placeholder = "¿Qué estás buscando?";
    input.setAttribute("aria-label", "Buscar productos");

    const parametros = new URLSearchParams(window.location.search);

    if (window.location.pathname.toLowerCase().includes("resultados.html")) {
        input.value = parametros.get("buscar") || "";
    }

    input.addEventListener("keydown", evento => {
        if (evento.key === "Enter") {
            evento.preventDefault();

            const busqueda = input.value.trim();

            if (!busqueda) return;

            const ruta = estaEnPages
                ? "resultados.html"
                : "pages/resultados.html";

            const url = new URL(ruta, window.location.href);
            url.searchParams.set("buscar", busqueda);

            window.location.href = url.href;
        }
    });

    buscador.appendChild(input);

    const enlace = document.createElement("a");

    enlace.href = estaEnPages ? "../index.html" : "index.html";
    enlace.setAttribute("aria-label", "Volver al inicio");

    const logo = document.createElement("img");

    logo.src = estaEnPages
        ? "../assets/img/logo.png"
        : "assets/img/logo.png";

    logo.alt = "Importex";
    logo.className = "header-logo";

    enlace.appendChild(logo);

    const botonTema = document.createElement("button");

    botonTema.id = "cambiar-tema";
    botonTema.type = "button";
    botonTema.className = "boton-tema";
    botonTema.setAttribute("aria-label", "Cambiar tema");

    botonTema.textContent = "🌙";

    header.append(buscador, enlace, botonTema);
    contenedor.appendChild(header);
});