    const CLAVE_CARRITO = "importex-carrito";

    document.addEventListener("DOMContentLoaded", cargarProductos);

    async function cargarProductos() {
        const contenedor = document.getElementById("contenedor-productos");

        if (!contenedor) return;

        try {
            const productos = await obtenerCatalogo();

            const parametros = new URLSearchParams(window.location.search);
            const categoria = parametros.get("categoria");

            if (categoria) {
                document.title = `Importex - ${categoria}`;
            }

            if (contenedor.dataset.vista === "categoria" && categoria) {
                mostrarProductosCategoria(productos, categoria, contenedor);
            } else {
                mostrarProductosInicio(productos, contenedor);
            }

        } catch (error) {
            console.error("Error al cargar productos:", error);

            contenedor.textContent =
                "No se pudieron cargar los productos. Intentá de nuevo más tarde.";
        }
    }

    
function mostrarProductosInicio(productos, contenedor) {
    contenedor.replaceChildren();

    const categorias = [...new Set(
        productos.map(p => p.categoria).filter(Boolean)
    )];

    categorias.forEach(categoria => {
        const productosCategoria = productos.filter(
            p => p.categoria === categoria
        );

        const seleccionados = mezclarArray(productosCategoria).slice(0, 9);

        const seccion = document.createElement("section");
        seccion.className = "seccion-categoria";

        const titulo = document.createElement("h2");
        titulo.textContent = categoria;

        const grilla = document.createElement("div");
        grilla.className = "productos-grid";

        seleccionados.forEach(producto => {
            grilla.appendChild(crearCard(producto));
        });

        const enlace = document.createElement("a");
        enlace.className = "ver-mas";
        enlace.textContent = "\nVer más...";
        enlace.href = `pages/categoria.html?categoria=${encodeURIComponent(categoria)}`;

        seccion.append(titulo, grilla, enlace);
        contenedor.appendChild(seccion);
    });
}


function mostrarProductosCategoria(productos, categoria, contenedor) {
    contenedor.replaceChildren();

    const encontrados = productos.filter(
        p => p.categoria?.toLowerCase() === categoria.toLowerCase()
    );

    if (encontrados.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "No hay productos disponibles en esta categoría.";
        contenedor.appendChild(mensaje);
        return;
    }

    const encabezado = document.createElement("div");
    encabezado.className = "encabezado-categoria";

    const titulo = document.createElement("h2");
    titulo.textContent = categoria;

    const contenedorOrden = document.createElement("div");
    contenedorOrden.className = "orden-productos";

    const etiqueta = document.createElement("label");
    etiqueta.textContent = "Ordenar por:";
    etiqueta.setAttribute("for", "orden-precio");

    const selector = document.createElement("select");
    selector.id = "orden-precio";

    selector.innerHTML = `
        <option value="original">Predeterminado</option>
        <option value="menor">Menor precio</option>
        <option value="mayor">Mayor precio</option>
    `;

    contenedorOrden.append(etiqueta, selector);
    encabezado.append(titulo, contenedorOrden);

    const grilla = document.createElement("div");
    grilla.className = "productos-grid";

    function renderizar(lista) {
        grilla.replaceChildren();

        lista.forEach(producto => {
            grilla.appendChild(crearCard(producto));
        });
    }

    selector.addEventListener("change", () => {
        const ordenados = [...encontrados];

        if (selector.value === "menor") {
            ordenados.sort((a, b) => Number(a.precio) - Number(b.precio));
        }

        if (selector.value === "mayor") {
            ordenados.sort((a, b) => Number(b.precio) - Number(a.precio));
        }

        renderizar(ordenados);
    });

    renderizar(encontrados);

    contenedor.append(encabezado, grilla);
}

    function crearCard(producto) {
        const card = document.createElement("article");
        card.className = "producto-card";

        const imagen = document.createElement("img");
        imagen.src = convertirUrlImagen(producto.imagen);
        imagen.alt = producto.producto;
        imagen.loading = "lazy";
        imagen.addEventListener("click", () => {
            abrirImagen(imagen.src, imagen.alt);
        });

        const nombre = document.createElement("h3");
        nombre.textContent = producto.producto;

        const precio = document.createElement("p");
        precio.className = "producto-precio";
        precio.textContent = formatearPrecio(producto.precio);

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn-agregar-carrito";
        boton.textContent = "AGREGAR AL CARRITO";

        boton.addEventListener("click", () => {
        agregarAlCarrito(producto);

        boton.textContent = "AGREGADO AL CARRITO";
        boton.classList.add("agregado");

        setTimeout(() => {
            boton.textContent = "AGREGAR AL CARRITO";
            boton.classList.remove("agregado");
        }, 1000);
    });

        card.append(imagen, nombre, precio, boton);

        return card;
    }

    function abrirImagen(src, alt) {
        let visor = document.getElementById("visor-imagen");

        if (!visor) {
            visor = document.createElement("dialog");
            visor.id = "visor-imagen";
            visor.className = "visor-imagen";

            const cerrar = document.createElement("button");
            cerrar.className = "visor-cerrar";
            cerrar.type = "button";
            cerrar.textContent = "×";
            cerrar.setAttribute("aria-label", "Cerrar imagen");

            const imagenAmpliada = document.createElement("img");
            imagenAmpliada.id = "imagen-ampliada";

            visor.append(cerrar, imagenAmpliada);
            document.body.appendChild(visor);

            cerrar.addEventListener("click", () => {
                visor.close();
            });

            visor.addEventListener("click", (e) => {
                if (e.target === visor) {
                    visor.close();
                }
            });
        }

        const imagenAmpliada = document.getElementById("imagen-ampliada");

        imagenAmpliada.src = src;
        imagenAmpliada.alt = alt;

        visor.showModal();
        visor.querySelector(".visor-cerrar").blur();
    }

    function agregarAlCarrito(producto) {
        let carrito = JSON.parse(
            localStorage.getItem(CLAVE_CARRITO) || "[]"
        );

        const existente = carrito.find(p => p.id === producto.id);

        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push({
                id: producto.id,
                producto: producto.producto,
                categoria: producto.categoria,
                imagen: producto.imagen,
                precio: Number(producto.precio),
                cantidad: 1
            });
        }

        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));

        document.dispatchEvent(
            new CustomEvent("importex:carrito-actualizado", {
                detail: carrito
            })
        );
    }


    // FUNCIONES AUXILIARES

    function mezclarArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function formatearPrecio(precio) {
        return new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        }).format(Number(precio));
    }


    function convertirUrlImagen(url) {
        if (!url) return "";

        const coincidencia = url.match(/\/file\/d\/([^/]+)/);

        if (coincidencia) {
            return `https://lh3.googleusercontent.com/d/${coincidencia[1]}`;
        }

        const idAlternativo = url.match(/[?&]id=([^&]+)/);

        if (idAlternativo) {
            return `https://lh3.googleusercontent.com/d/${idAlternativo[1]}`;
        }

        return url;
    }
