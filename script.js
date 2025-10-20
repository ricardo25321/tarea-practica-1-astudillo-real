// Obtener elementos
const modal = document.getElementById("modal");
const imagenAmpliada = document.getElementById("imagen-ampliada");
const captionText = document.getElementById("caption");
const cerrar = document.getElementsByClassName("cerrar")[0];

// Cuando se hace clic en una imagen
document.querySelectorAll(".imagen").forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        imagenAmpliada.src = img.src;
        captionText.innerHTML = img.alt;
    });
});

// Cerrar el modal
cerrar.onclick = function() {
    modal.style.display = "none";
};

// Cerrar al hacer clic fuera de la imagen
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};
