document.addEventListener("DOMContentLoaded", () => {

    const formularioRegistro = document.getElementById("form-registro");

    if (formularioRegistro) {
        formularioRegistro.addEventListener("submit", evento => {
            evento.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const apellido = document.getElementById("apellido").value.trim();
            const email = document.getElementById("email").value.trim().toLowerCase();
            const telefono = document.getElementById("telefono").value.trim();
            const fechaNacimiento = document.getElementById("fecha-nacimiento").value;
            const contrasena = document.getElementById("contrasena").value;

            if (contrasena.length < 6) {
                alert("La contraseña debe tener al menos 6 caracteres.");
                return;
            }

            let usuarios = [];

            try {
                usuarios = JSON.parse(localStorage.getItem("importex-usuarios")) || [];
            } catch (error) {
                console.error("Error al recuperar los usuarios:", error);
            }

            const usuarioExistente = usuarios.some(usuario => usuario.email === email);

            if (usuarioExistente) {
                alert("Ya existe una cuenta registrada con ese email.");
                return;
            }

            const nuevoUsuario = {
                nombre,
                apellido,
                email,
                telefono,
                fechaNacimiento,
                contrasena
            };

            usuarios.push(nuevoUsuario);

            localStorage.setItem("importex-usuarios", JSON.stringify(usuarios));

            alert("¡Te registraste correctamente! Ahora podés iniciar sesión.");

            window.location.href = "login.html";
        });
    }


    const formularioLogin = document.getElementById("form-login");

    if (formularioLogin) {
        formularioLogin.addEventListener("submit", evento => {
            evento.preventDefault();

            const email = document.getElementById("email").value.trim().toLowerCase();
            const contrasena = document.getElementById("contrasena").value;

            let usuarios = [];

            try {
                usuarios = JSON.parse(localStorage.getItem("importex-usuarios")) || [];
            } catch (error) {
                console.error("Error al recuperar los usuarios:", error);
            }

            const usuario = usuarios.find(usuario =>
                usuario.email === email && usuario.contrasena === contrasena
            );

            if (!usuario) {
                alert("Email y/o contraseña incorrectos.");
                return;
            }

            const sesion = {
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email
            };

            sessionStorage.setItem("importex-sesion", JSON.stringify(sesion));

            window.location.href = "../index.html";
        });
    }

});