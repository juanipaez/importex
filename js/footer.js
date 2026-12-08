document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("footer-container");

    if (!contenedor) return;

    const footer = document.createElement("footer");
    footer.className = "footer-importex";

    footer.innerHTML = `
        <p class="footer-marca">IMPORTEX</p>
        <p>© ${new Date().getFullYear()} Importex. Todos los derechos reservados.</p>
    `;

    contenedor.appendChild(footer);
});