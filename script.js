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