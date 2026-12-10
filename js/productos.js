const CLAVE_CARRITO = "importex-carrito";

document.addEventListener("DOMContentLoaded", cargarProductos);

async function cargarProductos() {
    const contenedor = document.getElementById("contenedor-productos");

    if (!contenedor) return;

    const pantallaCarga = document.createElement("div");
    pantallaCarga.className = "pantalla-carga";

   pantallaCarga.innerHTML = `
    <img src="../assets/img/logo.png" alt="Importex">
    <div class="spinner-importex"></div>
    <p>Actualizando el catálogo...</p>
    `;

    document.body.appendChild(pantallaCarga);

    await new Promise(resolve => requestAnimationFrame(resolve));

    try {
        const productos = await obtenerCatalogo();

        const parametros = new URLSearchParams(window.location.search);
        const categoria = parametros.get("categoria");

        if (categoria) {
            document.title = `Importex - ${categoria}`;
        }

        if (contenedor.dataset.vista === "categoria" && categoria) {
            document.title = `Importex - ${categoria}`;
            mostrarProductosCategoria(productos, categoria, contenedor);

        } else if (contenedor.dataset.vista === "resultados") {
            mostrarResultadosBusqueda(productos, contenedor);

        } else {
            mostrarProductosInicio(productos, contenedor);
        }

    } catch (error) {
        console.error("Error al cargar productos:", error);

        contenedor.textContent =
            "No se pudieron cargar los productos. Intentá de nuevo más tarde.";

    } finally {
        pantallaCarga.remove();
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

        const seleccionados = mezclarArray(productosCategoria).slice(0, 6);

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
        enlace.className = "ver-todo";
        enlace.textContent = `Ver todo ${categoria}...`;
        enlace.href = `pages/categoria.html?categoria=${encodeURIComponent(categoria)}`;

        seccion.append(titulo, grilla, enlace);
        contenedor.appendChild(seccion);
    });
}

function mostrarProductosCategoria(productos, categoria, contenedor) {
    contenedor.replaceChildren();

    const encontrados = productos.filter(
        producto => producto.categoria === categoria
    );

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

    if (encontrados.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "No hay productos disponibles en esta categoría.";

        contenedor.append(titulo, mensaje);
        return;
    }

    renderizar(encontrados);

    contenedor.append(encabezado, grilla);
}

function normalizarTexto(texto) {
    return String(texto || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function buscarProductos(texto, productos) {
    const busqueda = normalizarTexto(texto);

    return productos.filter(producto => {
        const campos = [
            producto.producto,
            producto.categoria
        ];

        return campos.some(campo =>
            normalizarTexto(campo).includes(busqueda)
        );
    });
}

function mostrarResultadosBusqueda(productos, contenedor) {
    contenedor.replaceChildren();

    const parametros = new URLSearchParams(window.location.search);
    const busqueda = parametros.get("buscar") || "";

    document.title = busqueda.trim()
    ? `Importex - "${busqueda}"`
    : "Importex - Resultados de la búsqueda";

    const titulo = document.createElement("h2");
    titulo.className = "titulo-resultados";

    const contador = document.createElement("p");
    contador.className = "contador-resultados";

    if (!busqueda.trim()) {
        titulo.textContent = "Resultados de la búsqueda";
        contador.textContent = "";

        const mensaje = document.createElement("p");
        mensaje.textContent = "Ingresá un término en el buscador para encontrar productos.";

        contenedor.append(titulo, contador, mensaje);
        return;
    }

    const encontrados = buscarProductos(busqueda, productos);

    titulo.textContent = `Resultados para: "${busqueda}"`;
    contador.textContent = `${encontrados.length} productos encontrados`;

    if (encontrados.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "No se encontraron productos que coincidan con tu búsqueda.";

        contenedor.append(titulo, contador, mensaje);
        return;
    }

    const encabezado = document.createElement("div");
    encabezado.className = "encabezado-categoria";

    const contenedorOrden = document.createElement("div");
    contenedorOrden.className = "orden-productos";

    const etiqueta = document.createElement("label");
    etiqueta.textContent = "Ordenar por:";
    etiqueta.setAttribute("for", "orden-resultados");

    const selector = document.createElement("select");
    selector.id = "orden-resultados";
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
        } else if (selector.value === "mayor") {
            ordenados.sort((a, b) => Number(b.precio) - Number(a.precio));
        }

        renderizar(ordenados);
    });

    renderizar(encontrados);

    contenedor.append(encabezado, contador, grilla);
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

            const agregado = agregarAlCarrito(producto);

            if (!agregado) return;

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

        const sesion = sessionStorage.getItem("importex-sesion");

        // RESTRICCIÓN DE INICIO DE SESIÓN PARA AGREGAR AL CARRITO

        // if (!sesion) {
        //     alert("Para agregar productos al carrito, primero tenés que iniciar sesión.");

        //     const estaEnPages = window.location.pathname.includes("/pages/");

        //     window.location.href = estaEnPages
        //         ? "login.html"
        //         : "pages/login.html";

        //     return false;
        // }

        // RESTRICCIÓN DE INICIO DE SESIÓN PARA AGREGAR AL CARRITO

        let carrito = JSON.parse(
            sessionStorage.getItem(CLAVE_CARRITO) || "[]"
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

        sessionStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));

        document.dispatchEvent(
            new CustomEvent("importex:carrito-actualizado", {
                detail: carrito
            })
        );

        return true;
    }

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
