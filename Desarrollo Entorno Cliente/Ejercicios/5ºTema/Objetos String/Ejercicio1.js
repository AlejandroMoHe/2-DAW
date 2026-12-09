function normalizarRegistro(nombreCompleto, correo) {

  const nombreLimpio = nombreCompleto.trim();
  const correoLimpio = correo.trim().toLowerCase();
  const posicionArroba = correoLimpio.indexOf("@");
  // Separar las partes del correo por @
  if (posicionArroba !== -1) {
    const usuario = correoLimpio.slice(0, posicionArroba);
    const dominio = correoLimpio.slice(posicionArroba + 1);
    console.log(`Usuario: ${usuario} | Dominio: ${dominio}`);
  } else {
    console.log("El correo no contiene '@'.");
  }

  return `Nombre: "${nombreLimpio}" (${nombreLimpio.length} caracteres) | Correo: ${correoLimpio}`;
}

const resultado1 = normalizarRegistro("  Ana María Pérez  ", "  ANA.PEREZ@Ejemplo.ES  ");
console.log(resultado1);