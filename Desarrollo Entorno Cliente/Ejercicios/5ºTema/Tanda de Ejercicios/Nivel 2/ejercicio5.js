const moderador = {
    limpiarComentario(texto) {

        // Sustituir palabras prohibidas
        texto = texto.replace(/\b(timo|fraude|estafa)\b/gi, "***");

        // Sustituir varios espacios por uno
        texto = texto.replace(/\s{2,}/g, " ");

        // Eliminar caracteres no permitidos
        texto = texto.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ .,!?]/g, "");

        return texto;
    }
};

// Pruebas en consola
console.log(moderador.limpiarComentario("Esto es una ESTAFA"));
console.log(moderador.limpiarComentario("Muchos    espacios    aquí"));
console.log(moderador.limpiarComentario("Hola @usuario, ¿qué tal?"));
console.log(moderador.limpiarComentario("Esto es un timo y un fraude"));