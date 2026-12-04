function analizarRecurso(ruta) {

  const rutaLimpia = ruta.trim();
  const esHttps = rutaLimpia.startsWith("https://");
  const esPdf = rutaLimpia.toLowerCase().endsWith(".pdf");

  console.log("¿Usa https?:", esHttps);
  console.log("¿Termina en .pdf?:", esPdf);

  const ultimaBarra = rutaLimpia.lastIndexOf("/");
  const ultimoPunto = rutaLimpia.lastIndexOf(".");

  let nombreArchivo = "";
  if (ultimaBarra !== -1 && ultimoPunto > ultimaBarra) {
    nombreArchivo = rutaLimpia.slice(ultimaBarra + 1, ultimoPunto);
  } else if (ultimaBarra !== -1) {
    nombreArchivo = rutaLimpia.slice(ultimaBarra + 1);
  }

  return nombreArchivo;
}

const url = "  https://educacionadistancia.juntadeandalucia.es/apuntes/unidad_5.pdf  ";
const ficheroSinExtension = analizarRecurso(url);
console.log("Nombre del fichero:", ficheroSinExtension);