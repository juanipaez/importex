document.addEventListener("DOMContentLoaded", () => {
    const botonTema = document.querySelector(".boton-tema");

    if (!botonTema) return;

    function aplicarTema(tema) {
        document.documentElement.dataset.tema = tema;

        localStorage.setItem("importex-tema", tema);

        botonTema.textContent = tema === "oscuro" ? "☀️" : "🌙";

        botonTema.setAttribute(
            "aria-label",
            tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro"
        );
    }

    const temaGuardado = localStorage.getItem("importex-tema") || "claro";

    aplicarTema(temaGuardado);

    botonTema.addEventListener("click", () => {
        const temaActual = document.documentElement.dataset.tema;

        const nuevoTema = temaActual === "oscuro" ? "claro" : "oscuro";

        aplicarTema(nuevoTema);
    });
});