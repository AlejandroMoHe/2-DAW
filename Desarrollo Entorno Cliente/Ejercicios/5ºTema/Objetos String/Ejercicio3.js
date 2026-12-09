function filtrarComentario(texto, palabraProhibida) {
  // Definir la censura de los spam
  const censuraPrimera = texto.replace(palabraProhibida, "***");
  const censuraTotal = texto.replaceAll(palabraProhibida, "[CENSURADO]");

  console.log("Solo primera ocurrencia:", censuraPrimera);
  console.log("Todas las ocurrencias:", censuraTotal);

  const palabrasLimpias = censuraTotal
    .split(" ")
    .map((palabra) => palabra.replaceAll("_", " "));
  // Mostrar las censuras y el numero total de censuras
  console.log("Array de palabras:", palabrasLimpias);
  console.log("Total de palabras:", palabrasLimpias.length);

  return palabrasLimpias.join(" ");
}

const comentario = "spam en_el_foro y más spam aquí_mismo";
filtrarComentario(comentario, "spam");