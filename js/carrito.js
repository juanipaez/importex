const WHATSAPP_IMPORTEX = "5493512787364";

document.addEventListener("DOMContentLoaded", iniciarCarrito);

function iniciarCarrito() {

    const rutaImagenes = window.location.pathname.includes("/pages/")
    ? "../assets/img/"
    : "assets/img/";

    const botones = document.createElement("div");
    botones.className = "botones-flotantes";

    botones.innerHTML = `
    <button type="button" id="abrir-carrito" aria-label="Abrir carrito">
        <img src="${rutaImagenes}cart.png" alt="">
        <span id="carrito-contador">0</span>
    </button>

    <button type="button" id="whatsapp-flotante" aria-label="Contactar por WhatsApp">
        <img src="${rutaImagenes}whatsapp.png" alt="">
    </button>
    `;

    document.body.appendChild(botones);

    document.querySelector("#abrir-carrito img").classList.add("destacar");

    const esInicio = document.querySelector(
        '#contenedor-productos[data-vista="inicio"]'
    );

    const claveAnimacion = "importex-carrito-destacado";

    if (esInicio && !localStorage.getItem(claveAnimacion)) {

        const carritoImagen = document.querySelector("#abrir-carrito img");

        setTimeout(() => {
            carritoImagen.classList.add("destacar");

            carritoImagen.addEventListener("animationend", () => {
                carritoImagen.classList.remove("destacar");
            }, { once: true });

        }, 800);

        localStorage.setItem(claveAnimacion, "true");
    }

    const fondo = document.createElement("div");
    fondo.id = "carrito-fondo";
    fondo.className = "carrito-fondo";

    fondo.innerHTML = `
        <aside id="carrito-panel" class="carrito-panel">

            <div class="carrito-encabezado">
                <h2>Mi carrito</h2>
                <button type="button" id="cerrar-carrito">×</button>
            </div>

            <div id="carrito-productos" class="carrito-productos"></div>

            <div class="carrito-pie">
                <div class="carrito-resumen">
                    <span>Total:</span>
                    <strong id="carrito-total">$0</strong>
                </div>

                <button type="button" id="realizar-pedido">
                    REALIZAR MI PEDIDO
                </button>
            </div>

        </aside>
    `;

    document.body.appendChild(fondo);

    document.getElementById("abrir-carrito").addEventListener("click", abrirCarrito);
    document.getElementById("cerrar-carrito").addEventListener("click", cerrarCarrito);

    fondo.addEventListener("click", evento => {
        if (evento.target === fondo) {
            cerrarCarrito();
        }
    });

    document.getElementById("whatsapp-flotante").addEventListener("click", () => {
        window.open(
            `https://wa.me/${WHATSAPP_IMPORTEX}`,
            "_blank"
        );
    });

    document.getElementById("realizar-pedido").addEventListener("click", realizarPedido);

    document.addEventListener("importex:carrito-actualizado", evento => {
        renderizarCarrito(evento.detail);
    });

    renderizarCarrito(obtenerCarrito());
}

function obtenerCarrito() {
    return JSON.parse(sessionStorage.getItem(CLAVE_CARRITO) || "[]");
}

function guardarCarrito(carrito) {
    sessionStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));

    document.dispatchEvent(
        new CustomEvent("importex:carrito-actualizado", {
            detail: carrito
        })
    );
}

function renderizarCarrito(carrito) {

    const contenedor = document.getElementById("carrito-productos");

    if (!contenedor) return;

    contenedor.replaceChildren();

    let cantidadTotal = 0;
    let precioTotal = 0;

    carrito.forEach(producto => {

        cantidadTotal += producto.cantidad;
        precioTotal += Number(producto.precio) * producto.cantidad;

        const item = document.createElement("div");
        item.className = "carrito-item";

        const imagen = document.createElement("img");
        imagen.src = convertirUrlImagen(producto.imagen);
        imagen.alt = producto.producto;

        imagen.addEventListener("click", () => {
            abrirImagen(imagen.src, imagen.alt);
        });

        imagen.style.cursor = "pointer";

        const informacion = document.createElement("div");
        informacion.className = "carrito-item-info";

        const nombre = document.createElement("h3");
        nombre.textContent = producto.producto;

        const precio = document.createElement("p");
        precio.textContent = formatearPrecio(producto.precio);

        const controles = document.createElement("div");
        controles.className = "carrito-controles";

        const menos = document.createElement("button");
        menos.type = "button";
        menos.textContent = "−";
        menos.addEventListener("click", () => modificarCantidad(producto.id, -1));

        const cantidad = document.createElement("span");
        cantidad.textContent = producto.cantidad;

        const mas = document.createElement("button");
        mas.type = "button";
        mas.textContent = "+";
        mas.addEventListener("click", () => modificarCantidad(producto.id, 1));

        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.className = "carrito-eliminar";
        eliminar.textContent = "Eliminar";
        eliminar.addEventListener("click", () => eliminarProducto(producto.id));

        controles.append(menos, cantidad, mas);

        informacion.append(nombre, precio, controles, eliminar);

        item.append(imagen, informacion);

        contenedor.appendChild(item);
    });

    if (carrito.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.className = "carrito-vacio";
        mensaje.textContent = "Tu carrito está vacío.";
        contenedor.appendChild(mensaje);
    }

    const contador = document.getElementById("carrito-contador");

    contador.textContent = cantidadTotal;

    contador.classList.remove("animar");
    void contador.offsetWidth;
    contador.classList.add("animar");

    document.getElementById("carrito-total").textContent = formatearPrecio(precioTotal);
}


function modificarCantidad(id, cambio) {

    const carrito = obtenerCarrito();

    const producto = carrito.find(p => p.id === id);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        eliminarProducto(id);
        return;
    }

    guardarCarrito(carrito);
}


function eliminarProducto(id) {

    const carrito = obtenerCarrito().filter(p => p.id !== id);

    guardarCarrito(carrito);
}


function abrirCarrito() {
    document.getElementById("carrito-fondo").classList.add("activo");
    document.body.classList.add("carrito-abierto");
}


function cerrarCarrito() {
    document.getElementById("carrito-fondo").classList.remove("activo");
    document.body.classList.remove("carrito-abierto");
}


function realizarPedido() {

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    let mensaje = "¡Hola! Quiero realizar el siguiente pedido:%0A%0A";

    carrito.forEach(producto => {

        const subtotal = Number(producto.precio) * producto.cantidad;

        mensaje += `• ${producto.producto}%0A`;
        mensaje += `Cantidad: ${producto.cantidad}%0A`;
        mensaje += `Subtotal: ${formatearPrecio(subtotal)}%0A%0A`;
    });

    const total = carrito.reduce(
        (suma, producto) => suma + Number(producto.precio) * producto.cantidad,
        0
    );

    mensaje += `TOTAL: ${formatearPrecio(total)}`;
    mensaje += "%0A%0A¡Muchas gracias!";

    window.open(
        `https://wa.me/${WHATSAPP_IMPORTEX}?text=${encodeURIComponent(decodeURIComponent(mensaje))}`,
        "_blank"
    );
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