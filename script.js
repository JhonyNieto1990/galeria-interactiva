const input = document.getElementById('imageInput');
const btnAdd = document.getElementById('addBtn');
const btnDelete = document.getElementById('deleteBtn');
const gallery = document.getElementById('gallery');

// 1. Agregar imágenes (Evento Click)
btnAdd.addEventListener('click', () => {
    if (input.value.trim() === "") return;

    const newImg = document.createElement('img'); // Crear elemento dinámicamente
    newImg.src = input.value;

    // 2. Seleccionar imágenes (Requisito 2)
    newImg.addEventListener('click', () => {
        // Quitar selección previa de otras imágenes
        document.querySelectorAll('img').forEach(img => img.classList.remove('selected'));
        // Marcar la imagen actual como seleccionada
        newImg.classList.add('selected');
    });

    gallery.appendChild(newImg);
    input.value = ""; // Limpiar campo
});

// 3. Eliminar imagen seleccionada (Requisito 2)
btnDelete.addEventListener('click', () => {
    const selected = document.querySelector('.selected');
    if (selected) {
        selected.remove(); // Elimina del DOM
    } else {
        alert("Por favor, selecciona una imagen primero.");
    }
});