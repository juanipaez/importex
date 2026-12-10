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

    const acciones = document.createElement("div");
    acciones.className = "header-acciones";

    const sesionGuardada = sessionStorage.getItem("importex-sesion");

    if (sesionGuardada) {

        let usuario = {};

        try {
            usuario = JSON.parse(sesionGuardada);
        } catch (error) {
            console.error("Error al leer los datos de sesión:", error);
        }

        if (typeof usuario !== "object" || usuario === null) {
            usuario = {};
        }

        const saludo = document.createElement("span");
        saludo.className = "header-saludo";
        saludo.textContent = usuario.nombre
            ? `Hola, ${usuario.nombre}`
            : "Mi cuenta";

        const botonCerrar = document.createElement("button");
        botonCerrar.type = "button";
        botonCerrar.className = "header-boton";
        botonCerrar.textContent = "Cerrar sesión";

        botonCerrar.addEventListener("click", () => {
        sessionStorage.removeItem("importex-sesion");
        sessionStorage.removeItem("importex-carrito");

        window.location.href = estaEnPages
            ? "login.html"
            : "pages/login.html";
        });

        acciones.append(saludo, botonCerrar);

    }
    
    // CREACIÓN DE BOTONES DE INICIAR SESIÓN Y REGISTRARSE

    // else {

    //     const enlaceLogin = document.createElement("a");
    //     enlaceLogin.className = "header-boton";
    //     enlaceLogin.textContent = "Iniciar sesión";
    //     enlaceLogin.href = estaEnPages
    //         ? "login.html"
    //         : "pages/login.html";

    //     const enlaceRegistro = document.createElement("a");
    //     enlaceRegistro.className = "header-boton";
    //     enlaceRegistro.textContent = "Registrarse";
    //     enlaceRegistro.href = estaEnPages
    //         ? "registro.html"
    //         : "pages/registro.html";

    //     acciones.append(enlaceLogin, enlaceRegistro);
    // }

    // CREACIÓN DE BOTONES DE INICIAR SESIÓN Y REGISTRARSE

    const botonTema = document.createElement("button");

    botonTema.id = "cambiar-tema";
    botonTema.type = "button";
    botonTema.className = "boton-tema";
    botonTema.setAttribute("aria-label", "Cambiar tema");
    botonTema.textContent = "🌙";

    header.append(buscador, enlace, acciones, botonTema);
    contenedor.appendChild(header);
});