// Comprobar cadena de texto valida
function inspeccionarCadena(texto) {
  for (let i = 0; i < texto.length; i++) {
    const caracter = texto.charAt(i);
    const codigo = texto.charCodeAt(i);
    console.log(`Posición ${i}: '${caracter}' -> UTF-16: ${codigo}`);
  }
}

function generarClaveDesdeCodigos(c1, c2, c3, c4) {
  return String.fromCharCode(c1, c2, c3, c4).toUpperCase();
}
inspeccionarCadena("DAW2");
const clave = generarClaveDesdeCodigos(68, 65, 87, 50);
console.log("Clave generada:", clave); // "DAW2"