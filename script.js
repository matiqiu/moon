document.addEventListener("DOMContentLoaded", () => {

    const musica = document.getElementById("musica");
    const boton = document.getElementById("botonMusica");

    musica.volume = 0.5;

    boton.addEventListener("click", async () => {
        try {
            await musica.play();

            boton.textContent = "♫ Reproduciendo...";

            // Aquí puedes ejecutar la animación
            // de apertura de la carta.

        } catch (error) {
            console.error("Error al reproducir la canción:", error);
        }
    });

});

const formulario = document.getElementById("formularioAcceso");
const palabraSecreta = document.getElementById("palabraSecreta");
const pantallaAcceso = document.getElementById("pantallaAcceso");
const contenidoCarta = document.getElementById("contenidoCarta");
const mensajeError = document.getElementById("mensajeError");

const clave = "celeste";

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const palabraIngresada = palabraSecreta.value.trim().toLowerCase();
    const correcta = clave.toLowerCase();

    if (palabraIngresada === correcta) {

        mensajeError.textContent = "";

        pantallaAcceso.style.display = "none";
        contenidoCarta.style.display = "block";

    } else {

        mensajeError.textContent = "nonono";

        palabraSecreta.value = "";
        palabraSecreta.focus();

    }
});