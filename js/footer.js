document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("footer-container");

    if (!contenedor) return;

    const footer = document.createElement("footer");
    footer.className = "footer-importex";

    footer.innerHTML = `
        <p class="footer-marca">IMPORTEX</p>
        <p>Importex - Productos importados. ${new Date().getFullYear()}</p>
    `;

    contenedor.appendChild(footer);
});