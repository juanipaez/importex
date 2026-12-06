const URL_API_CATALOGO = "https://script.google.com/macros/s/AKfycbxCetvYkOHFWBXRdKRQS1Gk2Aur0kcq5xkjpPUQWQcQJbhKTFq118y_gJ-5OCML_RaR-Q/exec";

const CLAVE_CATALOGO = "importex-catalogo";
const DURACION_CACHE = 5 * 60 * 1000;

let solicitudCatalogo = null;

async function obtenerCatalogo() {

    if (solicitudCatalogo) {
        return solicitudCatalogo;
    }

    solicitudCatalogo = (async () => {

        const guardado = sessionStorage.getItem(CLAVE_CATALOGO);

        if (guardado) {
            try {
                const cache = JSON.parse(guardado);

                if (
                    Date.now() - cache.fecha < DURACION_CACHE &&
                    Array.isArray(cache.productos)
                ) {
                    return cache.productos;
                }
            } catch (error) {
                sessionStorage.removeItem(CLAVE_CATALOGO);
            }
        }

        const respuesta = await fetch(URL_API_CATALOGO);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener el catálogo");
        }

        const productos = await respuesta.json();

        if (!Array.isArray(productos)) {
            throw new Error("Catálogo inválido");
        }

        sessionStorage.setItem(CLAVE_CATALOGO, JSON.stringify({
            fecha: Date.now(),
            productos: productos
        }));

        return productos;

    })();

    try {
        return await solicitudCatalogo;
    } catch (error) {
        solicitudCatalogo = null;
        throw error;
    }
}