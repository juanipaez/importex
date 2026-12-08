document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("header-container");

    if (!contenedor) return;

    const header = document.createElement("header");
    header.className = "header-importex";

    const enlace = document.createElement("a");

    enlace.href = window.location.pathname.includes("/pages/")
        ? "../index.html"
        : "index.html";

    enlace.setAttribute("aria-label", "Volver al inicio");

    const logo = document.createElement("img");
    logo.src = window.location.pathname.includes("/pages/")
        ? "../assets/img/logo.png"
        : "assets/img/logo.png";

    logo.alt = "Importex";
    logo.className = "header-logo";

    enlace.appendChild(logo);
    header.appendChild(enlace);
    contenedor.appendChild(header);
});