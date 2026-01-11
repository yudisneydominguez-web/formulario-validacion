const form = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

// Obtener usuarios guardados o crear array vacío
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // 🔴 Validación campos obligatorios
    if (nombre === "" || email === "" || password === "") {
        mostrarMensaje("Todos los campos son obligatorios", "red");
        return;
    }

    // 🔴 Validación email
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
        mostrarMensaje("Ingrese un correo electrónico válido", "red");
        return;
    }

    // 🔴 Validación contraseña
    if (password.length < 6) {
        mostrarMensaje("La contraseña debe tener al menos 6 caracteres", "red");
        return;
    }

    // ✅ Crear usuario
    const usuario = {
        nombre,
        email,
        password
    };

    // Guardar en array y localStorage
    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mostrarMensaje("Formulario enviado y datos guardados", "green");
    form.reset();
});

// Función para mostrar mensajes
function mostrarMensaje(texto, color) {
    mensaje.textContent = texto;
    mensaje.style.color = color;
}
